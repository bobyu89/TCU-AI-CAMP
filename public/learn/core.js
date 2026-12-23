// Shared by Astro and the original, standalone classes. Existing drafts are read-only here.
(() => {
  "use strict";
  const source = document.currentScript;
  const catalog = window.TcuCourses;
  const offline = document.documentElement.dataset.offline;
  const base = new URL("../", source.src || location.href);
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
  const lang = (native ? (document.documentElement.lang.startsWith("en") ? "en" : "zh")
    : (["zh","en"].includes(requested) ? requested : offline || (raw("bob-forest-lang") === "en" ? "en" : "zh")));
  const en = lang === "en";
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

  // Progress and project fields belong only to this browser, never to a URL or server.
  const prefix = "tcu.learning.v1.";
  const empty = () => ({ checks: {}, prep: {}, fields: {}, completed: false, positions: {}, last: null });
  function state(key) {
    const saved = read(prefix + key);
    const s = empty();
    if (saved && typeof saved === "object") {
      for (const name of ["checks", "prep", "fields", "positions"]) {
        if (saved[name] && typeof saved[name] === "object") s[name] = saved[name];
      }
      s.completed = saved.completed === true;
      if (Object.hasOwn(catalog[key].units, saved.last?.unit) && Number.isInteger(saved.last.page)) s.last = saved.last;
    }
    return s;
  }
  function save(key, apply) {
    const s = state(key);
    apply(s);
    put(prefix + key, JSON.stringify(s));
  }
  function forget(key) {
    if (!Object.hasOwn(catalog,key)) return;
    memory.delete(prefix + key);
    try {
      localStorage.removeItem(prefix + key);
      if (key === "literature") sessionStorage.removeItem("tcu.sim.v1");
    } catch { available = false; }
  }
  const newest = () => Object.keys(catalog).map(key => ({ key, last: resume(key) }))
    .filter(row => row.last).sort((a,b) => b.last.time - a.last.time)[0];

  function resume(key) {
    const s = state(key);
    if (s.last) return s.last;
    // Returning students may have a bookmark from before the learning map existed.
    const n = key === "html" && read("bob-slide-lesson-v3")?.ix;
    if (n > 0 && n <= 28) return {unit:"slides", page: n + 1, time: 0};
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
    if (key === "slides") return number === 1 ? t("封面","Cover") : t("第 " + (number-1) + " / 28 頁", "Page " + (number-1) + " / 28");
    if (u.pages) return number + " / " + u.pages;
    if (u.kind === "steps") return t("步驟 ", "Step ") + number;
    return "";
  }
  const bookmark = last => [word(units[last.unit].label), locationText(last.unit, last.page)].filter(Boolean).join(" · ");

  // Read only the fields the learner explicitly chooses to reuse. Never import
  // the whole research notebook, a file path, search history or an API credential.
  function suggestions(key) {
    if (key === "literature") return [
      "Hsu et al. (2024). Effectiveness of Individual-Based Strategies to Reduce Nurse Burnout: An Umbrella Review. https://doi.org/10.1155/2024/8544725",
      t("第 1 頁，摘要 Results","Page 1, Abstract, Results") + "\n“The interventions most identified were mindfulness-based stress reduction for mental health, yoga for physical activities, and professional competence education.”",
      "yoga",
    ];
    if (key === "assistant") {
      const draft = read("bob-forest-dot-class1");
      const fields = draft?.fields || {};
      const block = (...values) => values.filter(text => typeof text === "string" && text.trim()).join("\n");
      return [block(fields.topic,fields.aim,fields.scope),"",block(draft?.lab?.myline),block(fields.agenda,fields.step)];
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
      const draft = read("bob-slide-lesson-v3");
      for (const [n,label] of [[10,"layout"], [21,"interaction"]]) auto[label] = Array.isArray(draft?.passed) && draft.passed.includes(n);
      measure("ready", [0,1,2,3,4].filter(i => draft?.marking?.[i] === true).length, 5);
      auto.graduate = !!draft?.finished && auto.ready && auto.layout && auto.interaction;
      project = draft?.work;
      filled = project && typeof project.title === "string" && (draft.visited?.some?.(n => n >= 22) || draft.finished) ? 1 : 0;
    } else {
      project = item.project.fields.map((_,i) => typeof s.fields[i] === "string" ? s.fields[i] : "");
      filled = project.filter(value => value.trim()).length;
      if (key === "assistant") {
        const lab = read("bob-forest-dot-class1")?.lab || {};
        for (const name of ["agent0","agent1","agent3"]) auto[name] = lab[name] === "yes";
        auto.myline = typeof lab.myline === "string" && !!lab.myline.trim();
        measure("chk", [0,1,2].filter(i => /^[012]$/.test(lab["chk"+i])).length, 3);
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
    return {s, checks, project, filled, completed, n, total, counters, earned: n === total && completed};
  }

  let page = 1;
  function track(number) {
    if (!material || !Number.isInteger(number) || number < 1) return;
    page = number;
    if (!offline && (material.pages || material.kind)) save(id, s => {
      s.last = {unit, page, time: Date.now()};
      s.positions[unit] = page;
    });
    document.dispatchEvent(new CustomEvent("tcu:page"));
  }
  function changeLanguage() {
    if (window.TcuClass) return window.TcuClass.switchLanguage();
    const url = new URL(location.href);
    if (native) return location.assign(new URL(en ? material.path : material.en, base));
    url.searchParams.set("lang", en ? "zh" : "en");
    if (material?.kind === "steps") url.hash = "s" + page;
    else if (material?.pages) url.hash = page;
    if (!available && document.querySelector("textarea") && !confirm(t("瀏覽器無法保存。請先下載內容。仍要切換語言嗎？","Storage is unavailable. Download your work first. Switch anyway?"))) return;
    location.assign(url);
  }
  window.TCU = {
    catalog, units, id, unit, course, material, offline, native, lang, en, t, word, read,
    site, openUnit, files, state, save, forget, suggestions, stats, resume, newest, bookmark, locationText, track, changeLanguage,
    get page(){ return page; }, get available(){ return available; }
  };
})();
