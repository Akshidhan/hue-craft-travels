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
              "overflow-hidden rounded-2xl border bg-white transition-card-border duration-250 ease-out",
              isOpen
                ? "border-forest shadow-md shadow-forest/8"
                : "border-sage-border hover:border-forest/40"
            )}
          >
            <h3 className="m-0">
              <button
                id={triggerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleFaq(faq.id)}
                className="flex min-h-14 w-full cursor-pointer items-center justify-between gap-4 px-6 py-4 text-left transition-colors duration-200 hover:bg-cream/70"
              >
                <span className="block">
                  <span className="block text-caption font-medium text-forest/75">
                    {faq.category}
                  </span>
                  <span className="mt-0.5 block font-sans text-body font-bold text-forest">
                    {faq.question}
                  </span>
                </span>

                <span
                  aria-hidden="true"
                  className={cn(
                    "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors duration-250 ease-out",
                    isOpen
                      ? "bg-forest text-sun-gold"
                      : "bg-sage text-forest"
                  )}
                >
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 transition-transform duration-300 ease-drawer motion-reduce:transition-none",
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
                <div className="border-t border-sage px-6 py-4 text-base leading-relaxed text-ink/85">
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
