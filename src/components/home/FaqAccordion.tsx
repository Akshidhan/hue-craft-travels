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
                ? "border-[#0B3B2E] shadow-md shadow-[#0B3B2E]/8"
                : "border-[#C9D6CE] hover:border-[#0B3B2E]/40"
            )}
          >
            <h3 className="m-0">
              <button
                id={triggerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleFaq(faq.id)}
                className="flex min-h-14 w-full cursor-pointer items-center justify-between gap-4 px-6 py-4 text-left transition-colors duration-200 hover:bg-[#F7F5E9]/70"
              >
                <span className="block">
                  <span className="block text-[13px] font-medium text-[#0B3B2E]/75">
                    {faq.category}
                  </span>
                  <span className="mt-0.5 block font-sans text-[17px] font-bold text-[#0B3B2E]">
                    {faq.question}
                  </span>
                </span>

                <span
                  aria-hidden="true"
                  className={cn(
                    "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors duration-250 ease-[var(--ease-out)]",
                    isOpen
                      ? "bg-[#0B3B2E] text-[#E3B85C]"
                      : "bg-[#DCE6DF] text-[#0B3B2E]"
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
                <div className="border-t border-[#DCE6DF] px-6 py-4 text-[16px] leading-relaxed text-[#14231C]/85">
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
