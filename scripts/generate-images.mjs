// Genereert de bronbeelden met Gemini (Nano Banana) naar assets/source/.
// Gebruik:  node scripts/generate-images.mjs [naam ...] [--force]
// Vereist:  GEMINI_API_KEY in de omgeving. Daarna: npm run images:optimize
import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { images, STYLE } from "./image-prompts.mjs";

const MODELS = ["gemini-nano-banana-3", "gemini-3-pro-image"];
const OUT_DIR = path.join(process.cwd(), "assets", "source");
const CONCURRENCY = 8;

const args = process.argv.slice(2);
const force = args.includes("--force");
const names = args.filter((a) => !a.startsWith("--"));

async function exists(name) {
  for (const ext of ["png", "jpg"]) {
    try {
      await fs.access(path.join(OUT_DIR, `${name}.${ext}`));
      return true;
    } catch {}
  }
  return false;
}

const DESIGN = path.join(process.cwd(), "references", "homepage.png");

async function generate(name, { prompt, aspectRatio, ref }) {
  const parts = [{ text: `${prompt} ${STYLE}` }];
  if (ref) {
    const [left, top, width, height] = ref;
    const crop = await sharp(DESIGN).extract({ left, top, width, height }).png().toBuffer();
    parts.push({ inlineData: { mimeType: "image/png", data: crop.toString("base64") } });
  }
  for (const model of MODELS) {
    for (let attempt = 1; attempt <= 3; attempt++) {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json", "x-goog-api-key": process.env.GEMINI_API_KEY },
          body: JSON.stringify({
            contents: [{ parts }],
            generationConfig: { responseModalities: ["IMAGE"], imageConfig: { aspectRatio, imageSize: "2K" } },
          }),
        },
      );
      const data = await res.json().catch(() => ({}));
      const part = data.candidates?.[0]?.content?.parts?.find((p) => p.inlineData);
      if (res.ok && part) {
        const ext = part.inlineData.mimeType === "image/jpeg" ? "jpg" : "png";
        const file = path.join(OUT_DIR, `${name}.${ext}`);
        await fs.writeFile(file, Buffer.from(part.inlineData.data, "base64"));
        console.log(`[${name}] opgeslagen met ${model}`);
        return;
      }
      console.warn(`[${name}] ${model} poging ${attempt} mislukt: ${data.error?.message ?? res.status}`);
      if (res.status === 404 || res.status === 400) break;
      await new Promise((r) => setTimeout(r, 4000 * attempt));
    }
  }
  throw new Error(`[${name}] geen enkel model gaf een afbeelding terug`);
}

if (!process.env.GEMINI_API_KEY) throw new Error("GEMINI_API_KEY ontbreekt");
await fs.mkdir(OUT_DIR, { recursive: true });
const queue = [];
for (const n of names.length ? names : Object.keys(images)) {
  if (!images[n]) throw new Error(`Onbekend beeld: ${n}`);
  if (!force && (await exists(n))) continue;
  queue.push(n);
}
console.log(`${queue.length} beelden te genereren`);
const failed = [];
await Promise.all(
  Array.from({ length: CONCURRENCY }, async () => {
    while (queue.length) {
      const n = queue.shift();
      try {
        await generate(n, images[n]);
      } catch (e) {
        failed.push(n);
        console.error(e.message);
      }
    }
  }),
);
if (failed.length) {
  console.error(`Mislukt: ${failed.join(", ")}`);
  process.exitCode = 1;
}
