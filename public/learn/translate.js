// The original teaching text stays in place. Only known UI and lesson phrases are
// translated. Notes, work submitted in forms, research data and reference URLs never are.
(() => {
  "use strict";
  const app = window.TCU;
  if (!app || app.native) return;
  const {en, unit, t, course} = app;
  const dict = window.TcuEnglish || {};
  const phrase = text => {
    if (!en || !text) return text;
    if (!/[\u3400-\u9fff]/.test(text) && text !== "＝「") {
      return text.replaceAll("、",", ").replaceAll("（＋AI）"," (+ AI) ").replaceAll("（","(").replaceAll("）",")").replaceAll("。",".").replaceAll("："," · ").replaceAll("，",", ");
    }
    const normalized = text.trim().replace(/\s+/g, " ");
    let value = dict[normalized];
    if (!value) {
      value = normalized
        .replace(/^第 (\d+) 名（40 個中）・(L\d+)$/, "Rank $1 of 40 · $2")
        .replace(/^「(.+)」最高：(.+)（([.\d]+)），最低：(.+)（([.\d]+)）。$/, (_,domain,first,high,last,low) =>
          (dict[domain] || domain) + " · Highest " + first + " (" + high + "), lowest " + last + " (" + low + ").")
        .replace(/^步驟 (\d+)(?:／(\d+))?$/, (_,n,total) => "Step " + n + (total ? " / " + total : ""))
        .replace(/^已完成 (\d+)／(\d+)$/, "$1 / $2 complete")
        .replace(/^(\d+–\d+) 分$/, "$1 min");
    }
    if (value === normalized) return text;
    return text.slice(0, text.indexOf(text.trim())) + value + text.slice(text.trimEnd().length);
  };
  app.phrase = phrase;
  function convert(root) {
    if (!en || root.closest?.("script,style,[data-out],[data-tcu-ui]")) return;
    if (root.nodeType === 3) {
      if (!root.parentElement?.closest("textarea,script,style,[data-out],[data-tcu-ui]")) {
        let val = phrase(root.data);
        if (val !== root.data) {
          if (root.previousSibling?.matches?.("b,strong,em,code,a,mark,span,small") && /^[a-z0-9(“·]/i.test(val)) val = " " + val;
          if (root.nextSibling?.matches?.("b,strong,em,code,a,mark,span,small") && /[a-z0-9?,.!·”)]$/i.test(val)) val += " ";
          root.data = val;
        }
      }
      return;
    }
    if (root.nodeType !== 1) return;
    if (root.hasAttribute("data-en")) root.textContent = root.dataset.en;
    if (root.hasAttribute("data-placeholder")) root.placeholder = root.dataset.placeholder;
    for (const attr of ["alt","aria-label","placeholder","title","data-title","data-ins","data-copy"]) {
      if (root.hasAttribute(attr)) root.setAttribute(attr, phrase(root.getAttribute(attr)));
    }
    if (root.tagName !== "TEXTAREA") for (const node of root.childNodes) convert(node);
  }
  if (en) {
    document.querySelectorAll('a[href$="/TCU-demo.zip"]').forEach(link => {
      link.href = app.site("nursing-lab/tcu/TCU-demo-en.zip");
    });
    document.title = unit === "guide" ? course.title[1] + " | Tzu Chi University" : phrase(document.title);
    convert(document.body);
    document.documentElement.classList.remove("tcu-wait");
    if (unit === "stars") {
      document.querySelectorAll(".ptitle .en, .slide:nth-child(4) .card .en:not(:first-child)").forEach(node => node.hidden = true);
    }
    if (unit === "tools" || unit === "talk") {
      const title = document.querySelector("h1 .nw:last-child, h1 em");
      if (title && title.textContent.trim() === "Three tools") title.textContent = "three tools";
    }
    // Only these pages render additional lesson strings after load.
    if (["talk","stars","workshop","next","practice"].includes(unit)) {
      new MutationObserver(events => {
        for (const e of events) {
          if (e.target.parentElement?.closest("[data-out],[data-tcu-ui]")) continue;
          for (const node of e.addedNodes) convert(node);
        }
      }).observe(document.body,{childList:true,subtree:true});
    }
  }
  if (unit === "talk") {
    // The simulation is not a real Zotero integration. Keep user edits on language changes.
    let previous;
    try { previous = JSON.parse(sessionStorage.getItem("tcu.sim.v1")); } catch {}
    const values = previous || {};
    const store = () => {
      try { sessionStorage.setItem("tcu.sim.v1",JSON.stringify(values)); } catch {}
    };
    for (const [id,example] of [["mine","Use yoga as an example next week."],["term","yoga"]]) {
      const field = document.getElementById(id);
      field.value = values[id] ?? t(field.defaultValue, example);
      field.addEventListener("input", () => {
        values[id] = field.value;
        store();
      });
    }
    if (en) {
      const pack = document.getElementById("pack");
      pack.href = pack.dataset.english || app.site("nursing-lab/tcu/TCU-demo-en.zip");
      pack.download = "TCU-demo-en.zip";
      data.prompts = data.prompts.map(phrase);
      data.chap = data.chap.map(phrase);
    }
    if (values.synced) document.getElementById("sync").click();
    if ([1,2].includes(values.choice)) choose(values.choice);
    if (values.searched) find();
    document.getElementById("sync").addEventListener("click", () => {
      values.synced = document.getElementById("received").classList.contains("on");
      store();
    });
    document.querySelectorAll("[data-task]").forEach(button => button.addEventListener("click", () => {
      values.choice = Number(button.dataset.task);
      store();
    }));
    document.getElementById("find").addEventListener("click", () => { values.searched = true; store(); });
    document.getElementById("term").addEventListener("keydown", e => {
      if (e.key === "Enter") { values.searched = true; store(); }
    });
  }
  if (unit === "overview" && location.hash === "#short-agenda") document.getElementById("short-agenda").open = true;
  if (unit === "tools" && en) {
    document.querySelector('a[href="./TCU-Tools.pdf"]').href = app.files("talk","pdf");
    document.querySelector('a[href="./slides/"]').href = app.openUnit("talk");
  }
})();
