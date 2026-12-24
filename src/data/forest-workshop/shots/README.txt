操作截圖放這裡
<代號>.webp       中文介面，例如 a1.webp
<代號>-en.webp    英文介面，例如 a1-en.webp
manifest.json     每張圖的替代文字（alt）和紅圈編號的意思（marks）

放好後執行 npm run build:forest，圖就會換上去。圖上的紅框要和那一頁的步驟一致。
只有中文截圖時，英文版先用中文的圖並註明。原本用示意圖的步驟，英文版維持英文示意圖。
還沒有圖的代號，會先用 ../shots.mjs 指定的舊圖，或 ../activities.js 的 sketch() 示意圖。
course.txt 裡的 shot= 決定哪一頁用哪張圖。
請先檢查圖裡沒有電子郵件、帳號、金鑰、私人路徑或別人的資料。

manifest.json 可以用兩種寫法：
{"a1":{"alt":["中文","English"],"marks":[["1 說明"],["1 what it shows"]]}}
[{"id":"a1","altZh":"中文","altEn":"English","marks":[{"zh":"1 說明","en":"1 what it shows"}]}]

圖上如果標編號，請用那一頁步驟的編號（1 就是第 1 步）。示意圖也是這樣標。
e3 要拍下面那個展開的「我的劃線」，才看得到整句和註解「瑜伽」。
d7 的「你選取的」後面只有篇名，沒有作者。
