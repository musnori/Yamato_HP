import { readdir, stat, rename, unlink } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

/**
 * ビルド後の dist 内画像を最適化する（リポジトリ内の原本は変更しない）。
 * - JPEG: 最大幅1920px・品質80で再圧縮（300KB超のみ）
 * - PNG: 最大幅1920pxで再圧縮（300KB超のみ、company-logo.pngは600px）
 * - og-image.png（1200×630）をロゴから生成
 * サイズが増える場合は元のファイルを維持する。
 */

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const distDir = path.join(rootDir, "dist");
const THRESHOLD = 300_000;

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await walk(full)));
    else files.push(full);
  }
  return files;
}

async function optimize(file) {
  const before = (await stat(file)).size;
  if (before <= THRESHOLD) return null;
  const ext = path.extname(file).toLowerCase();
  const tmp = `${file}.opt-tmp`;
  try {
    let pipeline = sharp(file);
    const meta = await pipeline.metadata();
    const maxWidth = path.basename(file) === "company-logo.png" ? 600 : 1920;
    if (meta.width && meta.width > maxWidth) {
      pipeline = pipeline.resize({ width: maxWidth });
    }
    if (ext === ".jpg" || ext === ".jpeg") {
      await pipeline.jpeg({ quality: 80, progressive: true }).toFile(tmp);
    } else if (ext === ".png") {
      await pipeline.png({ compressionLevel: 9 }).toFile(tmp);
    } else {
      return null;
    }
    const after = (await stat(tmp)).size;
    if (after < before) {
      await rename(tmp, file);
      return { file: path.relative(distDir, file), before, after };
    }
    await unlink(tmp);
    return null;
  } catch (error) {
    console.warn(`[optimize-images] skip ${file}: ${error.message}`);
    await unlink(tmp).catch(() => {});
    return null;
  }
}

async function buildOgImage() {
  const logoPath = path.join(distDir, "company-logo.png");
  const outPath = path.join(distDir, "og-image.png");
  const logo = await sharp(logoPath)
    .resize({ width: 520, height: 520, fit: "inside" })
    .toBuffer();
  const { width, height } = await sharp(logo).metadata();
  await sharp({
    create: { width: 1200, height: 630, channels: 3, background: { r: 255, g: 255, b: 255 } },
  })
    .composite([{ input: logo, left: Math.round((1200 - width) / 2), top: Math.round((630 - height) / 2) }])
    .png()
    .toFile(outPath);
  console.log("[optimize-images] og-image.png generated");
}

async function main() {
  const files = await walk(distDir);
  const results = [];
  for (const file of files) {
    const ext = path.extname(file).toLowerCase();
    if (ext === ".jpg" || ext === ".jpeg" || ext === ".png") {
      const result = await optimize(file);
      if (result) results.push(result);
    }
  }
  const totalBefore = results.reduce((sum, r) => sum + r.before, 0);
  const totalAfter = results.reduce((sum, r) => sum + r.after, 0);
  for (const r of results) {
    console.log(`[optimize-images] ${r.file}: ${r.before} -> ${r.after}`);
  }
  console.log(
    `[optimize-images] ${results.length} files: ${totalBefore} -> ${totalAfter} bytes`
  );
  await buildOgImage();
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
