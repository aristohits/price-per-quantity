import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const RAW_DIR = path.resolve('assets/affiliate/raw');
const OUT_DIR = path.resolve('assets/affiliate');
const SUPPORTED_EXTS = new Set(['.jpg', '.jpeg', '.png', '.webp']);
const TARGET_SIZE = 240;
const WEBP_QUALITY = 80;

async function convertImages() {
  await fs.mkdir(RAW_DIR, { recursive: true });
  await fs.mkdir(OUT_DIR, { recursive: true });

  const entries = await fs.readdir(RAW_DIR, { withFileTypes: true });
  const imageFiles = entries.filter(
    (entry) => entry.isFile() && SUPPORTED_EXTS.has(path.extname(entry.name).toLowerCase())
  );

  if (imageFiles.length === 0) {
    console.log(`No images found in ${RAW_DIR}`);
    console.log('Place .jpg, .jpeg, .png, or .webp files in assets/affiliate/raw/ and run again.');
    return;
  }

  for (const file of imageFiles) {
    const inputPath = path.join(RAW_DIR, file.name);
    const baseName = path.basename(file.name, path.extname(file.name));
    const outputPath = path.join(OUT_DIR, `${baseName}.webp`);

    const info = await sharp(inputPath)
      .rotate()
      .resize(TARGET_SIZE, TARGET_SIZE, {
        fit: 'contain',
        background: { r: 255, g: 255, b: 255, alpha: 1 }
      })
      .webp({ quality: WEBP_QUALITY })
      .toFile(outputPath);

    const kb = (info.size / 1024).toFixed(1);
    console.log(`Converted: ${file.name} -> assets/affiliate/${baseName}.webp (${kb} KB)`);
  }
}

convertImages().catch((err) => {
  console.error('Failed to convert images:', err);
  process.exitCode = 1;
});
