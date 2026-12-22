import { NextResponse, type NextRequest } from "next/server";
import { requireStaff } from "@/lib/supabase/require-staff";
import { processDestinationPopOutImage } from "@/lib/media/extract-subject";

export const runtime = "nodejs";
export const maxDuration = 60;

const ALLOWED_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
]);

const MAX_BYTES = 10 * 1024 * 1024; // 10 MB (matches media bucket limit)

export async function POST(request: NextRequest) {
  const auth = await requireStaff();
  if (!auth.ok) return auth.response;

  try {
    const formData = await request.formData();
    const file = formData.get("file") as File | null;
    const rawFolder = String(formData.get("folder") || "featured-destinations");
    const folder = rawFolder.replace(/[^a-z0-9-_]/gi, "") || "featured-destinations";
    const softBlurBg = String(formData.get("softBlurBg") ?? "true") !== "false";

    if (!file) {
      return NextResponse.json({ error: "No image file provided." }, { status: 400 });
    }

    if (file.type && !ALLOWED_TYPES.has(file.type)) {
      return NextResponse.json(
        { error: "Unsupported image format. Please upload JPG, PNG, WebP, or AVIF." },
        { status: 400 }
      );
    }

    if (file.size > MAX_BYTES) {
      return NextResponse.json(
        { error: "Image exceeds the 10 MB upload limit." },
        { status: 400 }
      );
    }

    const inputBuffer = Buffer.from(await file.arrayBuffer());
    const processed = await processDestinationPopOutImage(inputBuffer, {
      softBlurBg,
      model: "medium",
    });

    const baseName = file.name
      .replace(/\.[^.]+$/, "")
      .toLowerCase()
      .replace(/[^a-z0-9-_]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 48) || "destination";

    const stamp = Date.now();
    const bgPath = `${folder}/${stamp}-${baseName}-bg.webp`;
    const subjectPath = `${folder}/${stamp}-${baseName}-subject.png`;

    const [bgUpload, subjectUpload] = await Promise.all([
      auth.supabase.storage.from("media").upload(bgPath, processed.bgBuffer, {
        contentType: processed.bgMimeType,
        upsert: true,
      }),
      auth.supabase.storage
        .from("media")
        .upload(subjectPath, processed.subjectBuffer, {
          contentType: processed.subjectMimeType,
          upsert: true,
        }),
    ]);

    if (bgUpload.error) {
      return NextResponse.json(
        { error: `Background upload failed: ${bgUpload.error.message}` },
        { status: 400 }
      );
    }
    if (subjectUpload.error) {
      return NextResponse.json(
        { error: `Subject cutout upload failed: ${subjectUpload.error.message}` },
        { status: 400 }
      );
    }

    const { data: bgPublic } = auth.supabase.storage
      .from("media")
      .getPublicUrl(bgPath);
    const { data: subjectPublic } = auth.supabase.storage
      .from("media")
      .getPublicUrl(subjectPath);

    return NextResponse.json({
      bgPath,
      subjectPath,
      bgUrl: bgPublic.publicUrl,
      subjectUrl: subjectPublic.publicUrl,
      width: processed.width,
      height: processed.height,
      subjectCoverage: processed.subjectCoverage,
    });
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Failed to identify and extract subject from image.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
