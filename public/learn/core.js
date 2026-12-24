// Shared by Astro and the original, standalone classes. Existing drafts are read-only here.
(() => {
  "use strict";
  const source = document.currentScript;
  const catalog = window.TcuCourses;
  const offline = document.documentElement.dataset.offline;
  const base = new URL(source.dataset.campusBase || "../", source.src || location.href);
  const params = new URLSearchParams(location.search);
  const unit = source.dataset.tcu === "dot"
    ? (window.TcuClass?.classroom ? "robot" : "independent")
    : source.dataset.tcu;
  const units = Object.assign({}, ...Object.values(catalog).map(c => c.units));
  const owner = Object.keys(catalog).find(id => Object.hasOwn(catalog[id].units, unit));
  const id = owner || (unit === "guide" ? document.querySelector("[data-course]")?.dataset.course : null);
  const course = catalog[id];
  const material = units[unit];
  const native = !!material?.en;
  const memory = new Map();
  let available = true;
  const raw = key => {
    if (memory.has(key)) return memory.get(key);
    try { return localStorage.getItem(key); } catch { available = false; return null; }
  };
  function read(key) {
    try { return JSON.parse(raw(key)); } catch { return null; }
  }
  function put(key, string) {
    try { localStorage.setItem(key, string); memory.delete(key); }
    catch { available = false; memory.set(key, string); }
  }

  const requested = params.get("lang");
  let lang = unit === "slides" && ["zh","en"].includes(requested) ? requested : (native ? (document.documentElement.lang.startsWith("en") ? "en" : "zh")
    : (["zh","en"].includes(requested) ? requested : offline || source.dataset.language || (raw("bob-forest-lang") === "en" ? "en" : "zh")));
  let en = lang === "en";
  if (!offline && (native || requested)) put("bob-forest-lang", lang);
  const t = (zh, english) => en ? english : zh;
  const word = pair => pair[+en];
  document.documentElement.lang = t("zh-Hant-TW","en");
  document.documentElement.dataset.lesson = unit;
  const site = (path = "") => new URL(path, base).href;
  function openUnit(key, page) {
    const u = units[key];
    const url = new URL(en && u.en ? u.en : u.path, base);
    if (!u.en) url.searchParams.set("lang", lang);
    if (page) {
      if (u.en) url.searchParams.set("page", page);
      else if (u.kind === "steps") url.hash = "s" + page;
      else if (u.pages) url.hash = page;
    }
    return url.href;
  }
  const files = (key, format) => {
    const u = units[key], suffix = en ? "-en" : "";
    if (format === "pdf") return site(u.pdf + suffix + ".pdf");
    if (format === "ppt") return site(u.ppt.replace(".pptx", suffix + ".pptx"));
    return site("downloads/" + key + suffix + ".html");
  };

  // A name people can recognise in their Downloads folder. The served path stays the same.
  function fileName(key, format) {
    const c = Object.values(catalog).find(c => Object.hasOwn(c.units,key));
    const label = word(units[key].label).replace(/\s*[（(].*?[）)]/g,"");
    return word(c.title) + " - " + label + "." + {deck:"html",pdf:"pdf",ppt:"pptx"}[format];
  }
  let sizeList;
  async function fileSize(key, format) {
    if (offline) return "";
    sizeList ||= fetch(site("learn/sizes.json")).then(r => r.ok ? r.json() : {}).catch(() => ({}));
    const bytes = (await sizeList)[format + ":" + key]?.[+en];
    return !bytes ? "" : bytes < 1e6 ? Math.ceil(bytes / 1e3) + " KB" : (bytes / 1e6).toFixed(1) + " MB";
  }

  // Progress and project fields belong only to this browser, never to a URL or server.
  // The old four-page studio and the research talk have different page and task numbers.
  // Their drafts and checkboxes must never overwrite each other.
  const prefix = "tcu.learning.v1.";
  const mapKey = key => key === "html" ? "tcu.learning.v2.html" : prefix + key;
  const draftKey = offline ? "tcu.research.offline.v1" : "tcu.research.v1";
  function research() {
    const data = read(draftKey) || {};
    const text = x => typeof x === "string" ? x : "";
    return {
      pages: Array.from({length:5},(_,i) => text(data.pages?.[i])),
      mode: [1,2].includes(data.mode) ? data.mode : 0,
      note: text(data.note), annotation: text(data.annotation),
      checks: Array.from({length:5},(_,i) => data.checks?.[i] === true),
      passed: [0,1].map(i => data.passed?.[i] === true),
      finished: data.finished === true,
      sentence: text(data.sentence), first: text(data.first),
    };
  }
  function editResearch(change) {
    const data = research();
    change(data);
    put(draftKey, JSON.stringify(data));
  }
  function clearResearch() {
    put(draftKey, "{}");
  }
  const empty = () => ({ checks: {}, prep: {}, fields: {}, review: {}, completed: false, badge: false, positions: {}, last: null });
  function state(key) {
    const saved = read(mapKey(key));
    const s = empty();
    if (saved && typeof saved === "object") {
      for (const name of ["checks", "prep", "fields", "review", "positions"]) {
        if (saved[name] && typeof saved[name] === "object") s[name] = saved[name];
      }
      s.completed = saved.completed === true;
      s.badge = saved.badge === true;
      if (Object.hasOwn(catalog[key].units, saved.last?.unit) && Number.isInteger(saved.last.page)) s.last = saved.last;
    }
    // Translate the old 17-slide bookmark by topic, without losing checks,
    // badge, review fields or the project. Reading the old state is non-mutating.
    if (key === "literature" && !s.positions.talkPages && units.talk?.pages === 48) {
      const destination = [0,1,2,13,14,42,44,46,23,40,45,45,45,46,47,12,38,43];
      if (s.last?.unit === "talk") s.last.page = destination[s.last.page] || s.last.page;
      if (s.positions.talk) s.positions.talk = destination[s.positions.talk] || s.positions.talk;
      s.positions.talkPages = 48;
    }
    if (key === "html" && !saved && !offline) {
      const old = read(prefix + key);
      if (old?.badge) s.badge = true;
      if (old?.last?.unit === "slides" && Number.isInteger(old.last.page)) {
        s.last = {...old.last,unit:"studio"};
        s.positions.studio = s.last.page;
      }
    }
    return s;
  }
  function save(key, apply) {
    const s = state(key);
    apply(s);
    put(mapKey(key), JSON.stringify(s));
  }
  function forget(key) {
    if (!Object.hasOwn(catalog,key)) return;
    if (key === "html") return put(mapKey(key), "{}");
    memory.delete(prefix + key);
    try {
      localStorage.removeItem(prefix + key);
      if (key === "literature") sessionStorage.removeItem("tcu.sim.v1");
    } catch { available = false; }
  }
  function forgetStudio() {
    put(prefix + "html","{}");
    save("html",s => {
      delete s.positions.studio;
      if (s.last?.unit === "studio") s.last = null;
    });
  }
  const newest = () => Object.keys(catalog).map(key => ({ key, last: resume(key) }))
    .filter(row => row.last).sort((a,b) => b.last.time - a.last.time)[0];

  function resume(key) {
    const s = state(key);
    if (s.last) return s.last;
    // Returning students may have a bookmark from before the learning map existed.
    const n = key === "html" && read("bob-slide-lesson-v3")?.ix;
    if (n > 0 && n <= 28) return {unit:"studio", page: n + 1, time: 0};
    if (key === "assistant") {
      for (const [name, slot] of [["robot","class1"],["independent","d2"]]) {
        const at = read("bob-forest-dot-" + slot)?.at;
        if (at > 0 && at < units[name].pages) return {unit:name, page: at + 1, time: 0};
      }
    }
    if (key === "obsidian") {
      for (const [name, count] of [["next",13],["workshop",48]]) {
        const done = read("forest-obsidian-" + name);
        if (!Array.isArray(done) || !done.length) continue;
        let i = 1;
        while (i < count && done.includes(String(i))) i++;
        return {unit:name,page:i,time:0};
      }
    }
    return null;
  }
  function locationText(key, number) {
    const u = units[key];
    if (key === "studio") return number === 1 ? t("封面","Cover") : t("第 " + (number-1) + " / 28 頁", "Page " + (number-1) + " / 28");
    if (u.pages) return number + " / " + u.pages;
    if (u.kind === "steps") return t("步驟 ", "Step ") + number;
    return "";
  }
  // Learners in the 90-page self-study version get links to the same task in that version.
  function missionAt(key, k) {
    const m = catalog[key].missions[k];
    return m.self && resume(key)?.unit === "independent" ? {...m, ...m.self, unit:"independent"} : m;
  }
  const bookmark = last => [word(units[last.unit].label), locationText(last.unit, last.page)].filter(Boolean).join(" · ");

  // The class and self-study versions save separately. The one read last comes first.
  function assistantDrafts() {
    const slots = resume("assistant")?.unit === "independent" ? ["d2","class1"] : ["class1","d2"];
    return slots.map(slot => read("bob-forest-dot-" + slot)).filter(draft => draft && typeof draft === "object");
  }

  // Read only the fields the learner explicitly chooses to reuse. Never import
  // the whole research notebook, a file path, search history or an API credential.
  function suggestions(key) {
    if (key === "literature") return [
      "Hsu et al. (2024). Effectiveness of Individual-Based Strategies to Reduce Nurse Burnout: An Umbrella Review. https://doi.org/10.1155/2024/8544725",
      t("第 1 頁，摘要 Results","Page 1, Abstract, Results") + "\n“The interventions most identified were mindfulness-based stress reduction for mental health, yoga for physical activities, and professional competence education.”",
      "yoga",
    ];
    if (key === "assistant") {
      const drafts = assistantDrafts();
      const block = (...values) => values.filter(text => typeof text === "string" && text.trim()).join("\n");
      const pick = build => drafts.map(draft => build(draft.fields || {}, draft.lab || {})).find(Boolean) || "";
      return [pick(f => block(f.topic,f.aim,f.scope)),"",pick((_,lab) => block(lab.myline || lab.lens)),pick(f => block(f.agenda,f.step))];
    }
    if (key === "obsidian") {
      const md = raw("forest-obsidian-md-practice") || "";
      const heading = md.match(/^# (.+)$/m)?.[1];
      const links = [...new Set(md.match(/\[\[[^\]\n]+\]\]/g) || [])];
      return [heading || "","",links.join("\n")];
    }
    return [];
  }

  function stats(key) {
    const item = catalog[key], s = state(key), auto = {};
    const counters = {};
    const measure = (name, n, max) => {
      auto[name] = n >= max;
      counters[name] = n + " / " + max;
    };
    let project, filled;
    if (key === "html") {
      const draft = research();
      [auto.layout,auto.interaction] = draft.passed;
      measure("ready",draft.checks.filter(Boolean).length,5);
      project = {...draft,title:draft.pages[0]};
      filled = draft.pages.filter(s => s.trim()).length;
      auto.ready = filled === 5 && auto.ready;
      auto.graduate = draft.finished && auto.ready && auto.layout && auto.interaction;
    } else {
      project = item.project.fields.map((_,i) => typeof s.fields[i] === "string" ? s.fields[i] : "");
      filled = project.filter(value => value.trim()).length;
      if (key === "assistant") {
        // Either version counts. Self-study asks for the same evidence under two other names.
        const labs = assistantDrafts().map(draft => draft.lab || {});
        const written = text => typeof text === "string" && !!text.trim();
        for (const name of ["agent0","agent1","agent3"]) auto[name] = labs.some(lab => lab[name] === "yes");
        auto.myline = labs.some(lab => written(lab.myline) || written(lab.lens));
        measure("chk", Math.max(0, ...labs.map(lab => lab.agent2 === "yes" ? 3 :
          [0,1,2].filter(i => /^[012]$/.test(lab["chk"+i])).length)), 3);
      }
      if (key === "obsidian") {
        const md = raw("forest-obsidian-md-practice") || "";
        const matches = [/^# \S/m,/^[-*+] (?!\[[ xX]\])\S/m,/\*\*[^*]+\*\*/,/^\|.*\|\s*\n\|?\s*:?-{3,}/m,/^[-*+] \[[ xX]\] \S/m];
        measure("markdown", matches.filter(re => re.test(md)).length + Number((md.match(/^## \S/gm) || []).length >= 2), 6);
        for (const [name,slot,n] of [["workshop","workshop",48],["advanced","next",13]]) {
          const done = read("forest-obsidian-" + slot);
          const count = Array.from({length:n},(_,i) => i+1).filter(i => Array.isArray(done) && done.includes(String(i))).length;
          measure(name, count, n);
        }
      }
    }
    const checks = item.missions.map((m,i) => m.auto ? !!auto[m.auto] : s.checks[i] === true);
    const completed = key === "html" ? auto.graduate : s.completed && filled === project.length;
    const n = checks.filter(Boolean).length;
    const total = checks.length;
    const reviewed = (item.project.review || []).every((_,i) => s.review[i] === true);
    const live = n === total && completed;
    return {s, checks, project, filled, reviewed, completed, n, total, counters, live, earned: live || s.badge};
  }
  // A badge stays once it is earned, even if the learner edits the project afterwards.
  function keepBadge(key) {
    if (offline) return;
    const now = stats(key);
    if (now.live && !now.s.badge) save(key, s => { s.badge = true; });
  }

  let page = 1;
  function track(number) {
    if (!material || !Number.isInteger(number) || number < 1) return;
    page = number;
    // A cover is not a reading position. Opening one must not erase the bookmark.
    if (!offline && (material.pages || material.kind) && (page > 1 || material.kind === "practice" || !state(id).last)) save(id, s => {
      s.last = {unit, page, time: Date.now()};
      s.positions[unit] = page;
    });
    document.dispatchEvent(new CustomEvent("tcu:page"));
  }
  // Both languages share one DOM, so the same paragraph can be found again after a reload.
  const blocks = () => [...document.querySelectorAll("main :is(h1,h2,h3,p,li,article,section)")];
  function keepPlace() {
    const list = blocks(), i = list.findIndex(node => node.getClientRects().length && node.getBoundingClientRect().bottom > 90);
    if (scrollY < 40 || i < 0) return;
    try { sessionStorage.setItem("tcu.place", JSON.stringify({path:location.pathname, i, top:list[i].getBoundingClientRect().top})); } catch {}
  }
  function restorePlace() {
    let place;
    try { place = JSON.parse(sessionStorage.getItem("tcu.place")); sessionStorage.removeItem("tcu.place"); } catch {}
    if (place?.path !== location.pathname) return;
    let moved = false;
    for (const name of ["wheel","touchstart","keydown"]) addEventListener(name, () => { moved = true; }, {once:true,passive:true});
    const move = () => {
      const node = blocks()[place.i];
      if (node && !moved) scrollBy({top:node.getBoundingClientRect().top - place.top, behavior:"instant"});
    };
    move();
    if (document.readyState !== "complete") addEventListener("load", move, {once:true});
  }
  function changeLanguage() {
    if (window.TcuClass) return window.TcuClass.switchLanguage();
    const url = new URL(location.href);
    if (native) return location.assign(new URL(en ? material.path : material.en, base));
    url.searchParams.set("lang", en ? "zh" : "en");
    if (material?.kind === "steps") url.hash = "s" + page;
    else if (material?.pages) url.hash = page;
    else keepPlace();
    if (!available && document.querySelector("textarea") && !confirm(t("瀏覽器無法保存。請先下載內容。仍要切換語言嗎？","Storage is unavailable. Download your work first. Switch anyway?"))) return;
    location.assign(url);
  }
  // The bilingual research workshop can switch without navigating away
  // from a partially written exercise. Its UI, links and coach share a locale.
  function setLessonLanguage(code) {
    if (!["en", "zh"].includes(code)) return;
    lang = code;
    en = lang === "en";
    Object.assign(window.TCU,{lang,en});
    document.documentElement.lang = t("zh-Hant-TW","en");
    if (!offline) put("bob-forest-lang",lang);
  }
  window.TCU = {
    setLessonLanguage,
    catalog, units, id, unit, course, material, offline, native, lang, en, t, word, read,
    site, openUnit, files, fileName, fileSize, missionAt, restorePlace, state, save, forget, forgetStudio, research, editResearch, clearResearch, suggestions, stats, keepBadge, resume, newest, bookmark, locationText, track, changeLanguage,
    get page(){ return page; }, get available(){ return available; }
  };
})();
