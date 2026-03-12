"use client";

import { useState } from "react";
import type { FaqSectionConfig } from "@/types/sections";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { HeadingBlock } from "@/components/ui/HeadingBlock";

interface Props {
  config: FaqSectionConfig;
}

export function FaqSection({ config }: Props) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <SectionContainer id={config.id} style={config.style} visibility={config.visibility}>
      <HeadingBlock
        title={config.title}
        subtitle={config.subtitle}
        alignment={config.style?.alignment ?? "center"}
        textStyle={config.style?.typography}
      />
      <div className="max-w-3xl mx-auto divide-y divide-[color:var(--color-border)]">
        {config.items.map((item, i) => {
          const isOpen = openIndex === i;
          return (
            <div key={i} className="py-4">
              <button
                onClick={() => setOpenIndex(isOpen ? null : i)}
                className="flex w-full items-center justify-between text-left gap-4 py-2 cursor-pointer"
                aria-expanded={isOpen}
              >
                <span className="text-[length:var(--text-lg)] font-medium">
                  {item.question}
                </span>
                <span
                  className={`shrink-0 text-xl transition-transform duration-200 ${
                    isOpen ? "rotate-45" : ""
                  }`}
                  aria-hidden="true"
                >
                  +
                </span>
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  isOpen ? "max-h-96 opacity-100 mt-2" : "max-h-0 opacity-0"
                }`}
              >
                <p
                  className="text-left text-muted-foreground text-[length:var(--text-base)] text-[color:var(--color-foreground-muted)] pb-2"
                  style={{
                    color:
                      config.style?.typography?.bodyTextColor ??
                      config.style?.typography?.mutedTextColor ??
                      "var(--section-body-color)",
                    fontSize: config.style?.typography?.bodyTextSize,
                    lineHeight: config.style?.typography?.lineHeight,
                  }}
                >
                  {item.answer}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </SectionContainer>
  );
}
