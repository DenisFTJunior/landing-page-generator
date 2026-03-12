import type { HeroSectionConfig } from "@/types/sections";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { HeadingBlock } from "@/components/ui/HeadingBlock";
import { ActionButtons } from "@/components/ui/ActionButtons";
import { SmartImage } from "@/components/ui/SmartImage";

interface Props {
  config: HeroSectionConfig;
}

export function HeroSection({ config }: Props) {
  const hasMedia = config.media && config.media.type === "image";

  return (
    <SectionContainer
      id={config.id}
      style={{ ...config.style, spacing: config.style?.spacing ?? "xl" }}
      as="header"
      visibility={config.visibility}
    >
      <div
        className={`flex flex-col items-center gap-8 ${
          hasMedia ? "md:flex-row md:gap-12" : ""
        }`}
      >
        <div className={`flex-1 ${hasMedia ? "md:max-w-[55%]" : "max-w-3xl mx-auto text-center"}`}>
          <HeadingBlock
            title={config.title}
            subtitle={config.subtitle}
            titleAs="h1"
            alignment={hasMedia ? "left" : "center"}
            textStyle={config.style?.typography}
          />

          <div className={hasMedia ? "text-left w-full flex " : "text-center w-full flex justify-center"}>
          {config.body && (
            <p
              className="text-[length:var(--text-lg)] text-[color:var(--color-foreground-muted)] mb-8 max-w-2xl"
              style={{
                color:
                  config.style?.typography?.bodyTextColor ??
                  config.style?.typography?.mutedTextColor ??
                  "var(--section-body-color)",
                fontSize: config.style?.typography?.bodyTextSize,
                lineHeight: config.style?.typography?.lineHeight,
              }}
            >
              {config.body}
            </p>
          )}
          </div>
          {config.actions && (
            <ActionButtons
              actions={config.actions}
              className={hasMedia ? "" : "justify-center"}
              sectionTheme={config.style?.theme}
            />
          )}
        </div>
        {hasMedia && config.media && (
          <div className="flex-1 w-full md:max-w-[45%]">
            <SmartImage
              media={{ ...config.media, priority: true }}
              className="rounded-[var(--radius-lg)]"
              sizes="(max-width: 768px) 100vw, 45vw"
            />
          </div>
        )}
      </div>
    </SectionContainer>
  );
}
