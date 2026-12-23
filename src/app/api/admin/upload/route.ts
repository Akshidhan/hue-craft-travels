import { randomUUID } from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";
import sharp from "sharp";
import { MANAGER_ROLES, requireStaff } from "@/lib/supabase/require-staff";

export const runtime = "nodejs";

const ALLOWED_MIME_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
]);

const ALLOWED_FOLDERS = new Set([
  "uploads",
  "featured_destinations",
  "featured-destinations",
  "visa_countries",
  "visa-countries",
  "vehicles",
  "tour_packages",
  "testimonials",
  "faqs",
  "experiences",
]);

const MAX_BYTES = 10 * 1024 * 1024; // 10 MB

export async function POST(request: NextRequest) {
  const auth = await requireStaff(request, { allowedRoles: MANAGER_ROLES });
  if (!auth.ok) return auth.response;

  try {
    const formData = await request.formData();
    const file = formData.get("file") as File | null;
    const rawFolder = String(formData.get("folder") || "uploads").trim();
    const folder = ALLOWED_FOLDERS.has(rawFolder) ? rawFolder : "uploads";

    if (!file) {
      return NextResponse.json({ error: "No image file provided." }, { status: 400 });
    }

    if (file.size === 0 || file.size > MAX_BYTES) {
      return NextResponse.json(
        { error: "Image must be between 1 byte and 10 MB." },
        { status: 400 }
      );
    }

    if (file.type && !ALLOWED_MIME_TYPES.has(file.type)) {
      return NextResponse.json(
        { error: "Unsupported image format. Please upload JPG, PNG, WebP, or AVIF." },
        { status: 400 }
      );
    }

    const inputBuffer = Buffer.from(await file.arrayBuffer());

    // Decode & re-encode through sharp to verify actual image magic bytes, strip EXIF,
    // neutralize polyglot payloads, and prevent stored XSS/SVG uploads.
    let sanitizedBuffer: Buffer;
    let outputMime: "image/png" | "image/webp" = "image/webp";
    let ext: "png" | "webp" = "webp";

    try {
      const image = sharp(inputBuffer).rotate();
      const meta = await image.metadata();
      if (!meta.format || !["jpeg", "png", "webp", "avif"].includes(meta.format)) {
        return NextResponse.json(
          { error: "Invalid image file contents." },
          { status: 400 }
        );
      }

      if (meta.hasAlpha || meta.format === "png") {
        sanitizedBuffer = await image
          .resize({ width: 2000, height: 2000, fit: "inside", withoutEnlargement: true })
          .png({ compressionLevel: 9 })
          .toBuffer();
        outputMime = "image/png";
        ext = "png";
      } else {
        sanitizedBuffer = await image
          .resize({ width: 2000, height: 2000, fit: "inside", withoutEnlargement: true })
          .webp({ quality: 86 })
          .toBuffer();
      }
    } catch {
      return NextResponse.json(
        { error: "Uploaded file is not a valid image." },
        { status: 400 }
      );
    }

    const storagePath = `${folder}/${randomUUID()}.${ext}`;

    const { error } = await auth.supabase.storage
      .from("media")
      .upload(storagePath, sanitizedBuffer, {
        contentType: outputMime,
        upsert: false,
      });

    if (error) {
      console.error("[POST /api/admin/upload]", error.message);
      return NextResponse.json(
        { error: "Unable to upload image to storage." },
        { status: 400 }
      );
    }

    const { data: publicUrl } = auth.supabase.storage
      .from("media")
      .getPublicUrl(storagePath);

    return NextResponse.json({ path: storagePath, url: publicUrl.publicUrl });
  } catch {
    return NextResponse.json(
      { error: "Unexpected error uploading image." },
      { status: 500 }
    );
  }
}
