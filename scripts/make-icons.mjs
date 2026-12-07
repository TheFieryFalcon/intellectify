// Renders the site icons from apps/web/static/favicon.svg (SPEC §16.1): favicon.ico (16, 32, 48),
// apple-touch-icon.png (180, square: iOS rounds it) and icon-192.png / icon-512.png.
// Run after changing the SVG: node scripts/make-icons.mjs (needs Playwright's Chromium).
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const { chromium } = createRequire(import.meta.url)("playwright");
const dir = fileURLToPath(new URL("../apps/web/static/", import.meta.url));
const svg = readFileSync(dir + "favicon.svg", "utf8");
// Square version for Apple: no rounded corners, the tile fills the image.
const square = svg.replace(/<rect([^>]*) rx="[^"]*"/, "<rect$1");

const browser = await chromium.launch();
const page = await browser.newPage();
async function png(source, n) {
  await page.setViewportSize({ width: n, height: n });
  await page.setContent(`<body style="margin:0"><img width="${n}" height="${n}" src="data:image/svg+xml;base64,${Buffer.from(source).toString("base64")}">`);
  return page.screenshot({ omitBackground: true, clip: { x: 0, y: 0, width: n, height: n } });
}

/** An .ico holding PNG images (supported by every current browser). */
function ico(images) {
  const head = Buffer.alloc(6 + 16 * images.length);
  head.writeUInt16LE(1, 2);
  head.writeUInt16LE(images.length, 4);
  let offset = head.length;
  images.forEach(({ n, data }, i) => {
    const e = 6 + 16 * i;
    head.writeUInt8(n % 256, e);
    head.writeUInt8(n % 256, e + 1);
    head.writeUInt16LE(1, e + 4);
    head.writeUInt16LE(32, e + 6);
    head.writeUInt32LE(data.length, e + 8);
    head.writeUInt32LE(offset, e + 12);
    offset += data.length;
  });
  return Buffer.concat([head, ...images.map((im) => im.data)]);
}

const sizes = [16, 32, 48];
writeFileSync(dir + "favicon.ico", ico(await Promise.all(sizes.map(async (n) => ({ n, data: await png(svg, n) })))));
writeFileSync(dir + "apple-touch-icon.png", await png(square, 180));
writeFileSync(dir + "icon-192.png", await png(svg, 192));
writeFileSync(dir + "icon-512.png", await png(svg, 512));
await browser.close();
console.log("icons written to apps/web/static");
