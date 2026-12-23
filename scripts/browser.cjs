// Local-only tests and exports use the static build, including any deployment prefix.
const { chromium } = require('playwright');
const { createServer } = require('node:http');
const { existsSync, createReadStream, statSync } = require('node:fs');
const { extname, resolve, relative } = require('node:path');

const types = {
  html: 'text/html; charset=utf-8', css: 'text/css', js: 'text/javascript', json: 'application/json',
  png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', webp: 'image/webp', svg: 'image/svg+xml',
  woff: 'font/woff', woff2: 'font/woff2', pdf: 'application/pdf', zip: 'application/zip',
  pptx: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
};

async function withSite(run, prefix = process.env.BASE_PATH || '/') {
  const root = resolve('dist');
  if (!existsSync(resolve(root, 'index.html'))) throw new Error('Run npm run build first.');
  const base = ('/' + prefix + '/').replace(/\/{2,}/g, '/');
  const server = createServer((req, res) => {
    try {
      const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
      if (!pathname.startsWith(base)) throw new Error();
      let file = resolve(root, pathname.slice(base.length));
      if (relative(root,file).startsWith('..')) throw new Error();
      if (statSync(file).isDirectory()) file = resolve(file, 'index.html');
      const size = statSync(file).size;
      res.writeHead(200, {
        'Content-Type': types[extname(file).slice(1)] || 'application/octet-stream',
        'Content-Length': size,
      });
      if (req.method === 'HEAD') return res.end();
      createReadStream(file).on('error', () => res.destroy()).pipe(res);
    } catch {
      res.writeHead(404);
      res.end();
    }
  });
  await new Promise((ok, fail) => server.once('error',fail).listen(0, '127.0.0.1', ok));
  const origin = 'http://127.0.0.1:' + server.address().port;
  let browser;
  try {
    const executablePath = process.env.CHROMIUM_PATH ||
      (!existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium') ? '/usr/bin/chromium' : undefined);
    browser = await chromium.launch({ executablePath });
    await run(browser, origin + base);
  } finally {
    await browser?.close();
    server.close();
  }
}
module.exports = { withSite };
