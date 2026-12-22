// Zet de bronbeelden uit assets/source om naar responsieve AVIF + WebP in public/images,
// met een inhoudshash in de bestandsnaam (zodat immutable caching veilig is), een kleine
// blur-placeholder en een JPEG voor social sharing. Schrijft src/content/images.generated.ts.
// Gebruik: node scripts/optimize-images.mjs
import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { seoNames } from "./image-seo-names.mjs";

const SRC = path.join(process.cwd(), "assets", "source");
const OUT = path.join(process.cwd(), "public", "images");
const MANIFEST = path.join(process.cwd(), "src", "content", "images.generated.ts");
const WIDTHS = [480, 800, 1200, 1600, 2400];

await fs.mkdir(OUT, { recursive: true });
const files = (await fs.readdir(SRC)).filter((f) => /\.(png|jpe?g|webp)$/i.test(f)).sort();
const manifest = {};
const keep = new Set();

async function processImage(file) {
  const name = path.parse(file).name;
  const base = seoNames[name] ?? name; // zoekgerichte bestandsnaam, zie scripts/image-seo-names.mjs
  if (!seoNames[name]) console.warn(`Let op: geen SEO-naam voor "${name}" in scripts/image-seo-names.mjs`);
  const input = await fs.readFile(path.join(SRC, file));
  const hash = crypto.createHash("sha1").update(input).digest("hex").slice(0, 8);
  const meta = await sharp(input).metadata();
  const widths = WIDTHS.filter((w) => w < meta.width).concat(meta.width > 2400 ? [] : [meta.width]);
  const usable = [...new Set(widths)].filter((w) => w <= 2400).sort((a, b) => a - b);

  for (const w of usable) {
    for (const [fmt, opts] of [
      ["avif", { quality: 52, effort: 4 }],
      ["webp", { quality: 74, effort: 5 }],
    ]) {
      const out = `${base}-${hash}-${w}.${fmt}`;
      keep.add(out);
      try {
        await fs.access(path.join(OUT, out));
        continue;
      } catch {}
      await sharp(input).resize({ width: w }).toFormat(fmt, opts).toFile(path.join(OUT, out));
    }
  }
  const og = `${base}-${hash}-og.jpg`;
  keep.add(og);
  try {
    await fs.access(path.join(OUT, og));
  } catch {
    await sharp(input)
      .resize({ width: 1200, height: 630, fit: "cover", position: "attention" })
      .jpeg({ quality: 80, mozjpeg: true })
      .toFile(path.join(OUT, og));
  }
  const blur = await sharp(input).resize({ width: 24 }).webp({ quality: 40 }).toBuffer();
  manifest[name] = {
    file: base,
    hash,
    width: meta.width,
    height: meta.height,
    widths: usable,
    blur: `data:image/webp;base64,${blur.toString("base64")}`,
  };
  console.log(`${name}: ${usable.join(", ")}`);
}

// Vier beelden tegelijk; sharp verdeelt zelf het werk over de cores.
const queue = [...files];
await Promise.all(
  Array.from({ length: 4 }, async () => {
    while (queue.length) await processImage(queue.shift());
  }),
);
const sorted = Object.fromEntries(Object.entries(manifest).sort(([a], [b]) => a.localeCompare(b)));

// Verouderde varianten opruimen (alleen gegenereerde bestanden met hash-patroon).
for (const f of await fs.readdir(OUT)) {
  if (/-[0-9a-f]{8}-(\d+|og)\.(avif|webp|jpg)$/.test(f) && !keep.has(f)) await fs.rm(path.join(OUT, f));
}

const body =
  "// Gegenereerd door scripts/optimize-images.mjs — niet met de hand bewerken.\n" +
  "export const imageManifest = " +
  JSON.stringify(sorted, null, 2) +
  " as const;\n\nexport type ImageName = keyof typeof imageManifest;\n";
await fs.writeFile(MANIFEST, body);
console.log(`Manifest: ${Object.keys(manifest).length} beelden`);
