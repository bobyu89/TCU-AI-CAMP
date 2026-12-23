// The class, course page and backpack use exactly the same local presentation.
// The reader runs in a sandboxed preview or on its own, with no external dependencies.
(() => {
  "use strict";
  const app = window.TCU;
  if (app.id !== "html" && app.unit !== "backpack") return;
  const { t } = app;
  const escape = (value) =>
    String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  const names = t(
    ["研究題目", "研究動機", "研究方法", "研究結果或預期結果", "臨床意義與下一步"],
    ["Research topic", "Motivation", "Methods", "Findings or expected results", "Implications and next steps"],
  );
  const example = t(
    [
      "衛教後，三個月的追蹤資料完整嗎？",
      "如果只看到完成追蹤的人，我們可能忽略其他參與者的經驗。",
      "虛構練習。招募 100 人，三個月後清點完成追蹤的人數。",
      "三個月後，75 人完成追蹤，25 人未完成。這份資料只能回答追蹤情形。",
      "先檢查聯絡紀錄，了解未完成的原因。評估衛教成效還需要前後測量資料。",
    ],
    [
      "How complete is follow-up three months after patient education?",
      "If we only hear from those who complete follow-up, we may miss other experiences.",
      "Fictional exercise. We enrolled 100 people and counted how many completed follow-up at three months.",
      "At three months, 75 completed follow-up and 25 did not. These counts describe participation only.",
      "Review contact records to investigate missing data. To assess change, we also need measurements before and after education.",
    ],
  );
  const modes = t(["互動目錄", "先問再揭曉", "點圖看註記"], ["Choose a section", "Ask and reveal", "Tap for a note"]);
  const question = t("你預測會看到什麼結果？", "What result do you expect?");
  const note = t("這項結果有哪些限制？", "What limits this finding?");
  app.researchText = { names, example, modes, question, note };

  // All five drawings and the navigation code live inside the student's own file.
  function picture(i) {
    const art = [
      '<path d="M45 36h146q19 0 19 17v65q0 18-19 18h-74l-44 28 4-28H46q-20 0-20-18V54q0-18 19-18Z" fill="#fffcf6"/><path d="M92 74c0-32 54-29 48 2-2 13-21 14-21 26m0 14v1" stroke="#4d33c0" stroke-width="11"/>',
      '<g transform="rotate(-6 100 100)"><path fill="#ffdf64" d="M27 31h130v134H27z"/><path d="M46 56h90M46 80h50M46 104h72M46 128h88"/></g><path d="m153 122 45 40" stroke-width="28"/><path stroke="#eb8947" stroke-width="16" d="m153 122 45 40"/><circle cx="130" cy="86" r="50" fill="#bcece6" fill-opacity=".82"/><path d="M99 78q3-20 26-24" stroke="#fff" stroke-width="9"/>',
      '<rect x="44" y="21" width="133" height="152" rx="7" fill="#fffdf8"/><rect x="81" y="12" width="62" height="26" rx="5" fill="#a991fa"/><path d="M69 66h8m16 0h57M69 97h8m16 0h57M69 128h8m16 0h57"/><path fill="#ffa356" d="M198 61l19 9-43 84-19 11 1-23z"/><path d="m156 142 18 12"/>',
      '<rect x="22" y="37" width="186" height="109" rx="12" fill="#fffcf6"/><path d="M115 146v19m-43 0h88M44 94h29l15-24 24 51 19-31 11 10h42" stroke="#5534bd" stroke-width="7"/><path fill="#ffab55" d="m155 115 47 15-21 7-8 22Z"/>',
      '<path fill="#fffdf8" d="M18 45Q74 31 115 64q38-34 98-20v113q-53-13-98 16-46-28-97-16Z"/><path d="M115 64v109M40 77l41 7m-41 16 41 7m-41 16 41 7"/><path d="m135 99 17 14 41-50" stroke="#4a31b9" stroke-width="11"/>',
    ];
    return `<svg viewBox="0 0 235 200" aria-hidden="true" stroke="#281e57" stroke-width="4.8" fill="none" stroke-linejoin="round" stroke-linecap="round">
      <ellipse cx="117" cy="103" rx="110" ry="87" fill="#e1d6ff" stroke="none"/>
      ${art[i]}<path d="m205 19 4 10 10 4-10 4-4 11-4-11-10-4 10-4Z" fill="#ffdb5b"/>
    </svg>`;
  }

  function reader() {
    const pages = [...document.querySelectorAll("section")];
    let at = 0;
    function go(n) {
      if (!pages[n]) return;
      at = n;
      pages.forEach((p, i) => (p.hidden = i !== at));
      document.querySelector("#prev").disabled = !at;
      document.querySelector("#next").disabled = at === pages.length - 1;
      document.querySelector("output").textContent = at + 1 + " / " + pages.length;
      window.scrollTo(0, 0);
    }
    document.querySelector("#prev").onclick = () => go(at - 1);
    document.querySelector("#next").onclick = () => go(at + 1);
    document.querySelectorAll("[data-to]").forEach((b) => (b.onclick = () => go(+b.dataset.to)));
    document.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft") go(at - 1);
      if (event.key === "ArrowRight") go(at + 1);
      if (event.key === "Home") go(0);
      if (event.key === "End") go(pages.length - 1);
    });
    go(0);
  }

  app.researchProject = (work = app.research(), four = false) => {
    const labels = four
      ? t(["研究問題", "追蹤人數", "資料限制", "下一步討論"], ["Question", "Follow-up", "Limitations", "Discussion"])
      : names;
    const pages = four
      ? [
          work.first.trim() || example[0],
          t("100 人中，75 人完成三個月追蹤。", "75 of 100 participants completed three-month follow-up."),
          t("未完成的原因和衛教成效都還不知道。", "Neither the reasons for missing data nor the outcomes are known."),
          t("我們可以從哪些紀錄了解未完成的原因？", "Which records might help explain the missing data?"),
        ]
      : work.pages;
    const title = pages[0]?.trim() || t("研究簡報草稿", "Research draft");
    const mode = four ? -1 : work.mode;
    const extra = mode === 1 ? work.note.trim() || question : work.annotation.trim() || note;
    const sections = labels.map((label, i) => [label, pages[i] || "—"]);
    const slides = sections
      .map(([label, content], i) => {
        const text = `<h2>${escape(content)}</h2>`;
        const reveal = i === 3 && mode === 1;
        const annotation = i === 3 && mode === 2;
        const links = labels
          .slice(1)
          .map((s, k) => `<button data-to="${k + 1}">0${k + 2}　${s}</button>`)
          .join("");
        const results = four && i === 1;
        return `<section ${i ? "hidden" : ""}>
       <div><h1>0${i + 1}　${label} ${four ? t("　／　虛構資料", "　/　Fictional data") : ""}</h1>
         ${reveal ? `<h2>${escape(extra)}</h2><details><summary>${t("揭曉結果", "Reveal the result")}</summary><p>${escape(content)}</p></details>` : text}
         ${mode === 0 ? (i === 0 ? `<nav>${links}</nav>` : `<button data-to="0">← ${t("回到目錄", "Back to overview")}</button>`) : ""}
       </div>
       ${
         results
           ? `<div><div class="icons" role="img" aria-label="75 / 100">${"<i></i>".repeat(100)}</div>
       <details><summary>${t("切換表格", "Toggle table")}</summary>
       <table><tr><th>${t("完成", "Complete")}</th><td>75</td></tr><tr><th>${t("未完成", "Incomplete")}</th><td>25</td></tr><tr><th>${t("合計", "Total")}</th><td>100</td></tr></table></details></div>`
           : annotation
             ? `<details><summary>${picture(i)}＋ ${t("點圖看註記", "Select for note")}</summary><p>${escape(extra)}</p></details>`
             : picture(four ? [0, 3, 1, 4][i] : i)
       }
      </section>`;
      })
      .join("");
    if (mode === 1 || mode === 2)
      sections[3][1] = mode === 1 ? extra + "\n" + sections[3][1] : sections[3][1] + "\n" + extra;
    const html = `<!DOCTYPE html><html lang="${app.lang === "en" ? "en" : "zh-Hant"}"><meta charset="utf-8">
    <meta name="viewport" content="width=device-width,initial-scale=1"><title>${escape(title)}</title>
    <style>
      *{box-sizing:border-box}body{margin:0;font:18px/1.6 system-ui,sans-serif;background:radial-gradient(#493ba81c .8px,transparent 1px) 0 0 / 18px 18px #fffdf7;color:#261b56}
      section{padding:5vh 7vw;min-height:calc(100dvh - 76px);display:grid;grid-template-columns:1.55fr 1fr;align-items:center;gap:5vw;overflow-wrap:anywhere}
      section:first-child{background:#e1d6ff}section[hidden]{display:none}h1{color:#4931bf;font-size:clamp(17px,1.65vw,34px)}
      h2{font-size:clamp(24px,3.25vw,65px);line-height:1.4;text-wrap:balance;white-space:pre-line}
      h2:first-line{background:linear-gradient(transparent 74%,#ffdf62 0)}
      p{font-size:clamp(18px,2vw,40px);white-space:pre-line}button,summary{font:700 1em/1.4 system-ui;color:#4533b3;cursor:pointer;padding:.6em .85em;background:#fff;border:2px solid;border-radius:8px}
      button:disabled{opacity:.35}button:hover,summary:hover{background:#ffdf62}summary svg,section>svg{display:block;width:100%;max-height:48vh}
      nav,footer{display:flex;flex-wrap:wrap;gap:.55em}footer{justify-content:center;align-items:center;gap:1.2em;position:sticky;bottom:0;background:#fffdf7;height:76px;border-top:3px solid #d2c6fc}
      .icons{display:grid;gap:4px;grid-template-columns:repeat(10,1fr);margin:0 auto 1em;width:min(100%,44vh)}
      i{position:relative;aspect-ratio:1;color:#4937c0}i:nth-child(n+76){color:#df701c}
      i:before,i:after{content:"";position:absolute;left:32%;top:0;width:36%;height:36%;background:currentColor;border-radius:50%}
      i:after{left:15%;top:40%;width:70%;height:55%;border-radius:50% 50% 20% 20%}table{width:100%;text-align:left}td{text-align:right}
      .icons:has(+details[open]){display:none}
      @media(max-width:740px){section{display:flex;flex-direction:column;align-items:stretch;justify-content:center;gap:1em}section>svg,summary svg{height:24vh}.icons{max-width:65vw}}
      @media print{section,section[hidden]{display:grid;break-after:page}footer,button{display:none}}
    </style><main>${slides}</main><footer><button id="prev" aria-label="${t("上一頁", "Previous")}">←</button><output aria-live="polite"></output><button id="next" aria-label="${t("下一頁", "Next")}">→</button></footer>
    <script>(${reader.toString()})();<\/script></html>`;
    return { html, sections, work: { ...work, title } };
  };
})();
