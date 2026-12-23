// Only open work in the local editor. Never serialize a live classroom DOM, browser
// storage or student input into a downloadable copy of the teaching materials.
(() => {
  "use strict";
  const app = window.TCU;
  if (!app) return;
  const {t, word, catalog, stats} = app;
  const esc = value => String(value).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
  function save(name,contents,type) {
    const anchor = document.createElement("a");
    anchor.href = URL.createObjectURL(new Blob([contents],{type}));
    anchor.download = name;
    document.body.append(anchor);
    anchor.click();
    anchor.remove();
    setTimeout(() => URL.revokeObjectURL(anchor.href),60000);
  }

  function notebook(key) {
    const {project, completed} = stats(key);
    const item = catalog[key];
    const title = word(item.project.title);
    const rows = item.project.fields.map((field,i) => [word(field.label),project[i]]);
    const status = completed ? t("已完成","Complete") : t("草稿","Draft");
    const subtitle = word(item.title) + " · " + status;
    // Build a self-contained, printable file. Form text never becomes active markup.
    const html = '<!doctype html><html lang="'+t("zh-Hant","en")+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'+
      '<title>'+esc(title)+'</title><style>*{box-sizing:border-box}body{margin:0;color:#261c55;background:#f2effb;font:18px/1.66 system-ui,sans-serif}'+
      'main{width:min(100%,920px);margin:auto;background:#fffdf8;min-height:100vh;padding:6%}header{background:#ded5ff;padding:5%}'+
      'h1,h2{line-height:1.35;margin:.28em 0}h1{font-size:clamp(1.55rem,5vw,2.8rem)}h2{font-size:1.3em;width:fit-content;background:linear-gradient(transparent 78%,#ffdf62 78%)}'+
      'b{color:#4431b2}section{padding:1.1em 0;border-bottom:1px dashed #afa4de}p{margin:.55em 0;white-space:pre-wrap;overflow-wrap:anywhere}'+
      '@media print{body,main{background:white;font-size:12pt}main{padding:0;min-height:auto}header,h2{break-after:avoid}}</style></head><body><main>'+
      '<header><b>TZU CHI UNIVERSITY</b><h1>'+esc(title)+'</h1>'+esc(subtitle)+'</header>'+
      rows.map(([label,text],i) => '<section><h2>0'+(i+1)+'　'+esc(label)+'</h2><p>'+esc(text || "—")+'</p></section>').join("")+
      '</main></body></html>';
    return {html, title, subtitle, rows};
  }

  // The original studio keeps its existing four-slide exporter. The new workshop
  // and the course guide both render the same five-slide research draft.
  function slideProject() {
    return app.unit === "studio" ? window.TcuClass.project() : app.researchProject();
  }

  let loading;
  function pdfLibrary() {
    if (window.PDFLib) return Promise.resolve(window.PDFLib);
    if (!loading) loading = new Promise((resolve,reject) => {
      const script = document.createElement("script");
      script.onload = () => resolve(window.PDFLib);
      script.onerror = () => { loading = null; reject(new Error("Could not load the PDF library")); };
      script.src = app.site("learn/pdf-lib.js");
      document.head.append(script);
    });
    return loading;
  }
  // Render each page locally so Traditional Chinese, Latin characters, and symbols
  // are preserved even if the PDF reader has a different set of fonts.
  async function projectPdf(key, project, filename) {
    const {PDFDocument} = await pdfLibrary();
    const pdf = await PDFDocument.create();
    const slides = key === "html";
    pdf.setTitle(slides ? project.work.title : project.title);
    pdf.setCreator("Tzu Chi University · Course projects");
    const canvas = document.createElement("canvas");
    const width = slides ? 1120 : 792, height = slides ? 630 : 1120;
    canvas.width = width * 2;
    canvas.height = height * 2;
    const ctx = canvas.getContext("2d");
    ctx.scale(2,2);
    const margin = slides ? 68 : 58, column = width - 2 * margin;
    const font = (size,bold) => {ctx.font = (bold ? "700 " : "400 ") + size+'px system-ui,"PingFang TC","Microsoft JhengHei",sans-serif';};
    const wrap = (text,size,bold=false) => {
      font(size,bold);
      const lines = [];
      for (const paragraph of String(text || "—").split(/\r?\n/)) {
        let line = "";
        for (const token of paragraph.match(/[a-zA-Z0-9’'-]+|./gu) || []) {
          if (line && ctx.measureText(line+token).width > column) {
            lines.push(line.trimEnd());
            line = "";
          }
          if (ctx.measureText(token).width > column) {
            for (const ch of token) {
              if (ctx.measureText(line+ch).width > column) {lines.push(line);line="";}
              line += ch;
            }
          } else line += token;
        }
        lines.push(line);
      }
      return lines;
    };
    const ink = "#251c54", violet = "#4530b4";
    let y;
    function start(label,title) {
      ctx.fillStyle = "#fffdf8";
      ctx.fillRect(0,0,width,height);
      ctx.fillStyle = "#ded5ff";
      ctx.fillRect(0,0,width,slides ? 88 : 150);
      ctx.fillStyle = violet;
      font(16,true);
      ctx.fillText(label,margin,slides ? 51 : 47,column);
      if (title) {
        ctx.fillStyle = ink;
        font(33,true);
        ctx.fillText(title,margin,109,column);
      }
      y = slides ? 127 : 190;
    }
    async function commit() {
      ctx.fillStyle = violet;
      font(14,true);
      ctx.fillText("TZU CHI UNIVERSITY",margin,height-29);
      ctx.textAlign = "right";
      ctx.fillText(String(pdf.getPageCount()+1).padStart(2,"0"),width-margin,height-29);
      ctx.textAlign = "left";
      const jpg = await pdf.embedJpg(canvas.toDataURL("image/jpeg",.94));
      const page = pdf.addPage(slides ? [960,540] : [595.28,841.89]);
      page.drawImage(jpg,{x:0,y:0,width:page.getWidth(),height:page.getHeight()});
    }
    function line(text,size,bold=false) {
      font(size,bold);
      if (bold) {
        ctx.fillStyle = "#ffdf62";
        ctx.fillRect(margin,y-size*.15,Math.min(column,ctx.measureText(text).width+4),size*.24);
      }
      ctx.fillStyle = ink;
      ctx.fillText(text,margin,y,column);
      y += size*1.48;
    }
    if (slides && project.sections) {
      for (const [i,[label,text]] of project.sections.entries()) {
        start("0"+(i+1)+" / 05    "+label);
        let size = 36, body;
        do {
          size--;
          body = wrap(text,size,true);
        } while (size > 15 && body.length * size * 1.48 > 425);
        y = 118 + Math.max(0,(425-body.length*size*1.48)/2) + size;
        for (const value of body) {
          if (y > height-55) { await commit(); start(label+t("（續）"," (continued)")); }
          line(value,size,true);
        }
        await commit();
      }
    } else if (slides) {
      const {work:w,position,whyWrong} = project;
      const options = position ? [w.wrong,w.right] : [w.right,w.wrong];
      const answer = "A. "+options[0]+"\nB. "+options[1]+"\n"+t("答案　","Answer · ")+"AB"[position]+"　"+w.why+
        (whyWrong.trim() && whyWrong !== w.why ? "\n"+t("答錯時　","Hint · ")+whyWrong : "");
      const sections = [[t("提問","Opening"),w.title,w.lead],[t("解釋","Explanation"),w.point,w.detail],
        [t("測驗","Quiz"),w.question,answer],[t("應用","Action"),w.action,w.summary]];
      for (const [i,[label,title,text]] of sections.entries()) {
        let size=31, heading, body, total;
        do {
          size--;
          heading = wrap(title,size*1.55,true);
          body = wrap(text,size);
          total = (heading.length*1.55+body.length)*size*1.48 + 22;
        } while (total > 444 && size > 14);
        start("0"+(i+1)+" / 04    "+label);
        y = 90 + Math.max(0,(480-total)/2) + size * 1.55;
        for (const value of heading) line(value,size*1.55,true);
        y += 18;
        for (const value of body) {
          if (y > height-60) { await commit(); start(label+t("（續）"," (continued)")); }
          line(value,size);
        }
        await commit();
      }
    } else {
      start(project.subtitle,project.title);
      for (const [i,[label,text]] of project.rows.entries()) {
        if (y > height-145) { await commit(); start(project.subtitle,project.title); }
        line("0"+(i+1)+"　"+label,23,true);
        y += 8;
        for (const value of wrap(text,20)) {
          if (y > height-68) { await commit(); start(project.subtitle,project.title); line(label+t("（續）"," (continued)"),20,true); y+=8; }
          line(value,20);
        }
        y+=27;
      }
      await commit();
    }
    save(filename+".pdf",await pdf.save(),"application/pdf");
  }

  app.exportProject = async (key, type) => {
    try {
      const project = key === "html" ? await slideProject() : notebook(key);
      const filename = app.unit === "studio" ? t("我的四頁互動簡報","my-four-slides") : t(catalog[key].project.title[0],"tcu-"+key+"-project");
      if (type === "html") save(filename+".html",project.html,"text/html;charset=utf-8");
      if (type === "pdf") await projectPdf(key,project,filename);
      if (type === "preview") {
        const body = app.dialog(word(catalog[key].project.title));
        const frame = document.createElement("iframe");
        frame.title = word(catalog[key].project.title);
        frame.setAttribute("sandbox","allow-scripts");
        frame.srcdoc = project.html;
        body.append(frame);
      }
    } catch (error) {
      console.warn("Project export unavailable",error);
      alert(t("作品目前無法匯出。請確認草稿仍在，重新開啟課程後再試。","Could not export. Check that your draft is saved and reopen the course."));
    }
  };
  app.projectPdf = () => app.exportProject("html","pdf");
})();
