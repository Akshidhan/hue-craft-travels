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
              isDark ? "text-sun-gold" : "text-forest"
            )}
          >
            {eyebrow}
          </p>
        )}
        <h2
          className={cn(
            "mt-1.5 font-display text-heading font-normal leading-heading tracking-display sm:text-display-sm lg:text-display-md",
            isDark ? "text-cream" : "text-forest"
          )}
        >
          {title}
        </h2>
        {subtitle && (
          <p
            className={cn(
              "mt-3.5 text-body leading-relaxed",
              isDark ? "text-cream/85" : "text-ink/80"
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
