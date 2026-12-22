import Link from "next/link";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  actionHref?: string;
  actionLabel?: string;
  align?: "left" | "center";
  theme?: "light" | "dark";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  actionHref,
  actionLabel,
  align = "left",
  theme = "light",
  className,
}: SectionHeadingProps) {
  const isDark = theme === "dark";

  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        align === "center"
          ? "items-center text-center"
          : "md:flex-row md:items-end md:justify-between",
        className
      )}
    >
      <div className="max-w-2xl">
        {eyebrow && (
          <p
            className={cn(
              "text-sm font-medium",
              isDark ? "text-[#E0B764]" : "text-[#73531C]"
            )}
          >
            {eyebrow}
          </p>
        )}
        <h2
          className={cn(
            "mt-1.5 font-display text-3xl font-semibold tracking-tight sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]",
            isDark ? "text-[#FAF7F2]" : "text-[#0B3B2E]"
          )}
        >
          {title}
        </h2>
        {subtitle && (
          <p
            className={cn(
              "mt-3 text-sm leading-relaxed sm:text-base",
              isDark ? "text-[#FAF7F2]/80" : "text-[#4E5D57]"
            )}
          >
            {subtitle}
          </p>
        )}
      </div>

      {actionHref && actionLabel && (
        <Link
          href={actionHref}
          className={cn(
            "inline-flex min-h-11 shrink-0 items-center justify-center rounded-full border px-5 py-2.5 text-sm font-semibold transition-colors",
            isDark
              ? "border-[#E0B764]/60 text-[#FAF7F2] hover:bg-[#C6973F] hover:text-[#0B3B2E]"
              : "border-[#0B3B2E]/25 bg-white text-[#0B3B2E] hover:border-[#0B3B2E] hover:bg-[#0B3B2E] hover:text-white"
          )}
        >
          {actionLabel}
        </Link>
      )}
    </div>
  );
}
