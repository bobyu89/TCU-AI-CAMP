(() => {
  "use strict";
  const app = window.TCU;
  if (!app) return;
  const {unit, material, id, catalog, t, en, word, offline, stats, state, save, site, files, openUnit} = app;
  if (window !== parent && (window.TcuClass || new URLSearchParams(location.search).has("embed"))) return;
  const el = (root, selector) => root.querySelector(selector);
  const each = (root, selector, fn) => root.querySelectorAll(selector).forEach(fn);
  const put = (root, selector, text) => {
    const target = el(root,selector);
    if (target && target.textContent !== text) target.textContent = text;
  };
  const make = (tag, label, props = {}) => Object.assign(document.createElement(tag), {textContent:label}, props);
  const guideURL = (key, hash = "") => site("courses/"+key+"/"+hash);
  const editing = document.querySelector("[data-answer]");
  function paint(root, initial) {
    const key = root.dataset.course;
    const item = catalog[key];
    const {s, n, total, checks, counters, completed, earned, filled, project} = stats(key);
    const last = app.resume(key);
    const pct = Math.round(n * 100 / total);
    const first = Object.keys(item.units)[0];
    put(root, "[data-tcu-status]", t("任務完成 ","Missions ") + n + " / " + total);
    put(root, "[data-tcu-percent]", pct + "%");
    each(root, "[data-tcu-progress]", meter => meter.value = n);
    each(root, "[data-if-started]", node => node.hidden = !(last || n || filled));
    each(root, "[data-tcu-bookmark]", node => {
      node.hidden = !last;
      node.textContent = last ? t("上次讀到　","Last read · ") + app.bookmark(last) : "";
    });
    each(root, "[data-resume]", link => {
      link.href = last ? openUnit(last.unit, last.page) : openUnit(first, 1);
      link.textContent = last ? t("繼續上課 →","Resume →") : t("開始上課 →","Start lesson →");
    });
    each(root, "[data-badge]", node => {
      node.classList.toggle("earned",earned);
      put(node, "[data-badge-label]", earned ? t("已解鎖徽章","Badge earned") : t("完成任務與作品後解鎖","Finish your missions and project to unlock"));
    });
    each(root, "[data-prep]", box => box.checked = s.prep[box.dataset.prep] === true);
    each(root, "[data-mission]", row => {
      const k = Number(row.dataset.mission);
      const {auto} = item.missions[k];
      const met = checks[k];
      row.classList.toggle("is-met",met);
      row.classList.toggle("is-next",checks.indexOf(false) === k);
      if (checks.indexOf(false) === k) row.setAttribute("aria-current","step");
      else row.removeAttribute("aria-current");
      put(row,".step-no", met ? "✓" : String(k+1).padStart(2,"0"));
      if (auto) {
        put(row, "[data-auto]", (met ? t("已通過","Passed") : t("課堂紀錄","Class record")) +
          (counters[auto] ? " · " + counters[auto] : met ? "" : t(" · 尚未通過"," · Not yet passed")));
      } else el(row,"[data-checkoff]").checked = met;
    });
    each(root, "[data-answer]", field => {
      if (initial || document.activeElement !== field) field.value = project[field.dataset.answer];
    });
    each(root, "[data-reuse]", box => {
      const candidates = app.suggestions(key);
      box.hidden = !candidates.some(Boolean);
      el(box,"[data-import]").disabled = !candidates.some((text,i) => text && text.length <= 1400 && !project[i].trim());
    });
    if (key === "html") {
      if (filled) {
        const title = project.title || t("尚未命名","Untitled");
        // The original editor stores its two built-in examples in Chinese in both languages.
        const examples = new Map([["讀懂一場工作坊的到場率","How to read a workshop attendance rate"],
          ["新進護理師的壓力，什麼時候最高？","When is stress highest for new nurses?"]]);
        put(root, "[data-work-title]", en && examples.has(title) ? examples.get(title) : title);
      }
      put(root, "[data-work-summary]", t("上台前檢查　","Preflight checks · ") + counters.ready);
    }
    const ready = key === "html" ? !!filled : filled === project.length;
    const finish = el(root, "[data-finish]");
    if (finish) finish.disabled = !ready || completed;
    const draft = completed ? t("已完成","Completed") : filled ? t("草稿","Draft") : t("尚未開始","Not started");
    put(root, "[data-draft]", draft);
    each(root, "[data-if-work]", node => node.hidden = !filled);
    each(root, "[data-forget]", button => {
      button.hidden = !(s.last || Object.keys(s.fields).length || Object.keys(s.prep).length || Object.keys(s.checks).length);
      if (key === "html") button.textContent = t("清除本課的地圖紀錄","Clear map data");
    });
    each(root, "[data-work]", button => button.disabled = !filled);
    const status = key === "html" ? (completed ? t("已完成作品驗收","Your slides have passed the final review") :
      t("請在簡報課的作品夾編輯，完成兩關測驗和五項檢查，再在最後一頁驗收。","Edit in the slide workshop, pass both quizzes and all five checks, then complete the review on the last page.")) :
      [draft, filled + " / " + project.length + t(" 欄"," fields"), app.available ? t("自動儲存","Autosaved here") : t("只在本頁暫存，請立即下載","Temporary only. Download now")].join(" · ");
    put(root, "[data-work-status]", status);
    put(root, "[data-award]", earned ? t("★ 徽章已解鎖　","★ Badge earned · ") + word(item.badge) :
      (completed ? t("再完成 " + (total-n) + " 個任務即可獲得徽章。","Finish " + (total-n) + " more missions for your badge.") : ""));
  }
  function refresh(initial = false) {
    each(document, "[data-course]", root => paint(root,initial));
    const latest = app.newest();
    each(document, "[data-tcu-continue]", link => {
      if (!latest) {
        link.hidden = unit === "home";
        link.href = site("#courses");
        link.textContent = t("挑選一堂課 →","Choose a course →");
        return;
      }
      link.hidden = false;
      link.textContent = t("繼續　","Resume · ") + word(app.units[latest.last.unit].label) + " →";
      link.href = openUnit(latest.last.unit,latest.last.page);
    });
    if (unit === "backpack") {
      const items = Object.keys(catalog).map(stats);
      const sum = name => items.reduce((n,s) => n + Number(s[name]), 0);
      put(document,"[data-total]",t("任務 ","Missions ") + sum("n") + " / " + sum("total") +
        t("　·　作品 "," · Projects ") + sum("completed") + t("　·　徽章 "," · Badges ") + sum("earned") + " / " + items.length);
    }
    if (!app.available && !el(document,"[data-storage-note]")) {
      const warning = make("div",t("瀏覽器無法儲存，請在離開前下載作品。","Storage unavailable. Download your work before leaving."),{role:"alert"});
      warning.dataset.storageNote = "";
      document.body.prepend(warning);
    }
  }

  function bindGuide() {
    each(document, "[data-open]", link => link.href = openUnit(link.dataset.open, Number(link.dataset.page)));
    for (const format of ["pdf","ppt","deck"]) {
      each(document, "a[data-"+format+"]", link => {
        link.href = files(link.dataset[format],format);
        if (en) link.download = "";
      });
    }
    if (unit !== "guide") return;
    if (en) each(document, 'a[href$="class/dot-handout.pdf"]', link => link.href = files("handout","pdf"));
    for (const [selector, slot] of [["checkoff","checks"],["prep","prep"]]) {
      each(document, "[data-"+selector+"]", box => box.addEventListener("change", () => {
        save(id,s => s[slot][box.dataset[selector]] = box.checked);
        refresh();
      }));
    }
    if (!editing) return;
    el(document,"[data-import]").addEventListener("click", () => {
      const candidates = app.suggestions(id);
      let count = 0;
      save(id,s => {
        candidates.forEach((text,i) => {
          if (!text || text.length > 1400 || String(s.fields[i] || "").trim()) return;
          s.fields[i] = text;
          count++;
        });
        if (count) s.completed = false;
      });
      refresh();
      put(document,"[data-import-status]",t("帶入了 " + count + " 欄。請核對出處，並補上自己的解讀。",
        "Filled " + count + (count === 1 ? " field." : " fields.") + " Verify the sources and add your interpretation."));
    });
    each(document, "[data-answer]", field => field.addEventListener("input", () => {
      save(id, s => {s.fields[field.dataset.answer] = field.value; s.completed = false;});
      refresh();
    }));
    el(document,"[data-finish]").addEventListener("click", () => {
      if (stats(id).project.some(text => !text.trim())) return;
      save(id,s => s.completed = true);
      refresh();
    });
  }

  function lessonTools() {
    if (!material && unit !== "poster") return;
    const bar = make("div","");
    bar.id = "tcu-tools";
    bar.dataset.tcuUi = "";
    if (material) {
      const help = make("button",t("我跟不上","Help"),{type:"button"});
      help.dataset.tcuHelp = "";
      bar.append(help);
    }
    if (!app.native && !el(document,"[data-tcu-lang]")) {
      const lang = make("button",t("English","中文"),{type:"button"});
      lang.dataset.tcuLang = "";
      bar.append(lang);
    }
    if (material?.pages && !offline) {
      const dl = make("button",t("下載","Save"),{type:"button"});
      dl.dataset.tcuDownloads = "";
      dl.title = t("下載教學簡報 PDF 或 HTML","Save slides as PDF or HTML");
      dl.setAttribute("aria-label",dl.title);
      bar.append(dl);
    }
    if (!offline && (!material?.pages || unit === "poster")) {
      bar.append(make("a", material ? t("學習地圖","Learning map") : t("課程目錄","Courses"), {href:material ? guideURL(id,"#map") : site("#courses")}));
    }
    if (material?.pages || material?.kind) {
      const p = make("progress", "", {value:0,max:100});
      p.id = "tcu-position";
      p.setAttribute("aria-label",t("閱讀進度","Reading position"));
      bar.append(p);
    }
    const place = {
      slides:"#school .mast .right", robot:"#shell header .tools", independent:"#shell header .tools",
      talk:"main nav", tools:"header.top", handout:".bar", overview:".top ul", practice:".top ul", workshop:".top ul", next:".top ul"
    }[unit];
    const destination = place && el(document,place);
    if (destination?.tagName === "UL") {
      const li = make("li","");
      li.append(bar);
      destination.prepend(li);
    } else if (unit === "talk") el(document,"#prev").before(bar);
    else if (destination) destination.append(bar);
    else document.body.append(bar);
    if (unit === "stars" || unit === "poster" || !destination && !place) bar.classList.add("tcu-float");
    if (offline) {
      document.querySelectorAll(".hud a[download]").forEach(node => node.remove());
    }
  }

  function observeLesson() {
    if (!material?.pages && !material?.kind) return;
    const meter = el(document,"#tcu-position");
    const max = material.pages || (unit === "practice" ? 6 : el(document, "[data-step]") ? document.querySelectorAll("[data-step]").length : 1);
    meter.max = max;
    const mark = () => {
      if (unit === "practice") meter.value = document.querySelectorAll("[data-task].ok").length;
      else if (material.kind === "steps") meter.value = document.querySelectorAll("[data-step]:checked").length;
      else meter.value = app.page;
      meter.title = meter.getAttribute("aria-label") + " · " + meter.value + " / " + max;
    };
    document.addEventListener("tcu:page", mark);
    const remember = number => {
      if (!document.hidden && number > 0 && number <= max) app.track(number);
      mark();
    };
    if (unit === "practice") {
      remember(1);
      new MutationObserver(mark).observe(el(document,".tasks"),{subtree:true,attributes:true,attributeFilter:["class"]});
      return;
    }
    if (material.kind === "steps" || unit === "stars") {
      const steps = material.kind === "steps";
      const list = [...document.querySelectorAll(steps ? "[data-step]" : ".slide")].map(e => steps ? e.closest(".step") : e);
      let scheduled = false;
      const onScroll = () => {
        if (scheduled || (!steps && innerWidth > 820)) return;
        scheduled = true;
        requestAnimationFrame(() => {
          scheduled = false;
          let n = 1;
          list.forEach((card,i) => { if (card.getBoundingClientRect().top < innerHeight * .43) n = i + 1; });
          if (n !== app.page) remember(n);
        });
      };
      addEventListener("scroll",onScroll,{passive:true});
      if (steps) {
        document.addEventListener("change", event => {
          if (event.target.dataset.step) remember(Number(event.target.dataset.step));
        });
        remember(Number(location.hash.slice(2)) || 1);
        return;
      }
      if (innerWidth <= 820) {
        const start = Number(location.hash.slice(1)) || 1;
        if (start > 1) list[start-1]?.scrollIntoView({behavior:"instant"});
      }
    }
    const count = el(document, window.TcuClass ? unit === "slides" ? "#trail" : "#counter" : unit === "talk" ? "#num" : "[data-count]");
    const update = () => remember(window.TcuClass?.page || parseInt(count.textContent) || 1);
    if (count) new MutationObserver(update).observe(count,{childList:true,subtree:true});
    update();
  }

  function start() {
    bindGuide();
    lessonTools();
    observeLesson();
    each(document, "[data-tcu-lang]", button => {
      button.lang = en ? "zh-Hant" : "en";
      button.textContent = t("English","中文");
      button.addEventListener("click", app.changeLanguage);
    });
    each(document, "[data-tcu-help], [data-tcu-downloads]", button => {
      button.addEventListener("click", event => {
        event.stopPropagation();
        app.showCoach(button.dataset.tcuHelp, button.hasAttribute("data-tcu-downloads"));
      });
    });
    each(document, "[data-course] button[data-work]", button => button.addEventListener("click", () =>
      app.exportProject(button.closest("[data-course]").dataset.course, button.dataset.work)));
    each(document, "[data-forget]", button => button.addEventListener("click", () => {
      const key = button.closest("[data-course]").dataset.course;
      const body = app.dialog(t("清除這一課的紀錄？","Clear data for this course?"));
      const scope = key === "html" ? t("上課前準備、手動勾選、上次閱讀位置","prep list, manual checks and bookmark")
        : t("上課前準備、手動勾選、上次閱讀位置和小專案","prep list, manual checks, bookmark and class project");
      body.append(make("h3",word(catalog[key].title)));
      body.append(make("p",t("將刪除本機的"+scope+"。操作無法復原，請先下載想保留的作品。",
        "This will permanently clear the "+scope+" on this device. Download anything you want to keep first.")));
      if (key !== "literature") body.append(make("p",t("教材內的原有草稿、測驗或練習紀錄會保留，自動任務仍會依照這些紀錄顯示。",
        "The original drafts, quizzes and practice records in the lesson stay saved. Automatic missions still reflect those records.")));
      const row = make("div","",{className:"tcu-row"});
      const cancel = make("button",t("取消","Cancel"),{type:"button"});
      const ok = make("button",t("確認清除","Confirm deletion"),{type:"button"});
      ok.dataset.confirmForget = "";
      cancel.onclick = () => body.closest("dialog").close();
      ok.onclick = () => { app.forget(key); refresh(true); cancel.click(); };
      row.append(cancel,ok);
      body.append(row);
    }));
    refresh(true);
    addEventListener("pageshow", event => { if (event.persisted) refresh(true); });
    addEventListener("storage", () => refresh());
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded",start,{once:true});
  else start();
})();
