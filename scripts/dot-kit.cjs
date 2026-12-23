// Collect both language versions from a clean export. No user content is read.
const JSZip = require("jszip");
const fs = require("node:fs");

module.exports = async function pack(samples) {
  const zip=new JSZip();
  const put=(path,content)=>zip.file(path,content,{date:new Date("2026-12-11T00:00:00Z"),createFolders:false});
  put("START-HERE.txt",[
    "用 dot 打造你的研究 AI Agent  /  DOT LAB  /  60 MIN",
    "",
    "解壓縮後，用桌機瀏覽器開啟 zh-Hant/START.html。按方向鍵換頁，M 顯示地圖，F 切換全螢幕，S 開啟講者視窗。手機可左右滑動。",
    "在第 16 頁填研究主題，第 17 頁另存檢索式，第 24 頁核對週報設定，第 28 頁取出自己的 dot 指令。學員資料只存在瀏覽器，請從「課堂成果」另存備份。",
    "practice/ 有三篇公開文獻筆記、RIS 書目、模擬資料與 R 程式。skill.md 和 starter.md 可以依自己的主題改寫。",
    "簡報可離線使用，外部網站和帳號操作需要網路與權限。不要輸入病人資料或私人紀錄。產品與評比採用 2026-12-11 教材存檔。",
    "",
    "Build your research AI agent with dot",
    "",
    "Extract this archive and open en/START.html in a desktop browser. Arrow keys navigate, M opens the map, F toggles fullscreen, and S opens the presenter. Swipe on phones.",
    "Set your topic on slide 16, save the query on 17 and review weekly settings on 24. Export your instructions on 28. Use Results to back up work saved in your browser.",
    "The practice folder contains three source notes, a RIS file, synthetic data, R code and reusable sample instructions in skill.md and starter.md.",
    "The slides work offline. External services require connectivity and permission. Use public or fictional data only. Product details and benchmark use the 11 Dec 2026 course archive."
  ].join("\n")+"\n");
  for(const [index,dir] of ["zh-Hant","en"].entries()){
    put(dir+"/START.html",fs.readFileSync("dist/downloads/robot"+(index?"-en":"")+".html"));
    for(const [file,content] of samples[index]){
      if (file.includes("/")||file.includes("\\")||!content)throw Error("Invalid practice file");
      put(dir+"/practice/"+file,content);
    }
  }
  for(const font of ["fusion","start"])put("licenses/"+font+".txt",fs.readFileSync("public/class/pixel/LICENSE-"+font+".txt"));
  const name="public/files/course-decks/dot-student-kit.zip";
  fs.writeFileSync(name,await zip.generateAsync({type:"nodebuffer",compression:"DEFLATE",compressionOptions:{level:7}}));
  console.log("Bilingual standalone lessons and practice files → "+name);
};
