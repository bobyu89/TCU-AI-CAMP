(() => {
  "use strict";
  const app = window.TCU;
  if (!app) return;
  const {unit, material, id, course, catalog, t, en, word, offline, stats, state, save, site, files, openUnit} = app;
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
    const {s, n, total, checks, counters, completed, live, earned, reviewed, filled, project} = stats(key);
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
    each(root, "[data-new-talk]", link => link.hidden = last?.unit !== "studio");
    each(root, "[data-resume]", link => {
      // 已經讀到最後一頁的人，帶去下一個沒完成的任務。拿到徽章之後，從頭複習。
      const done = last && last.page >= app.units[last.unit].pages;
      const next = done && item.missions[checks.indexOf(false)];
      if (done && earned) {
        link.href = openUnit(first,1);
        link.textContent = t("從頭複習 →","Review from the start →");
      } else if (next) {
        link.href = openUnit(next.unit,next.page);
        link.textContent = t("下一個任務 →","Next mission →");
      } else {
        link.href = last ? openUnit(last.unit, last.page) : openUnit(first, 1);
        link.textContent = last ? t("繼續上課 →","Resume →") : t("開始上課 →","Start lesson →");
      }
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
    each(root, "[data-review]", box => box.checked = s.review[box.dataset.review] === true);
    each(root, "[data-reuse]", box => {
      const candidates = app.suggestions(key);
      box.hidden = !candidates.some(Boolean);
      el(box,"[data-import]").disabled = !candidates.some((text,i) => text && text.length <= 1400 && !project[i].trim());
    });
    if (key === "html") {
      if (filled) {
        const title = project.title || t("尚未命名","Untitled");
        put(root, "[data-work-title]", title);
      }
      put(root, "[data-work-summary]", t("上台前檢查　","Preflight checks · ") + counters.ready);
    }
    const ready = key === "html" ? !!filled : filled === project.length;
    const finish = el(root, "[data-finish]");
    if (finish) finish.disabled = !ready || !reviewed || completed;
    const edited = earned && !live;
    const draft = completed ? t("已完成","Completed") : filled ? edited ? t("內容已修改","Edited") : t("草稿","Draft") : t("尚未開始","Not started");
    put(root, "[data-draft]", draft);
    each(root, "[data-if-work]", node => node.hidden = !filled);
    each(root, "[data-forget]", button => {
      button.hidden = !(s.last || Object.keys(s.fields).length || Object.keys(s.prep).length || Object.keys(s.checks).length);
      if (key === "html") button.textContent = t("清除本課的地圖紀錄","Clear map data");
    });
    each(root, "[data-work]", button => button.disabled = !filled);
    const status = key === "html" ? (completed ? t("已完成作品驗收","Your slides have passed the final review") :
      t("在第 34 頁編輯研究簡報，通過兩關測驗及五項檢查後，到第 38 頁驗收。","Edit on slide 34. Pass both quizzes, complete all five checks and finish on slide 38.")) :
      [draft, filled + " / " + project.length + t(" 欄"," fields"), app.available ? t("自動儲存","Autosaved here") : t("只在本頁暫存，請立即下載","Temporary only. Download now")].join(" · ");
    put(root, "[data-work-status]", status);
    put(root, "[data-award]", earned ? t("★ 徽章已解鎖　","★ Badge earned · ") + word(item.badge) +
      (!edited ? "" : key === "html" ? t("。內容改過，徽章會保留。重新驗收後，任務會再打勾。",". You edited your work, and the badge stays. Review it again to tick the tasks.") :
        t("。內容改過，徽章會保留。確認後再按一次「完成專案」。",". You edited your work, and the badge stays. Check it, then select Finish project again.")) :
      ready && !reviewed ? t("勾完上面的查核，就能按「完成專案」。","Tick the checks above to finish your project.") :
      (completed ? t("再完成 " + (total-n) + " 個任務即可獲得徽章。","Finish " + (total-n) + " more missions for your badge.") : ""));
  }
  function refresh(initial = false) {
    Object.keys(catalog).forEach(app.keepBadge);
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
        const key = link.dataset[format];
        link.href = files(key,format);
        link.download = app.fileName(key,format);
        app.fileSize(key,format).then(size => { if (size) link.append(make("small"," " + size)); });
      });
    }
    if (unit !== "guide") return;
    if (en) each(document, 'a[href$="class/dot-handout.pdf"]', link => link.href = files("handout","pdf"));
    for (const [selector, slot] of [["checkoff","checks"],["prep","prep"],["review","review"]]) {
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

  // On a phone the busiest toolbars keep one row. The rest moves into a small menu that
  // presses the original buttons, so the lesson's own controls keep working as before.
  const hidden = {
    slides:[["#notes"],["#font",t("放大文字 A＋","Larger text A+")],["#presenter"],["#full",t("全螢幕","Full screen")]],
    studio:[["#draftBtn"],["#font",t("放大文字 A＋","Larger text A+")]],
    robot:[["#shell header [data-do=note]"]],
  }[unit];
  function moreMenu() {
    const box = make("div","",{className:"tcu-more"});
    const button = make("button",t("更多","More"),{type:"button"});
    const panel = make("div","",{className:"tcu-more-panel",hidden:true});
    const toggle = open => {
      panel.hidden = !open;
      button.setAttribute("aria-expanded",String(open));
    };
    if (!offline) {
      panel.append(make("a",t("學習地圖","My learning map"),{href:guideURL(id,"#map")}));
      const dl = make("button",t("下載教材","Save slides"),{type:"button"});
      dl.dataset.tcuDownloads = "";
      panel.append(dl);
    }
    if (unit === "slides" && !offline) {
      const missions = make("button",t("查看六項任務","View six tasks"),{type:"button"});
      missions.addEventListener("click",() => el(document,"#missions").click());
      panel.append(missions);
    }
    for (const [selector,label] of hidden) {
      const original = el(document,selector);
      if (!original || original.hidden) continue;
      original.classList.add("tcu-tucked");
      const copy = make("button",label || original.textContent.trim(),{type:"button"});
      copy.addEventListener("click",() => original.click());
      panel.append(copy);
    }
    button.addEventListener("click",() => toggle(panel.hidden));
    panel.addEventListener("click",() => toggle(false));
    document.addEventListener("click",event => { if (!box.contains(event.target)) toggle(false); });
    box.addEventListener("keydown",event => {
      if (event.key !== "Escape" || panel.hidden) return;
      event.stopPropagation();
      toggle(false);
      button.focus();
    });
    toggle(false);
    box.append(button,panel);
    return box;
  }

  // One small paper note at a time, above the page controls.
  function paperNote(text, link, seconds) {
    el(document,"#tcu-note")?.remove();
    const note = make("div","",{id:"tcu-note"});
    note.dataset.tcuUi = "";
    note.setAttribute("role","status");
    const close = make("button","×",{type:"button"});
    close.setAttribute("aria-label",t("關閉","Close"));
    close.onclick = () => note.remove();
    note.addEventListener("click",event => event.stopPropagation());
    document.body.append(note);
    note.append(make("p",text),link,close);
    if (seconds) {
      let timer;
      const wait = () => { timer = setTimeout(() => note.remove(),seconds * 1000); };
      note.addEventListener("pointerenter",() => clearTimeout(timer));
      note.addEventListener("focusin",() => clearTimeout(timer));
      note.addEventListener("pointerleave",wait);
      wait();
    }
    return note;
  }
  function offerResume() {
    const at = state(id).positions[unit];
    // The slide workshop already has its own "continue" button on the cover.
    if (offline || unit === "studio" || app.page !== 1 || !["","#1"].includes(location.hash) || !(at > 1 && at <= (material.pages || at))) return;
    const go = make("button",t("繼續 →","Continue →"),{type:"button"});
    const note = paperNote(t("上次讀到　","Last read · ") + app.locationText(unit,at),go);
    go.onclick = () => {
      note.remove();
      if (window.TcuClass) return window.TcuClass.go(at);
      // On a phone the star map is one long page, and a reload would land back at the top.
      if (unit === "stars" && innerWidth <= 820) return document.querySelectorAll(".slide")[at - 1].scrollIntoView();
      location.hash = (material.kind === "steps" ? "s" : "") + at;
      if (unit === "talk" || unit === "stars") location.reload();
    };
    document.addEventListener("tcu:page",() => { if (app.page > 1) note.remove(); });
  }
  // Say so when classwork completes a mission. Storage events never fire in the same tab.
  function watchMissions() {
    if (offline || !material || unit === "studio") return;
    let known = stats(id).checks, timer;
    const look = () => {
      const {checks, live, completed} = stats(id);
      const k = checks.findIndex((met,i) => met && !known[i]);
      known = checks;
      app.keepBadge(id);
      if (k < 0) return;
      const ahead = checks.indexOf(false,k+1), next = ahead < 0 ? checks.indexOf(false) : ahead, spot = next < 0 ? null : course.missions[next];
      const link = spot ? make("a",t("下一步　","Next · ") + word(spot.title) + " →",{href:openUnit(spot.unit,spot.page)}) :
        live ? make("a",t("看我的徽章 →","See my badge →"),{href:site("backpack/")}) :
        make("a",completed ? t("回學習地圖 →","Back to my map →") : t("完成小專案 →","Finish my project →"),{href:guideURL(id,completed ? "#map" : "#project")});
      paperNote(t("任務 " + (k+1) + " 完成 ✓　","Mission " + (k+1) + " complete ✓ ") + word(course.missions[k].title),link,12);
    };
    for (const name of ["click","input","change"]) document.addEventListener(name,() => {
      clearTimeout(timer);
      timer = setTimeout(look,700);
    },true);
  }

  // Projectors differ in installed fonts. If a page is a little too tall for the screen,
  // scale that page down instead of letting the page controls drop off the bottom.
  function fitDeck() {
    const view = unit === "robot" ? el(document,"#view") : null;
    if (!view) return;
    const over = () => document.documentElement.scrollHeight - innerHeight;
    const fit = () => {
      view.style.zoom = "";
      if (innerWidth <= 780 || document.body.classList.contains("large")) return;
      const own = Number(getComputedStyle(view).zoom) || 1;
      for (let k = .98; k > .8 && over() > 1; k -= .02) view.style.zoom = own * k;
    };
    new MutationObserver(fit).observe(view,{childList:true,attributes:true,attributeFilter:["class"]});
    addEventListener("resize",fit);
    document.fonts?.ready.then(fit);
    fit();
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
    if (!offline) {
      bar.append(make("a", !material ? t("課程目錄","Courses") : material.pages ? t("學習地圖","My map") : t("學習地圖","Learning map"),
        {href:material ? guideURL(id,"#map") : site("#courses")}));
    }
    if (material?.pages && !offline) {
      const dl = make("button",t("下載","Save"),{type:"button"});
      dl.dataset.tcuDownloads = "";
      dl.title = t("下載教學簡報 PDF 或 HTML","Save slides as PDF or HTML");
      dl.setAttribute("aria-label",dl.title);
      bar.append(dl);
    }
    if (hidden) bar.append(moreMenu());
    if (material?.pages || material?.kind) {
      const p = make("progress", "", {value:0,max:100});
      p.id = "tcu-position";
      p.setAttribute("aria-label",t("閱讀進度","Reading position"));
      bar.append(p);
    }
    const place = {
      slides:"#school .mast .right", studio:"#school .mast .right", robot:"#shell header .tools",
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
    // A deck opened in a background tab starts counting once someone looks at it.
    if (document.hidden) return document.addEventListener("visibilitychange",observeLesson,{once:true});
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
    setTimeout(offerResume);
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
    const count = el(document, window.TcuClass ? ["slides","studio"].includes(unit) ? "#trail" : "#counter" : unit === "talk" ? "#num" : "[data-count]");
    const update = () => remember(window.TcuClass?.page || parseInt(count.textContent) || 1);
    if (count) new MutationObserver(update).observe(count,{childList:true,subtree:true});
    update();
  }

  // The last slide says where to go next. Decks redraw their own pages, so put it back when needed.
  function ending() {
    const host = {
      slides:"#book .closing > div", robot:"#view :has(> .muted)", online:".slide.closing", lab:".slide.closing", stars:".slide:last-of-type"
    }[unit];
    if (offline || !host) return;
    const keys = Object.keys(catalog), next = keys[keys.indexOf(id)+1];
    const inside = {online:"workshop", lab:"next", stars:"online"}[unit];
    const box = make("p","",{className:"tcu-end"});
    box.dataset.tcuUi = "";
    box.append(make("a",t("回學習地圖 →","Back to my map →"),{href:guideURL(id,"#map")}));
    if (inside) box.append(make("a",word(app.units[inside].label) + " →",{href:openUnit(inside,1)}));
    else if (next) box.append(make("a",t("下一堂　","Next lesson · ") + word(catalog[next].title) + " →",{href:guideURL(next)}));
    box.addEventListener("click",event => event.stopPropagation());
    const place = () => {
      if (app.page !== material.pages && unit !== "stars") return box.remove();
      const target = el(document,host);
      if (target && box.parentNode !== target) target.append(box);
    };
    document.addEventListener("tcu:page",place);
    const deck = el(document,unit === "robot" ? "#view" : "#book");
    if (deck) new MutationObserver(place).observe(deck,{childList:true,subtree:true});
    place();
  }

  function start() {
    bindGuide();
    lessonTools();
    fitDeck();
    observeLesson();
    ending();
    watchMissions();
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
    app.restorePlace();
    addEventListener("pageshow", event => { if (event.persisted) refresh(true); });
    addEventListener("storage", () => refresh());
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded",start,{once:true});
  else start();
})();
