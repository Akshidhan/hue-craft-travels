"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { StaggerGrid } from "@/components/motion/MotionPrimitives";
import { cn } from "@/lib/utils";
import type { SiteFaq } from "@/types/domain";

interface FaqAccordionProps {
  faqs: SiteFaq[];
}

export function FaqAccordion({ faqs }: FaqAccordionProps) {
  const [openIds, setOpenIds] = useState<number[]>(() =>
    faqs.length > 0 ? [faqs[0].id] : []
  );

  function toggleFaq(id: number) {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  return (
    <StaggerGrid className="mt-10 space-y-3">
      {faqs.map((faq) => {
        const isOpen = openIds.includes(faq.id);
        const triggerId = `faq-trigger-${faq.id}`;
        const panelId = `faq-panel-${faq.id}`;

        return (
          <div
            key={faq.id}
            className={cn(
              "overflow-hidden rounded-2xl border bg-white transition-[border-color,box-shadow] duration-250 ease-[var(--ease-out)]",
              isOpen
                ? "border-[#0B3B2E]/35 shadow-md shadow-[#0B3B2E]/6"
                : "border-[#E3D9C8] hover:border-[#0B3B2E]/30"
            )}
          >
            <h3 className="m-0">
              <button
                id={triggerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleFaq(faq.id)}
                className="flex min-h-14 w-full cursor-pointer items-center justify-between gap-4 px-6 py-4 text-left transition-colors duration-200 hover:bg-[#FAF7F2]/60"
              >
                <span className="block">
                  <span className="block text-xs font-medium text-[#73531C]">
                    {faq.category}
                  </span>
                  <span className="mt-0.5 block text-sm font-semibold text-[#0B3B2E] sm:text-base">
                    {faq.question}
                  </span>
                </span>

                <span
                  aria-hidden="true"
                  className={cn(
                    "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors duration-250 ease-[var(--ease-out)]",
                    isOpen
                      ? "bg-[#0B3B2E] text-[#E0B764]"
                      : "bg-[#FAF7F2] text-[#4E5D57]"
                  )}
                >
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 transition-transform duration-300 ease-[var(--ease-drawer)] motion-reduce:transition-none",
                      isOpen && "rotate-180"
                    )}
                  />
                </span>
              </button>
            </h3>

            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              aria-hidden={!isOpen}
              data-open={isOpen ? "true" : "false"}
              className="faq-panel-grid"
            >
              <div className="faq-panel-inner">
                <div className="border-t border-[#F1EAE0] px-6 py-4 text-sm leading-relaxed text-[#4E5D57]">
                  {faq.answer}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </StaggerGrid>
  );
}
