import { randomUUID } from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";
import { MANAGER_ROLES, requireStaff } from "@/lib/supabase/require-staff";
import { processDestinationPopOutImage } from "@/lib/media/extract-subject";

export const runtime = "nodejs";
export const maxDuration = 60;

const ALLOWED_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
]);

const ALLOWED_FOLDERS = new Set([
  "featured-destinations",
  "visa-countries",
  "uploads",
]);

const MAX_BYTES = 10 * 1024 * 1024; // 10 MB (matches media bucket limit)

export async function POST(request: NextRequest) {
  const auth = await requireStaff(request, { allowedRoles: MANAGER_ROLES });
  if (!auth.ok) return auth.response;

  try {
    const formData = await request.formData();
    const file = formData.get("file") as File | null;
    const rawFolder = String(formData.get("folder") || "featured-destinations").trim();
    const folder = ALLOWED_FOLDERS.has(rawFolder)
      ? rawFolder
      : "featured-destinations";
    const softBlurBg = String(formData.get("softBlurBg") ?? "true") !== "false";

    if (!file) {
      return NextResponse.json(
        { error: "No image file provided." },
        { status: 400 }
      );
    }

    if (file.type && !ALLOWED_TYPES.has(file.type)) {
      return NextResponse.json(
        {
          error:
            "Unsupported image format. Please upload JPG, PNG, WebP, or AVIF.",
        },
        { status: 400 }
      );
    }

    if (file.size === 0 || file.size > MAX_BYTES) {
      return NextResponse.json(
        { error: "Image must be between 1 byte and 10 MB." },
        { status: 400 }
      );
    }

    const inputBuffer = Buffer.from(await file.arrayBuffer());
    const processed = await processDestinationPopOutImage(inputBuffer, {
      softBlurBg,
      model: "medium",
    });

    const assetId = randomUUID();
    const bgPath = `${folder}/${assetId}-bg.webp`;
    const subjectPath = `${folder}/${assetId}-subject.png`;

    const [bgUpload, subjectUpload] = await Promise.all([
      auth.supabase.storage.from("media").upload(bgPath, processed.bgBuffer, {
        contentType: processed.bgMimeType,
        upsert: false,
      }),
      auth.supabase.storage
        .from("media")
        .upload(subjectPath, processed.subjectBuffer, {
          contentType: processed.subjectMimeType,
          upsert: false,
        }),
    ]);

    if (bgUpload.error || subjectUpload.error) {
      console.error("[POST /api/admin/process-subject] Storage upload failed.");
      return NextResponse.json(
        { error: "Unable to upload processed image layers." },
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
    const isUserFacingSubjectError =
      error instanceof Error &&
      error.message.includes("Could not detect a clear foreground subject");
    if (!isUserFacingSubjectError) {
      console.error("[POST /api/admin/process-subject] Processing failed.");
    }
    return NextResponse.json(
      {
        error: isUserFacingSubjectError
          ? error.message
          : "Unable to process destination image.",
      },
      { status: isUserFacingSubjectError ? 422 : 500 }
    );
  }
}
