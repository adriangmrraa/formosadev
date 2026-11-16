// Re-export de PNGs desde el HTML local usando la MISMA via que el propio HTML:
// clona cada slide, sustituye imagenes locales por LOCAL_EXPORT_ASSETS y snapdom.toBlob.
// Uso: node export_pngs_v2.mjs <htmlBase> <outDir> <prefix> <count>
import { chromium } from 'playwright';
import path from 'node:path';
import fs from 'node:fs';
import url from 'node:url';

const [htmlBase, outDir, prefix, count] = process.argv.slice(2);
const N = parseInt(count, 10);
fs.mkdirSync(outDir, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 700, height: 1000 } });
page.on('console', (m) => { if (m.type() === 'error') console.error('PAGE_ERR', m.text()); });
page.on('pageerror', (e) => console.error('PAGE_EXC', e.message));

await page.goto(url.pathToFileURL(path.resolve(htmlBase)).href, { waitUntil: 'networkidle' });
await page.waitForFunction(() => typeof window.snapdom !== 'undefined' && typeof window.blob === 'function', null, { timeout: 30000 });

for (let i = 0; i < N; i++) {
  const b64 = await page.evaluate(async (idx) => {
    const blob = await window.blob(idx);
    const buf = await blob.arrayBuffer();
    const bytes = new Uint8Array(buf);
    let bin = '';
    const chunk = 0x8000;
    for (let j = 0; j < bytes.length; j += chunk) {
      bin += String.fromCharCode.apply(null, bytes.subarray(j, j + chunk));
    }
    return btoa(bin);
  }, i);
  const file = path.join(outDir, `${prefix}-${String(i + 1).padStart(2, '0')}.png`);
  fs.writeFileSync(file, Buffer.from(b64, 'base64'));
  console.log('OK', file, fs.statSync(file).size, 'bytes');
}
await browser.close();
console.log('EXPORT_DONE');
