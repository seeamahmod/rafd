import manifest from "./image-manifest.json";

export type ImageName = keyof typeof manifest;

const files = import.meta.glob<string>("../assets/img/*.webp", { eager: true, query: "?url", import: "default" });

export function imageSet(name: ImageName) {
  const { width, height, widths } = manifest[name];
  const url = (w: number) => files[`../assets/img/${name}-${w}.webp`];
  return { width, height, src: url(widths[1] ?? width), srcSet: widths.map((w) => `${url(w)} ${w}w`).join(", ") };
}
