import path from "node:path";
import { pathToFileURL } from "node:url";
import sharp from "sharp";

export interface ProcessedSubjectOutput {
  bgBuffer: Buffer;
  bgMimeType: "image/webp";
  subjectBuffer: Buffer;
  subjectMimeType: "image/png";
  width: number;
  height: number;
  subjectCoverage: number;
}

export interface ProcessSubjectOptions {
  /** Apply gentle depth-of-field blur to background plate so popped subject stands out cleanly. */
  softBlurBg?: boolean;
  /** Model quality tier for @imgly/background-removal-node ("small" | "medium"). */
  model?: "small" | "medium";
}

function getModelPublicPath(): string {
  const distDir = path.resolve(
    process.cwd(),
    "node_modules/@imgly/background-removal-node/dist"
  );
  const url = pathToFileURL(distDir).href;
  return url.endsWith("/") ? url : `${url}/`;
}

/**
 * Processes an uploaded destination photo into two layered assets for 3D pop-out cards:
 * 1. An optimized WebP background plate (`bgBuffer`)
 * 2. A salient-subject transparent PNG cutout (`subjectBuffer`), auto-trimmed and bottom-anchored
 *    so the subject overflows cleanly above the top edge of `<PopOutDestinationCard />`.
 */
export async function processDestinationPopOutImage(
  inputBuffer: Buffer,
  options: ProcessSubjectOptions = {}
): Promise<ProcessedSubjectOutput> {
  const { softBlurBg = true, model = "medium" } = options;

  // 1. Normalize EXIF rotation & prepare background plate
  const normalized = sharp(inputBuffer).rotate();
  const bgPipeline = normalized
    .clone()
    .resize({ width: 1400, height: 1400, fit: "inside", withoutEnlargement: true });

  const bgBuffer = await (softBlurBg ? bgPipeline.blur(8) : bgPipeline)
    .webp({ quality: 84 })
    .toBuffer();

  // 2. Prepare clean PNG input (<= 1024px) for ONNX salient-object segmentation
  const inferencePng = await normalized
    .clone()
    .resize({ width: 1024, height: 1024, fit: "inside", withoutEnlargement: true })
    .png()
    .toBuffer();

  // Dynamic import keeps native ONNX runtime isolated to server execution
  const { removeBackground } = await import("@imgly/background-removal-node");

  const inputBlob = new Blob([new Uint8Array(inferencePng)], {
    type: "image/png",
  });

  const cutoutBlob = await removeBackground(inputBlob, {
    model,
    publicPath: getModelPublicPath(),
    output: {
      format: "image/png",
      quality: 1,
    },
  });

  const rawCutoutBuffer = Buffer.from(await cutoutBlob.arrayBuffer());

  // 3. Measure detected subject coverage from alpha channel
  const { data: rgba, info } = await sharp(rawCutoutBuffer)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const totalPixels = info.width * info.height;
  let solidPixels = 0;
  for (let i = 3; i < rgba.length; i += 4) {
    if (rgba[i] > 28) {
      solidPixels += 1;
    }
  }
  const subjectCoverage = totalPixels > 0 ? solidPixels / totalPixels : 0;

  if (subjectCoverage < 0.015) {
    throw new Error(
      "Could not detect a clear foreground subject in this photo. Please try a photo with a distinct landmark, animal, or focal object."
    );
  }

  // 4. Trim empty outer transparent bounds & add balanced top/side breathing room
  let trimmedBuffer = rawCutoutBuffer;
  try {
    trimmedBuffer = await sharp(rawCutoutBuffer)
      .ensureAlpha()
      .trim({ threshold: 12 })
      .png()
      .toBuffer();
  } catch {
    // If image fills full frame without trimmable margin, continue with raw cutout
    trimmedBuffer = rawCutoutBuffer;
  }

  const trimmedMeta = await sharp(trimmedBuffer).metadata();
  const tw = trimmedMeta.width ?? info.width;
  const th = trimmedMeta.height ?? info.height;

  const padX = Math.max(8, Math.round(tw * 0.06));
  const padTop = Math.max(8, Math.round(th * 0.04));

  const finalSubjectSharp = sharp(trimmedBuffer)
    .extend({
      top: padTop,
      bottom: 0,
      left: padX,
      right: padX,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    })
    .resize({ width: 960, height: 960, fit: "inside", withoutEnlargement: true })
    .png({ compressionLevel: 9 });

  const { data: subjectBuffer, info: finalInfo } = await finalSubjectSharp.toBuffer({
    resolveWithObject: true,
  });

  return {
    bgBuffer,
    bgMimeType: "image/webp",
    subjectBuffer,
    subjectMimeType: "image/png",
    width: finalInfo.width,
    height: finalInfo.height,
    subjectCoverage: Number(subjectCoverage.toFixed(3)),
  };
}
