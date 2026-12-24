// 子頁面下方的懸浮欄，只在電腦寬度出現。課名和連結取自 catalog.js，改課程資料就會跟著更新。
// 小插圖是 img/campus/dock-*.webp，換課程封面時一起換。
(() => {
  "use strict";
  const source = document.currentScript;
  const base = new URL("../", source.src);
  const catalog = window.TcuCourses;
  const here = window.TCU?.id || source.dataset.here;
  const onGuide = window.TCU?.unit === "guide";

  // Both languages stay in the markup, because the resources page switches without a reload.
  const words = ([zh, en], tag = "span") => ["zh", "en"].map((code, i) => {
    const node = document.createElement(tag);
    node.className = "dock-" + code;
    node.lang = i ? "en" : "zh-Hant-TW";
    node.textContent = i ? en : zh;
    return node;
  });
  // Course names sit on two lines. Chinese breaks at the comma or before 研究, English near the middle.
  const twoLines = ([zh, en]) => {
    const middle = en.length / 2;
    const space = [...en.matchAll(/ /g)].map(m => m.index)
      .sort((a, b) => Math.abs(a - middle) - Math.abs(b - middle))[0];
    return [zh.replace(/，|(?=研究)/, "$&\n"), space ? en.slice(0, space) + "\n" + en.slice(space + 1) : en];
  };
  function link(path, text, key, number) {
    const a = document.createElement("a");
    a.href = new URL(path, base);
    a.dataset.key = key;
    if (number) {
      const cover = document.createElement("img");
      cover.loading = "lazy"; // Phones hide the dock, so they never download these.
      cover.src = new URL("img/campus/dock-" + key + ".webp", base);
      cover.alt = "";
      cover.width = 192;
      cover.height = 128;
      const mark = document.createElement("b");
      mark.textContent = number;
      a.append(cover, mark);
    }
    a.append(...words(text));
    if (key === here) a.setAttribute("aria-current", catalog[key] && !onGuide ? "true" : "page");
    return a;
  }

  const dock = document.createElement("nav");
  dock.className = "dock";
  dock.setAttribute("data-tcu-ui", "");
  dock.setAttribute("aria-label", "TCU AI CAMP");
  dock.append(link("opening/", ["開場", "Opening"], "opening", "00"));
  Object.entries(catalog).forEach(([id, course], i) => {
    dock.append(link("courses/" + id + "/", twoLines(course.title), id, "0" + (i + 1)));
  });
  dock.append(link("backpack/", ["學習背包", "My backpack"], "backpack"));

  // The face-to-face Obsidian workshop has its own deck.
  const units = catalog[here]?.units;
  const lesson = units && (location.pathname.includes("/obsidian/workshop/") ? units.lab : Object.values(units)[0]);
  if (lesson) {
    // One link per language: a lesson either has its own English file or reads ?lang=.
    words(["打開課堂簡報", "Open slides"], "a").forEach((a, i) => {
      const url = new URL(i && lesson.en ? lesson.en : lesson.path, base);
      if (!lesson.en) url.searchParams.set("lang", i ? "en" : "zh");
      a.href = url;
      a.classList.add("dock-go");
      dock.append(a);
    });
  }

  const style = document.createElement("link");
  style.rel = "stylesheet";
  style.href = new URL("dock.css", source.src);
  style.onload = () => {
    document.documentElement.classList.add("has-dock");
    document.body.append(dock);
  };
  document.head.append(style);
})();
