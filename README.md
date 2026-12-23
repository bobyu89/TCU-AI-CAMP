# 慈濟大學課程

Bob 在慈濟大學的教材，從 [個人網站](https://bobyu89.github.io/personal-website/) 抽出來，可以單獨打開和修改。

## 有哪些內容

| 內容 | 頁面路徑 | 要改哪裡 |
| --- | --- | --- |
| 入口 | `/` | `src/pages/index.astro` |
| **Obsidian 研究筆記課** 首頁 | `/workshop/obsidian/` | `src/pages/workshop/obsidian/index.astro` |
| 線上課投影 | `/workshop/obsidian/online/slides/` | `src/pages/workshop/obsidian/online/slides/index.astro` |
| Markdown 練習頁 | `/workshop/obsidian/online/practice/` | 同上資料夾的 `practice/` |
| 線上課講稿 | `/workshop/obsidian/online/script/` | `src/data/obsidian-course/online-script.md` |
| 實體工作坊步驟 | `/workshop/obsidian/workshop/` | `src/data/obsidian-course/workshop.ts` |
| 實體工作坊投影 | `/workshop/obsidian/workshop/slides/` | `src/pages/workshop/obsidian/workshop/slides/index.astro` |
| 實體工作坊講稿 | `/workshop/obsidian/workshop/script/` | `src/data/obsidian-course/workshop-script.md` |
| 課後進階 | `/workshop/obsidian/next/` | `src/data/obsidian-course/next.ts` |
| 個人 AI 助理星系圖 | `/files/obsidian-course/ai-agents/` | `public/files/obsidian-course/ai-agents/index.html` |
| **12/25 教師交流**：一篇文獻，三個工具 | `/nursing-lab/tcu/` | `public/nursing-lab/tcu/` |

- 投影的 PDF 和 PPT 在 `public/files/obsidian-course/`，教師交流的在 `public/nursing-lab/tcu/`。
- 課後參考的 17 堂簡報沒有放進來，頁面上的連結連到[原本的網站](https://bobyu89.github.io/obsidian-research-notes/)。

## 在自己電腦打開

需要 Node.js 22 以上。

```bash
npm install
```

```bash
npm run dev
```

打開 http://localhost:4321 。

## 還沒設定的

這個 repo 沒有自動發佈網站。目前給學員的網址和 QR code 仍然是個人網站上的那一份，在這裡改，學員看到的不會變。
