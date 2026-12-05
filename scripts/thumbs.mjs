// Makes small webp copies of the photos the homepage shows inline.
// Usage: node scripts/thumbs.mjs   (writes public/thumbs/<name>.webp)
// Add a source file here when you add a photo to src/data/site.ts.
import sharp from 'sharp';
import { mkdir } from 'fs/promises';
import { basename, extname } from 'path';

const SOURCES = [
  'apartment-view.jpg', 'dec.png', 'final1.png', 'final2.png', 'final3.png',
  'pots.webp', 'bowls.webp', 'studio.webp', 'nov-lino.webp', 'nov-view.webp',
  'lino1.png', 'lino2.png', 'folly2.png',
  'compressed/DSCF6929.webp', 'compressed/_DSC0355.webp', 'compressed/_DSC0902.webp',
];

await mkdir('public/thumbs', { recursive: true });
for (const src of SOURCES) {
  const out = `public/thumbs/${basename(src, extname(src))}.webp`;
  await sharp(`public/${src}`).rotate().resize(800, 800, { fit: 'inside', withoutEnlargement: true }).webp({ quality: 78 }).toFile(out);
  console.log(out);
}
