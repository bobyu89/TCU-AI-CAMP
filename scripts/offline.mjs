// Build only from pristine Astro output. Never capture a running learner session.
import { parse, serialize } from "parse5";
import { readFileSync, writeFileSync, mkdirSync, existsSync, statSync } from "node:fs";
import { resolve, dirname, extname, relative } from "node:path";
import { units } from "./catalog.cjs";

const dist = resolve("dist");
const base = "/" + (process.env.BASE_PATH || "").split("/").filter(Boolean).join("/");
const target = resolve(dist, "downloads");
const read = path => readFileSync(path,"utf8");
mkdirSync(target,{recursive:true});
const mime = {".jpg":"image/jpeg",".png":"image/png",".svg":"image/svg+xml",".webp":"image/webp",".woff2":"font/woff2",".woff":"font/woff"};
const data = file => "data:"+mime[extname(file)]+";base64,"+readFileSync(file).toString("base64");
const js = text => JSON.stringify(text).replaceAll("<","\\u003c");
const safe = source => source.replace(/<\/script/gi,"<\\/script");
const sourceFile = (path,owner) => {
  const url = path.split(/[?#]/)[0];
  const clean = base !== "/" && url.startsWith(base+"/") ? url.slice(base.length) : url;
  const file = clean.startsWith("/") ? resolve(dist,"."+clean) : resolve(dirname(owner),clean);
  if (relative(dist,file).startsWith("..") || !existsSync(file)) throw new Error("Missing offline asset: "+url);
  return file;
};

function inlineCSS(file) {
  const license = file.endsWith("/pixel/style.css")
    ? ["fusion", "start"].map(font => "/*\n" + read(sourceFile("LICENSE-"+font+".txt", file)) + "\n*/\n").join("") : "";
  return license + read(file).replace(/,url\([^)]+\.woff\)format\("woff"\)/g,"")
    .replace(/url\(["']?([^)"']+\.(?:woff2?|png|webp|jpg|svg))["']?\)/g,(_,url) => "url("+data(sourceFile(url,file))+")");
}
const native = key => ["slides","studio","robot"].includes(key);
function adjust(code,key,file,language) {
  const asset = path => data(sourceFile(path,file));
  if (key === "stars") {
    const icons = Object.fromEntries(["claude","dots","grok","muse"].map(k=>[k,asset("av-"+k+".jpg")]));
    code = code.replace("'av-'+a.id+'.jpg'", () => "("+js(icons)+")[a.id]");
  }
  if (key === "slides") {
    // The research deck switches languages in one file, including its illustrations.
    code = code.replace(/(['"])(\.\.\/img\/studio\/[a-z0-9-]+\.webp)\1/g, (_,q,url) => q + asset(url) + q);
  }
  if (key === "studio") {
    const seats = read(sourceFile("seats-3d.html",file)).replace("new URLSearchParams(location.search)","new URLSearchParams('OFFLINE_SEATS_QUERY')");
    const four = read(sourceFile("four-languages.html",file))
      .replace("new URLSearchParams(location.search)","new URLSearchParams('lang="+language+"')")
      .replace("function setLang(next) {", "$('#other').onclick = e => { e.preventDefault(); setLang(lang === 'en' ? 'zh' : 'en'); };\nfunction setLang(next) {")
      .replaceAll('href="index.html"','href="https://bobyu89.github.io/personal-website/class/"');
    code = code.replace(/src="(\.\.\/img\/studio\/slides-3d.webp|img\/python-attendance(?:-en)?.webp)"/g,(_,path) => 'src="'+asset(path)+'"')
      .replace("frame.src='seats-3d.html?'+new URLSearchParams(","const seatParams=new URLSearchParams(")
      .replace("room={frame,box,live:false", () => "frame.srcdoc="+js(seats)+".replace('OFFLINE_SEATS_QUERY',seatParams);\n  room={frame,box,live:false")
      .replace("const fourLink=()=>", () => "const fourUrl=URL.createObjectURL(new Blob(["+js(four)+"],{type:'text/html;charset=utf-8'}));\nconst fourLink=()=>")
      .replace("four-languages.html?lang='+pageLang()+'","'+fourUrl+'");
  }
  if (key === "robot") {
    const map = read(sourceFile("research-map.html",file)).replace("new URLSearchParams(location.search)","new URLSearchParams('embed=1&lang="+language+"')");
    const filename = "dot-handout"+(language==="en"?"-en":"")+".html";
    const handout = read(sourceFile(filename,file)).split('<link rel="stylesheet" href="../learn/')[0]
      .replace('<link rel="stylesheet" href="dot-handout.css">', () => "<style>"+inlineCSS(sourceFile("dot-handout.css",file))+"</style>")
      .replace(/<nav class="bar".*?<\/nav>/,"")+"</body></html>";
    code = code.replace(/^const slidesURL=.*$/m, "const slidesURL='https://bobyu89.github.io/personal-website/class/slides"+(language==="en"?"-en":"")+".html?page=5'")
      .replace(/'dot-handout(?:-en)?\.html'/g, () => "URL.createObjectURL(new Blob(["+js(handout)+"],{type:'text/html;charset=utf-8'}))")
      .replace(/ src="research-map.html\?embed=1[^"]*"/,"")
      .replace("const m=box.firstChild;m.onload=", () => "const m=box.firstChild;m.srcdoc="+js(map)+";m.onload=");
  }
  return safe(code);
}
function pack(key,language) {
  const item = units[key];
  // These two lesson files already contain their illustrations, fonts, data,
  // facilitator script, coach and practice kit. Never download a learner's copy.
  if (key === "talk") {
    return read(resolve(dist,item.path,language === "en" ? "en.html" : "index.html"))
      .replace("<html lang=", '<html data-offline="' + language + '" lang=');
  }
  const path = (language === "en" && item.en || item.path).split("?")[0];
  const file = resolve(dist,path.endsWith("/") ? path+"index.html" : path);
  const doc = parse(read(file).replaceAll("url(../img/studio/book.svg)",()=> "url("+data(resolve(dist,"img/studio/book.svg"))+")"));
  const text = (node, value) => node.childNodes = [{nodeName:"#text",value,parentNode:node}];
  const walk = parent => {
    if (!parent.childNodes) return;
    parent.childNodes = parent.childNodes.filter(node=>{
      const attrs = Object.fromEntries((node.attrs || []).map(a=>[a.name,a.value]));
      const set = (name,value) => node.attrs.find(a=>a.name===name).value=value;
      if (node.tagName === "html") node.attrs.push({name:"data-offline",value:language});
      if (node.tagName === "link") {
        if (!attrs.href || /^https?:/.test(attrs.href)) return false;
        const local = sourceFile(attrs.href,file);
        if (attrs.rel === "stylesheet") {
          node.tagName = node.nodeName = "style";
          node.attrs = [];
          text(node,inlineCSS(local));
        } else if (attrs.rel==="icon") set("href",data(local));
        else return false;
      }
      if (node.tagName === "img" && !attrs.src.startsWith("data:")) set("src",data(sourceFile(attrs.src,file)));
      if (node.tagName === "script") {
        if (attrs.src) {
          if (native(key) && /english\.js|translate\.js/.test(attrs.src)) return false;
          const local = sourceFile(attrs.src,file);
          const library = ["slides","studio"].includes(key) && attrs.src.endsWith("/downloads.js") ? read(resolve(dist,"learn/pdf-lib.js"))+"\n" : "";
          node.attrs=node.attrs.filter(a=>a.name!=="src");
          // The dot screenshots travel inside the file as well.
          const code = attrs.src.endsWith("/shots.js") ? read(local).replace(/"(pixel\/shots\/[^"]+)"/g,(_,path) => js(data(sourceFile(path,file)))) : read(local);
          text(node,safe(library+code));
        } else if (node.childNodes.length) text(node,adjust(node.childNodes[0].value,key,file,language));
      }
      walk(node);
      return true;
    });
  };
  walk(doc);
  return serialize(doc);
}

// The two original bilingual classes have different source files. Keep both intact
// and start only the selected version, even when the download has been renamed.
function bilingual(key,lang,bodies) {
  return '<!doctype html><html lang="'+lang+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+
    units[key].label[Number(lang==="en")]+'</title></head><body><script>'+
    '(()=>{const versions='+js(bodies)+';const selected=new URLSearchParams(location.search).get("lang")||"'+lang+'";'+
    'window.onload=()=>{const lesson=selected==="en"?versions.en:versions.zh;document.open();document.write(lesson);document.close()};})();'+
    '</script></body></html>';
}
for (const [key,item] of Object.entries(units)) {
  if (!item.pages) continue;
  const bodies = {zh:pack(key,"zh"),en:pack(key,"en")};
  for (const lang of ["zh","en"]) {
    const result = native(key) && key !== "slides" ? bilingual(key,lang,bodies) : bodies[lang];
    writeFileSync(resolve(target,key+(lang==="en"?"-en":"")+".html"),result);
  }
  console.log("Offline HTML · "+key+" · zh + en");
}

// Shown beside each download, so learners on mobile data can decide first.
const sizes = {};
for (const [key,item] of Object.entries(units)) {
  const files = {
    deck: item.pages && (suffix => "downloads/"+key+suffix+".html"),
    pdf: item.pdf && (suffix => item.pdf+suffix+".pdf"),
    ppt: item.ppt && (suffix => item.ppt.replace(".pptx",suffix+".pptx")),
  };
  for (const [format,path] of Object.entries(files)) {
    if (path) sizes[format+":"+key] = ["","-en"].map(suffix => statSync(resolve(dist,path(suffix))).size);
  }
}
writeFileSync(resolve(dist,"learn/sizes.json"),JSON.stringify(sizes));
