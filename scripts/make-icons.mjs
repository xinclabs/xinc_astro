// Generates every XINC ASTRO app logo asset from the canonical raster logo.
// Source: ../media/logo.png
import sharp from 'sharp';
import { copyFile, mkdir } from 'fs/promises';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const source = join(root, '..', 'media', 'logo.png');
const brandDir = join(root, 'assets', 'brand');
const imageDir = join(root, 'assets', 'images');

const BASE = { width: 1024, height: 1536 };
const CROP = {
  fullLockup: { left: 70, top: 330, width: 884, height: 760 },
  mark: { left: 176, top: 330, width: 672, height: 620 },
  mini: { left: 88, top: 865, width: 848, height: 210 },
};

const TRANSPARENT = { r: 0, g: 0, b: 0, alpha: 0 };

function scaleCrop(crop, meta) {
  const sx = (meta.width ?? BASE.width) / BASE.width;
  const sy = (meta.height ?? BASE.height) / BASE.height;
  const left = Math.max(0, Math.round(crop.left * sx));
  const top = Math.max(0, Math.round(crop.top * sy));
  const width = Math.min(Math.round(crop.width * sx), (meta.width ?? BASE.width) - left);
  const height = Math.min(Math.round(crop.height * sy), (meta.height ?? BASE.height) - top);
  return { left, top, width, height };
}

async function sourceImage() {
  return sharp(source);
}

async function writeCover(outDir, out, width, height, { crop, blur = 0, grayscale = false } = {}) {
  const meta = await (await sourceImage()).metadata();
  let pipeline = await sourceImage();
  if (crop) pipeline = pipeline.extract(scaleCrop(crop, meta));
  pipeline = pipeline.resize(width, height, { fit: 'cover', position: 'center' });
  if (blur) pipeline = pipeline.blur(blur);
  if (grayscale) pipeline = pipeline.grayscale();
  await pipeline.png({ compressionLevel: 9 }).toFile(join(outDir, out));
  console.log(`wrote ${out} ${width}x${height}`);
}

async function writeContain(
  outDir,
  out,
  width,
  height,
  { crop, background = TRANSPARENT } = {},
) {
  const meta = await (await sourceImage()).metadata();
  let pipeline = await sourceImage();
  if (crop) pipeline = pipeline.extract(scaleCrop(crop, meta));
  await pipeline
    .resize(width, height, {
      fit: 'contain',
      background,
      position: 'center',
    })
    .png({ compressionLevel: 9 })
    .toFile(join(outDir, out));
  console.log(`wrote ${out} ${width}x${height}`);
}

await mkdir(brandDir, { recursive: true });
await mkdir(imageDir, { recursive: true });
await copyFile(source, join(brandDir, 'logo-source.png'));
console.log('wrote logo-source.png from ../media/logo.png');

// In-app XINC ASTRO logo variants.
await writeContain(brandDir, 'logo-astro.png', 768, 620, { crop: CROP.fullLockup });
await writeContain(brandDir, 'logo-auth.png', 720, 580, { crop: CROP.fullLockup });
await writeContain(brandDir, 'logo-account.png', 512, 512, { crop: CROP.mark });
await writeContain(brandDir, 'logo-mini.png', 720, 180, { crop: CROP.mini });
await writeContain(brandDir, 'logo-header.png', 640, 160, { crop: CROP.mini });
await writeContain(brandDir, 'logo-ticket.png', 520, 130, { crop: CROP.mini });
await writeCover(brandDir, 'splash.png', 1242, 2208);
await writeCover(brandDir, 'splash-inapp.png', 1080, 1920);

// Native app icons and web favicon.
await writeCover(imageDir, 'icon.png', 1024, 1024, { crop: CROP.fullLockup });
await writeCover(imageDir, 'favicon.png', 256, 256, { crop: CROP.fullLockup });
await writeContain(imageDir, 'android-icon-foreground.png', 1024, 1024, {
  crop: CROP.mark,
  background: 'rgba(0,0,0,0)',
});
await writeCover(imageDir, 'android-icon-background.png', 1024, 1024, { blur: 18 });
await writeContain(imageDir, 'android-icon-monochrome.png', 1024, 1024, {
  crop: CROP.mark,
  background: 'rgba(0,0,0,0)',
});
const monochrome = await sharp(join(imageDir, 'android-icon-monochrome.png'))
  .grayscale()
  .png({ compressionLevel: 9 })
  .toBuffer();
await sharp(monochrome).toFile(join(imageDir, 'android-icon-monochrome.png'));
await writeCover(imageDir, 'splash-icon.png', 1024, 1024, { crop: CROP.fullLockup });

console.log('done');
