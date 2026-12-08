// Optional artwork build dependency: sharp. Run from the repository root.
const fs = require('node:fs/promises');
const path = require('node:path');
const sharp = require('sharp');

async function packPreviews() {
  const directory = 'dist/thumbnails';
  const previews = {};
  for (const name of (await fs.readdir(directory)).filter(n => n.endsWith('.svg')).sort()) {
    const bytes = await sharp(path.join(directory, name), { density: 192 })
      .resize(320, 320).webp({ quality: 88 }).toBuffer();
    previews[path.basename(name, '.svg')] = 'data:image/webp;base64,' + bytes.toString('base64');
  }
  await fs.writeFile('dist/catalog-previews.js',
    '/* Gallery previews from dist/thumbnails. Rebuild with scripts/pack-previews.cjs. */\nconst catalogPreviews=' +
    JSON.stringify(previews, null, 1) + ';\n');
}
packPreviews().catch(error => { console.error(error); process.exitCode = 1; });
