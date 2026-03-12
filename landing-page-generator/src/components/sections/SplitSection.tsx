import type { SplitSectionConfig } from "@/types/sections";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { HeadingBlock } from "@/components/ui/HeadingBlock";
import { ActionButtons } from "@/components/ui/ActionButtons";
import { SmartImage } from "@/components/ui/SmartImage";

interface Props {
  config: SplitSectionConfig;
}

const layoutGridMap: Record<string, string> = {
  "split-50-50": "md:grid-cols-2",
  "split-30-70": "md:grid-cols-[3fr_7fr]",
  "split-70-30": "md:grid-cols-[7fr_3fr]",
  "split-40-60": "md:grid-cols-[2fr_3fr]",
  "split-60-40": "md:grid-cols-[3fr_2fr]",
};

export function SplitSection({ config }: Props) {
  const gridCols = layoutGridMap[config.layout] ?? "md:grid-cols-2";
  const mediaFirst = config.mediaPosition === "left";

  const textContent = (
    <div className="flex flex-col justify-center">
      <HeadingBlock
        title={config.title}
        subtitle={config.subtitle}
        alignment="left"
        textStyle={config.style?.typography}
      />
      {config.body && (
        <p
          className="text-[length:var(--text-base)] text-[color:var(--color-foreground-muted)] mb-6"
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
      {config.actions && <ActionButtons actions={config.actions} sectionTheme={config.style?.theme} />}
    </div>
  );

  const mediaContent = (
    <div className="flex items-center justify-center">
      <SmartImage
        media={config.media}
        className="rounded-[var(--radius-lg)]"
        sizes="(max-width: 768px) 100vw, 50vw"
      />
    </div>
  );

  return (
    <SectionContainer id={config.id} style={config.style} visibility={config.visibility}>
      <div className={`grid grid-cols-1 ${gridCols} gap-8 md:gap-12 items-center`}>
        {mediaFirst ? (
          <>
            {mediaContent}
            {textContent}
          </>
        ) : (
          <>
            {textContent}
            {mediaContent}
          </>
        )}
      </div>
    </SectionContainer>
  );
}
