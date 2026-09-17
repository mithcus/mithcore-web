import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { createElement as h } from "react";
import { ImageResponse } from "next/og.js";
import sharp from "sharp";

// Reuse the exact vector identity and preserved sculpture in both locale cards.
const root = new URL("../", import.meta.url);
const file = (path) => new URL(path, root);
const wordmark = await readFile(file("public/brand/wordmark.svg"));
const hero = await sharp(await readFile(file("public/brand/core-sculpture.webp"))).png().toBuffer();
const source = (type, buffer) => `data:image/${type};base64,${buffer.toString("base64")}`;
const copy = {
  en: ["Useful software.", "Thoughtfully built.", "Consumer · B2B SaaS · Mobile"],
  tr: ["Fayda sağlayan yazılım.", "Her adımında özen.", "Tüketici ürünleri · B2B SaaS · Mobil"],
};

for (const [locale, [first, second, descriptor]] of Object.entries(copy)) {
  const image = new ImageResponse(h("div", { style: {
    width: "100%", height: "100%", display: "flex", position: "relative",
    background: "#101313", color: "#f1f3ee", fontFamily: "sans-serif",
  } },
  h("img", { src: source("png", hero), width: 710, height: 710,
    style: { position: "absolute", right: -45, top: 48 } }),
  h("div", { style: { position: "absolute", right: 565, top: 0, bottom: 0, width: 100,
    background: "linear-gradient(to right, #101313, transparent)" } }),
  h("img", { src: source("svg+xml", wordmark), width: 290, height: 38,
    style: { position: "absolute", top: 68, left: 64 } }),
  h("div", { style: { position: "absolute", top: 308, left: 64, display: "flex",
    flexDirection: "column", fontSize: locale === "tr" ? 43 : 54,
    letterSpacing: "-0.045em", lineHeight: 1.15 } },
    h("div", null, first),
    h("div", { style: { color: "#b6f2ca", marginTop: 9 } }, second)),
  h("div", { style: { position: "absolute", left: 64, bottom: 72,
    fontSize: 21, color: "#b0b9b3" } }, descriptor)
  ), { width: 1200, height: 800 });
  await writeFile(file(`public/brand/social-${locale}.png`), Buffer.from(await image.arrayBuffer()));
}

const icon = await readFile(file("public/brand/icon.svg"));
for (const [name, size] of [["apple-icon", 180], ["icon-192", 192], ["icon-512", 512]]) {
  await sharp(icon).resize(size, size).png().toFile(fileURLToPath(file(`public/brand/${name}.png`)));
}
// ICO container containing a 32px PNG, supported by modern browsers.
const png = await sharp(icon).resize(32, 32).png().toBuffer();
const header = Buffer.alloc(22);
header.writeUInt16LE(1, 2); header.writeUInt16LE(1, 4);
header[6] = 32; header[7] = 32;
header.writeUInt16LE(1, 10); header.writeUInt16LE(32, 12);
header.writeUInt32LE(png.length, 14); header.writeUInt32LE(22, 18);
await writeFile(file("public/favicon.ico"), Buffer.concat([header, png]));
