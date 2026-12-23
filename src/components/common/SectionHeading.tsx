import type { ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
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
        "flex flex-col gap-5",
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
              isDark ? "text-[#E3B85C]" : "text-[#0B3B2E]"
            )}
          >
            {eyebrow}
          </p>
        )}
        <h2
          className={cn(
            "mt-1.5 font-display text-[34px] font-normal leading-[1.08] tracking-[-0.015em] sm:text-[44px] lg:text-[52px]",
            isDark ? "text-[#F7F5E9]" : "text-[#0B3B2E]"
          )}
        >
          {title}
        </h2>
        {subtitle && (
          <p
            className={cn(
              "mt-3.5 text-[17px] leading-relaxed",
              isDark ? "text-[#F7F5E9]/85" : "text-[#14231C]/80"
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
            "shrink-0",
            isDark ? "btn-quiet-dark" : "btn-quiet"
          )}
        >
          {actionLabel}
        </Link>
      )}
    </div>
  );
}
