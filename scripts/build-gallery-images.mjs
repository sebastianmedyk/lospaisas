// Builds gallery WebP files (full / 800 / 480) from source JPEGs in /workspace/lospaisas/galeria/zrodla/.
// Pixelates license plates listed in scripts/gallery-plates.json (source pixel coordinates).
// No metadata is copied (sharp default).
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const SRC = "/workspace/lospaisas/galeria/zrodla";
const OUT = path.join(here, "..", "public", "photos");
const plates = JSON.parse(fs.readFileSync(path.join(here, "gallery-plates.json"), "utf8"));
const BLOCK = 18;

const PHOTOS = [
  ["used-tires-west-palm-beach-storefront-01.jpg", "tire-shop-storefront-military-trail-west-palm-beach-los-paisas-01"],
  ["los-paisas-tires-shop-storefront-pylon-west-palm-beach.jpg", "tires-new-and-used-sign-pylon-west-palm-beach-los-paisas-02"],
  ["tire-shop-parking-lot-west-palm-beach-02.jpg", "tire-shop-parking-lot-s-military-trail-west-palm-beach-los-paisas-03"],
  ["los-paisas-service-truck-west-palm-beach.jpg", "tire-service-truck-west-palm-beach-los-paisas-04"],
  ["los-paisas-box-truck-decal-west-palm-beach.jpg", "los-paisas-truck-door-decal-west-palm-beach-05"],
  ["tire-shop-team-new-tires-rack-west-palm-beach.jpg", "team-member-new-tires-rack-west-palm-beach-los-paisas-06"],
  ["new-tires-showroom-wheel-balancer-west-palm-beach.jpg", "new-tires-racks-wheel-balancer-west-palm-beach-los-paisas-07"],
  ["new-passenger-tires-rack-west-palm-beach-01.jpg", "new-passenger-tires-rack-west-palm-beach-los-paisas-08"],
  ["touring-tires-display-west-palm-beach-los-paisas.jpg", "new-tires-rack-sizes-display-west-palm-beach-los-paisas-09"],
  ["all-terrain-suv-truck-tires-west-palm-beach.jpg", "new-all-terrain-tires-rack-west-palm-beach-los-paisas-10"],
  ["new-tires-rack-tire-changer-west-palm-beach.jpg", "new-tires-rack-and-tire-changer-west-palm-beach-los-paisas-11"],
  ["tire-mounting-machine-closeup-west-palm-beach.jpg", "tire-mounting-machine-closeup-west-palm-beach-los-paisas-12"],
  ["tire-installation-service-bay-west-palm-beach.jpg", "tire-installation-service-bay-west-palm-beach-los-paisas-13"],
  ["lug-nut-removal-tire-change-west-palm-beach.jpg", "lug-nut-removal-tire-change-west-palm-beach-los-paisas-14"],
  ["tire-patch-repair-west-palm-beach-los-paisas.jpg", "tire-patch-repair-inside-tire-west-palm-beach-los-paisas-15"],
  ["tire-leak-test-tank-west-palm-beach-los-paisas.jpg", "tire-leak-test-tank-west-palm-beach-los-paisas-16"],
  ["wheel-alignment-rack-west-palm-beach-los-paisas.jpg", "wheel-alignment-rack-bay-west-palm-beach-los-paisas-17"],
  ["used-tires-in-stock-west-palm-beach-los-paisas-01.jpg", "used-tires-stacked-inside-shop-west-palm-beach-los-paisas-18"],
  ["used-tires-sizes-marked-west-palm-beach-02.jpg", "used-tires-sizes-marked-west-palm-beach-los-paisas-19"],
  ["used-tires-warehouse-west-palm-beach-los-paisas.jpg", "used-tires-storage-room-west-palm-beach-los-paisas-20"],
  ["used-all-terrain-tires-yard-west-palm-beach-07.jpg", "used-all-terrain-tires-yard-west-palm-beach-los-paisas-21"],
];

const rows = [];
for (const [file, base] of PHOTOS) {
  // Apply orientation first, keep pixels as a buffer so plate coords (oriented source) match.
  const { data, info } = await sharp(path.join(SRC, file)).rotate().toBuffer({ resolveWithObject: true });
  let img = sharp(data);
  const boxes = plates[file] ?? [];
  if (boxes.length) {
    const comps = [];
    for (const [x0, y0, x1, y1] of boxes) {
      const left = Math.max(0, x0), top = Math.max(0, y0);
      const w = Math.min(info.width, x1) - left, h = Math.min(info.height, y1) - top;
      const small = await sharp(data).extract({ left, top, width: w, height: h })
        .resize(Math.max(1, Math.round(w / BLOCK)), Math.max(1, Math.round(h / BLOCK)), { kernel: "nearest" })
        .toBuffer();
      const block = await sharp(small).resize(w, h, { kernel: "nearest" }).toBuffer();
      comps.push({ input: block, left, top });
    }
    img = sharp(await img.composite(comps).toBuffer());
  }
  const pre = await img.toBuffer();
  const full = await sharp(pre).resize({ width: 1600, height: 1600, fit: "inside", withoutEnlargement: true })
    .webp({ quality: 78, effort: 5 }).toFile(path.join(OUT, `${base}.webp`));
  for (const w of [800, 480]) {
    await sharp(pre).resize({ width: w, withoutEnlargement: true }).webp({ quality: 78, effort: 5 })
      .toFile(path.join(OUT, `${base}-${w}.webp`));
  }
  rows.push({ base, size: `${full.width}x${full.height}`, kb: Math.round(full.size / 1024) });
}
console.table(rows);
