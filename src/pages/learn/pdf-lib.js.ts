import { readFileSync } from "node:fs";
import { createRequire } from "node:module";

// Served locally, loaded only when a learner asks for a PDF.
const require = createRequire(import.meta.url);
export const GET = () => new Response(readFileSync(require.resolve("pdf-lib/dist/pdf-lib.min.js")), {
  headers: { "Content-Type": "text/javascript; charset=utf-8" },
});
