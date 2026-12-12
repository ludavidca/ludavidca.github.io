// Make sure no photo we ship carries metadata (EXIF, GPS location, XMP, IPTC).
//
//   npm run photos:check
//
// Checks the gallery sources, the banner and other public images. Exits 1 and
// lists the files if any still carry metadata; `npm run photos` strips it on import.

import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const dirs = ['src/assets/gallery', 'public'];
const walk = (d) => fs.readdirSync(d, { withFileTypes: true })
  .flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));

const files = dirs.filter((d) => fs.existsSync(d)).flatMap(walk).filter((f) => /\.(jpe?g|png|webp|avif|heic)$/i.test(f));
const bad = [];
for (const f of files) {
  const m = await sharp(f).metadata();
  if (m.exif || m.xmp || m.iptc) bad.push(f);
}

if (bad.length) {
  console.error(`${bad.length} image(s) still carry metadata:\n${bad.map((f) => `  ${f}`).join('\n')}`);
  process.exit(1);
}
console.log(`${files.length} images checked, none carry metadata.`);
