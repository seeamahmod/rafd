// Turns full-size originals into WebP sets for srcset, and records their sizes for the <Img> component.
// Usage: npm run optimize:images -- <folder with the original PNG or JPG files>
import sharp from "sharp";
import { readdir, readFile, writeFile } from "node:fs/promises";
import { basename, extname, join } from "node:path";
import { fileURLToPath } from "node:url";

const source = process.argv[2];
if (!source) throw new Error("Pass the folder that holds the original images");
const outDir = fileURLToPath(new URL("../src/assets/img/", import.meta.url));
const manifest = fileURLToPath(new URL("../src/data/image-manifest.json", import.meta.url));

const steps = [480, 960, 1600];
// Images from earlier runs stay listed, so new originals can be added on their own.
const sizes = JSON.parse(await readFile(manifest, "utf8"));
for (const file of (await readdir(source)).filter((f) => /\.(png|jpe?g)$/i.test(f)).sort()) {
  const name = basename(file, extname(file));
  const input = join(source, file);
  const meta = await sharp(input).metadata();
  // The hero fills half of a 2560px screen, so it is resampled once here instead of by the browser.
  const largest = name.startsWith("hero") ? 1600 : Math.min(1600, meta.width);
  const widths = [...new Set([...steps.filter((w) => w < largest), largest])];
  for (const width of widths) {
    await sharp(input).resize({ width, kernel: "lanczos3" }).webp({ quality: width > 960 ? 76 : 80 }).toFile(join(outDir, `${name}-${width}.webp`));
  }
  const height = Math.round((largest * meta.height) / meta.width);
  sizes[name] = { width: largest, height, widths };
  console.log("optimized", name, widths.join(", "));
}
await writeFile(manifest, JSON.stringify(Object.fromEntries(Object.entries(sizes).sort(([a], [b]) => a.localeCompare(b))), null, 2) + "\n");
