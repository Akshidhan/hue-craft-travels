"use client";

import { useState } from "react";
import { Loader2, Sparkles, Upload } from "lucide-react";
import { PopOutDestinationCard } from "@/components/common/PopOutDestinationCard";

export interface ProcessedPopOutResult {
  bgUrl: string;
  subjectUrl: string;
  subjectCoverage?: number;
  width?: number;
  height?: number;
}

interface SubjectPopUploaderProps {
  folder: "featured-destinations" | "visa-countries";
  bgImageUrl: string;
  subjectImageUrl: string;
  previewTitle: string;
  previewBadge: string;
  previewSubtitle: string;
  previewTopRightTag?: string;
  previewSize?: "large" | "medium" | "compact";
  onChange: (next: { bgImageUrl: string; subjectImageUrl: string }) => void;
}

export function SubjectPopUploader({
  folder,
  bgImageUrl,
  subjectImageUrl,
  previewTitle,
  previewBadge,
  previewSubtitle,
  previewTopRightTag,
  previewSize = "medium",
  onChange,
}: SubjectPopUploaderProps) {
  const [processing, setProcessing] = useState(false);
  const [softBlurBg, setSoftBlurBg] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [meta, setMeta] = useState<{
    subjectCoverage?: number;
    width?: number;
    height?: number;
  } | null>(null);

  async function handleAutoExtract(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setProcessing(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("folder", folder);
      formData.append("softBlurBg", softBlurBg ? "true" : "false");

      const res = await fetch("/api/admin/process-subject", {
        method: "POST",
        body: formData,
      });
      const json = await res.json();
      if (!res.ok) {
        throw new Error(json?.error || "Subject extraction failed.");
      }
      const result = json as ProcessedPopOutResult;
      onChange({
        bgImageUrl: result.bgUrl,
        subjectImageUrl: result.subjectUrl,
      });
      setMeta({
        subjectCoverage: result.subjectCoverage,
        width: result.width,
        height: result.height,
      });
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not process image."
      );
    } finally {
      setProcessing(false);
      e.target.value = "";
    }
  }

  async function handleManualUpload(
    e: React.ChangeEvent<HTMLInputElement>,
    target: "bg" | "subject"
  ) {
    const file = e.target.files?.[0];
    if (!file) return;
    setProcessing(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("folder", folder);

      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });
      const json = await res.json();
      if (!res.ok || !json?.url) {
        throw new Error(json?.error || "Upload failed.");
      }
      if (target === "bg") {
        onChange({ bgImageUrl: json.url, subjectImageUrl });
      } else {
        onChange({ bgImageUrl, subjectImageUrl: json.url });
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not upload image.");
    } finally {
      setProcessing(false);
      e.target.value = "";
    }
  }

  return (
    <div className="grid gap-6 rounded-2xl border border-[#E3D9C8] bg-[#FAF7F2] p-5 lg:grid-cols-12">
      {/* Controls */}
      <div className="space-y-4 lg:col-span-7">
        <div>
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#73531C]">
            <Sparkles className="h-3.5 w-3.5 text-[#C6973F]" aria-hidden="true" />
            Automated Subject Identification &amp; Cutout Pipeline
          </p>
          <p className="mt-1 text-xs leading-relaxed text-[#4E5D57]">
            Upload any destination photograph. Our backend processor identifies
            the primary landmark or wildlife subject, isolates it into a
            transparent PNG, trims bounds for vertical overflow, and uploads
            both layers to Supabase Storage.
          </p>
        </div>

        <label className="flex items-center gap-2 text-xs text-[#17211E]">
          <input
            type="checkbox"
            checked={softBlurBg}
            onChange={(e) => setSoftBlurBg(e.target.checked)}
            className="h-4 w-4 rounded border-[#8D8679] accent-[#0B3B2E]"
          />
          Apply gentle depth-of-field softening to background plate (enhances 3D
          pop-out separation)
        </label>

        <div className="flex flex-wrap items-center gap-2.5">
          <label className="press-feedback inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full bg-[#0B3B2E] px-5 py-2.5 text-xs font-semibold text-[#FAF7F2] hover:bg-[#125442]">
            {processing ? (
              <Loader2 className="h-4 w-4 animate-spin text-[#E0B764]" />
            ) : (
              <Sparkles className="h-4 w-4 text-[#E0B764]" />
            )}
            {processing
              ? "Identifying subject & extracting cutout..."
              : "Upload Photo & Auto-Extract Subject"}
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp,image/avif"
              disabled={processing}
              onChange={handleAutoExtract}
              className="hidden"
            />
          </label>

          <label className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-full border border-[#E3D9C8] bg-white px-3.5 py-2 text-[11px] font-semibold text-[#4E5D57] hover:border-[#0B3B2E] hover:text-[#0B3B2E]">
            <Upload className="h-3.5 w-3.5" />
            Override BG
            <input
              type="file"
              accept="image/*"
              disabled={processing}
              onChange={(e) => handleManualUpload(e, "bg")}
              className="hidden"
            />
          </label>

          <label className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-full border border-[#E3D9C8] bg-white px-3.5 py-2 text-[11px] font-semibold text-[#4E5D57] hover:border-[#0B3B2E] hover:text-[#0B3B2E]">
            <Upload className="h-3.5 w-3.5" />
            Override Subject PNG
            <input
              type="file"
              accept="image/png,image/webp"
              disabled={processing}
              onChange={(e) => handleManualUpload(e, "subject")}
              className="hidden"
            />
          </label>
        </div>

        {error && (
          <div
            role="alert"
            className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-800"
          >
            {error}
          </div>
        )}

        {meta && (
          <p className="tabular-nums text-[11px] font-medium text-emerald-800">
            Extracted subject ready
            {meta.width && meta.height ? ` (${meta.width}×${meta.height}px)` : ""}
            {typeof meta.subjectCoverage === "number"
              ? ` · Subject area ${(meta.subjectCoverage * 100).toFixed(0)}%`
              : ""}
          </p>
        )}

        {/* Layer thumbnails */}
        <div className="grid grid-cols-2 gap-3 pt-1">
          <div className="rounded-xl border border-[#E3D9C8] bg-white p-2.5">
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#4E5D57]">
              1. Background Plate
            </p>
            <div className="mt-1.5 relative h-24 w-full overflow-hidden rounded-lg bg-[#082B21]">
              {bgImageUrl ? (
                <img
                  src={bgImageUrl}
                  alt="Background layer preview"
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-[11px] text-[#FAF7F2]/60">
                  No background yet
                </div>
              )}
            </div>
          </div>

          <div className="rounded-xl border border-[#E3D9C8] bg-white p-2.5">
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#4E5D57]">
              2. Isolated Subject Cutout
            </p>
            <div
              className="mt-1.5 flex h-24 w-full items-end justify-center overflow-hidden rounded-lg"
              style={{
                backgroundImage:
                  "linear-gradient(45deg, #eee 25%, transparent 25%), linear-gradient(-45deg, #eee 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #eee 75%), linear-gradient(-45deg, transparent 75%, #eee 75%)",
                backgroundSize: "14px 14px",
                backgroundPosition: "0 0, 0 7px, 7px -7px, -7px 0",
              }}
            >
              {subjectImageUrl ? (
                <img
                  src={subjectImageUrl}
                  alt="Extracted subject preview"
                  className="max-h-full max-w-full object-contain"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-[11px] text-[#4E5D57]">
                  Auto-extracted on upload
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Live Homepage Pop-Out Card Preview */}
      <div className="flex flex-col justify-between lg:col-span-5">
        <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-[#0B3B2E]">
          Live Homepage Pop-Out Preview
        </p>
        <div className="mx-auto w-full max-w-[300px]">
          <PopOutDestinationCard
            preview
            title={previewTitle || "Destination Name"}
            badge={previewBadge || "Region"}
            subtitle={previewSubtitle || "Destination highlight appears here"}
            topRightTag={previewTopRightTag}
            actionLabel="Explore destination"
            bgImageUrl={bgImageUrl || "/images/hero-sigiriya-bg.jpg"}
            subjectImageUrl={subjectImageUrl}
            size={previewSize}
          />
        </div>
      </div>
    </div>
  );
}
