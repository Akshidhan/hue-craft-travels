import { readdir, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT_DIR = path.resolve(process.cwd(), "public/images");

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await walk(full)));
    } else if (/\.(jpe?g|png)$/i.test(entry.name)) {
      files.push(full);
    }
  }
  return files;
}

async function compressFile(filePath) {
  const before = (await stat(filePath)).size;
  const ext = path.extname(filePath).toLowerCase();
  const rel = path.relative(process.cwd(), filePath);
  const isPopoutSubject = rel.includes("popout/subj-");
  const maxWidth = isPopoutSubject ? 1200 : 1920;

  const pipeline = sharp(filePath, { failOn: "none" })
    .rotate()
    .resize({ width: maxWidth, withoutEnlargement: true });

  const buffer =
    ext === ".png"
      ? await pipeline
          .png({ compressionLevel: 9, adaptiveFiltering: true, effort: 9 })
          .toBuffer()
      : await pipeline
          .jpeg({ quality: 82, progressive: true, mozjpeg: true })
          .toBuffer();

  if (buffer.length < before) {
    await writeFile(filePath, buffer);
    const savedPct = (((before - buffer.length) / before) * 100).toFixed(1);
    console.log(
      `[compressed] ${rel}: ${(before / 1024).toFixed(0)} KB -> ${(buffer.length / 1024).toFixed(0)} KB (-${savedPct}%)`
    );
    return { before, after: buffer.length };
  }

  console.log(`[kept] ${rel}: ${(before / 1024).toFixed(0)} KB (already optimal)`);
  return { before, after: before };
}

async function main() {
  const files = await walk(ROOT_DIR);
  let totalBefore = 0;
  let totalAfter = 0;

  for (const file of files) {
    const { before, after } = await compressFile(file);
    totalBefore += before;
    totalAfter += after;
  }

  const totalSavedPct =
    totalBefore > 0
      ? (((totalBefore - totalAfter) / totalBefore) * 100).toFixed(1)
      : "0.0";

  console.log(
    `\nDone (${files.length} images): ${(totalBefore / 1024 / 1024).toFixed(2)} MB -> ${(totalAfter / 1024 / 1024).toFixed(2)} MB (-${totalSavedPct}%)`
  );
}

main().catch((err) => {
  console.error("Image compression failed:", err);
  process.exit(1);
});
