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
  h("img", { src: source("svg+xml", wordmark), width: 290, height: 42,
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

const symbol = await readFile(file("public/brand/symbol.svg"), "utf8");
const icon = Buffer.from(symbol.replace("<title>", '<rect width="64" height="64" rx="10" fill="#101313"/><title>'));
await writeFile(file("public/brand/core-icon.svg"), icon);
for (const [name, size] of [["favicon-16", 16], ["favicon-32", 32], ["apple-touch-icon", 180], ["core-192", 192], ["core-512", 512]]) {
  await sharp(icon).resize(size, size).png().toFile(fileURLToPath(file(`public/brand/${name}.png`)));
}
// A multi-resolution ICO also replaces the conventional, unversioned browser fallback.
const sizes = [16, 32, 48];
const images = await Promise.all(sizes.map(size => sharp(icon).resize(size, size).png().toBuffer()));
const header = Buffer.alloc(6 + sizes.length * 16);
header.writeUInt16LE(1, 2); header.writeUInt16LE(sizes.length, 4);
let offset = header.length;
sizes.forEach((size, index) => {
  const entry = 6 + index * 16;
  header[entry] = size; header[entry + 1] = size;
  header.writeUInt16LE(1, entry + 4); header.writeUInt16LE(32, entry + 6);
  header.writeUInt32LE(images[index].length, entry + 8); header.writeUInt32LE(offset, entry + 12);
  offset += images[index].length;
});
await writeFile(file("public/favicon.ico"), Buffer.concat([header, ...images]));
