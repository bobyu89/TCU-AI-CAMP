import { readFileSync } from "node:fs";
import { resolve } from "node:path";

// Bundle only the handwriting ranges used in the teaching notes.
// Both the online lesson and the single-file export use the same local fonts.
export const GET = () => {
  const root = resolve("node_modules/@fontsource");
  const read = (path: string) => readFileSync(resolve(root, path), "utf8");
  const font = (path: string) =>
    "url(data:font/woff2;base64," + readFileSync(resolve(root, path)).toString("base64") + ") format('woff2')";
  const deck = readFileSync("public/class/slides.html", "utf8");
  const letters = [
    ...new Set(
      [...deck.matchAll(/\bhand\(\s*(?:T\(\s*)?(?:\[\s*)?["']([^"']+)/g)]
        .flatMap((match) => [...match[1]].map((c) => c.codePointAt(0)!))
        .filter((n) => n > 255),
    ),
  ];
  const chunks = read("iansui/400.css").match(/@font-face\s*\{[^}]+}/g) || [];
  const css = chunks
    .map((chunk) => {
      const ranges = chunk.match(/unicode-range:\s*([^;]+)/)?.[1] || "";
      const file = chunk.match(/files\/[^)]+\.woff2/)?.[0];
      const use = [...ranges.matchAll(/U\+([\da-f]+)(?:-([\da-f]+))?/gi)].some(([, from, to]) =>
        letters.some((n) => n >= parseInt(from, 16) && n <= parseInt(to || from, 16)),
      );
      return file && use
        ? `@font-face{font-family:Hand;font-display:swap;src:${font("iansui/" + file)};unicode-range:${ranges}}`
        : "";
    })
    .join("");
  const licenses = ["iansui", "young-serif"].map((f) => "/*" + read(f + "/LICENSE") + "*/").join("\n");
  return new Response(
    licenses +
      "\n@font-face{font-family:Young;src:" +
      font("young-serif/files/young-serif-latin-400-normal.woff2") +
      "}\n" +
      css,
    {
      headers: { "Content-Type": "text/css; charset=utf-8" },
    },
  );
};
