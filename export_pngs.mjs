// Re-export de PNGs desde el HTML local (SnapDOM en el HTML) vía Playwright.
// Uso: node export_pngs.mjs <htmlBase> <outDir> <width> <height> <prefix> <count>
import { chromium } from 'playwright';
import path from 'node:path';
import fs from 'node:fs';
import url from 'node:url';

const [htmlBase, outDir, w, h, prefix, count] = process.argv.slice(2);
const W = parseInt(w, 10), H = parseInt(h, 10), N = parseInt(count, 10);
fs.mkdirSync(outDir, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });

const abs = path.resolve(htmlBase);
await page.goto(url.pathToFileURL(abs).href, { waitUntil: 'networkidle' });

for (let i = 0; i < N; i++) {
  await page.evaluate((idx) => { if (typeof show === 'function') show(idx); }, i);
  await page.waitForTimeout(450);
  const dataUrl = await page.evaluate(async () => {
    const slide = document.querySelector('.slide.active') || document.querySelector('.slide');
    if (!slide) throw new Error('no slide');
    // SnapDOM si está disponible; si no, html2canvas; si no, error explícito.
    if (window.snapdom) {
      const result = await window.snapdom(slide, { backgroundColor: '#ffffff', scale: 1 });
      return result.toPng().src;
    }
    throw new Error('snapdom no disponible');
  });
  const b64 = dataUrl.split(',')[1];
  const file = path.join(outDir, `${prefix}-${String(i + 1).padStart(2, '0')}.png`);
  fs.writeFileSync(file, Buffer.from(b64, 'base64'));
  console.log('OK', file);
}
await browser.close();
console.log('EXPORT_DONE');
