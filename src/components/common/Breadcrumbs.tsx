import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { BreadcrumbJsonLd, type BreadcrumbItem } from "@/components/seo/JsonLd";
import { cn } from "@/lib/utils";

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  variant?: "light" | "dark";
  className?: string;
}

/**
 * Accessible breadcrumb trail + matching schema.org BreadcrumbList JSON-LD.
 */
export function Breadcrumbs({
  items,
  variant = "light",
  className,
}: BreadcrumbsProps) {
  const isLight = variant === "light";

  return (
    <>
      <BreadcrumbJsonLd items={items} />
      <nav aria-label="Breadcrumb" className={cn("mb-4", className)}>
        <ol className="flex flex-wrap items-center gap-1.5 text-xs">
          {items.map((item, idx) => {
            const isLast = idx === items.length - 1;
            return (
              <li key={`${item.label}-${idx}`} className="inline-flex items-center gap-1.5">
                {idx > 0 && (
                  <ChevronRight
                    className={cn(
                      "h-3.5 w-3.5 shrink-0",
                      isLight ? "text-[#FAF7F2]/50" : "text-[#4E5D57]/60"
                    )}
                    aria-hidden="true"
                  />
                )}
                {item.href && !isLast ? (
                  <Link
                    href={item.href}
                    className={cn(
                      "inline-flex min-h-8 items-center rounded px-1 font-medium transition-colors",
                      isLight
                        ? "text-[#FAF7F2]/80 hover:text-[#E0B764]"
                        : "text-[#4E5D57] hover:text-[#0B3B2E]"
                    )}
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span
                    aria-current={isLast ? "page" : undefined}
                    className={cn(
                      "inline-flex min-h-8 items-center px-1 font-semibold",
                      isLight ? "text-[#E0B764]" : "text-[#0B3B2E]"
                    )}
                  >
                    {item.label}
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
