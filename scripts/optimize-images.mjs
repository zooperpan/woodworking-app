/**
 * IMAGE OPTIMIZATION SCRIPT
 *
 * Turns the full-size camera photos in originals/projects/ into web-friendly
 * WebP files in public/images/projects/.
 *
 * For each photo it creates two versions:
 *   - name.webp        2400px wide, for the main gallery image
 *   - name-thumb.webp   800px wide, for thumbnails and project cards
 *
 * Run it with:  npm run images
 *
 * Photos that already have up-to-date WebP versions are skipped,
 * so it's safe to run again after adding new photos.
 */

import { readdir, stat, mkdir } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const SOURCE_DIR = 'originals/projects';
const OUTPUT_DIR = 'public/images/projects';

// Each variant: file name suffix, max width in pixels, WebP quality (0-100)
const VARIANTS = [
  { suffix: '', width: 2400, quality: 82 },
  { suffix: '-thumb', width: 800, quality: 75 },
];

const IMAGE_EXTENSIONS = ['.jpg', '.jpeg', '.png'];

/**
 * Returns true if the output file exists and is newer than the source
 */
async function isUpToDate(sourcePath, outputPath) {
  try {
    const [source, output] = await Promise.all([stat(sourcePath), stat(outputPath)]);
    return output.mtimeMs >= source.mtimeMs;
  } catch {
    return false; // Output doesn't exist yet
  }
}

async function main() {
  await mkdir(OUTPUT_DIR, { recursive: true });

  const files = (await readdir(SOURCE_DIR)).filter(file =>
    IMAGE_EXTENSIONS.includes(path.extname(file).toLowerCase())
  );

  let created = 0;

  for (const file of files) {
    const sourcePath = path.join(SOURCE_DIR, file);
    const baseName = path.parse(file).name;

    for (const { suffix, width, quality } of VARIANTS) {
      const outputPath = path.join(OUTPUT_DIR, `${baseName}${suffix}.webp`);

      if (await isUpToDate(sourcePath, outputPath)) continue;

      // rotate() with no arguments applies the camera's EXIF orientation,
      // so portrait photos don't end up sideways
      const info = await sharp(sourcePath)
        .rotate()
        .resize({ width, withoutEnlargement: true })
        .webp({ quality })
        .toFile(outputPath);

      console.log(`${outputPath}  (${Math.round(info.size / 1024)} KB)`);
      created++;
    }
  }

  console.log(`\nDone: ${created} file(s) created, ${files.length} photo(s) checked.`);
}

main().catch(error => {
  console.error(error);
  process.exit(1);
});
