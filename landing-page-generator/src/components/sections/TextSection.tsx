import type { TextSectionConfig } from "@/types/sections";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { HeadingBlock } from "@/components/ui/HeadingBlock";

interface Props {
  config: TextSectionConfig;
}

export function TextSection({ config }: Props) {
  return (
    <SectionContainer id={config.id} style={config.style} visibility={config.visibility}>
      <div className="max-w-3xl mx-auto">
        <HeadingBlock
          title={config.title}
          subtitle={config.subtitle}
          alignment={config.style?.alignment ?? "left"}
          textStyle={config.style?.typography}
        />
        <div
          className="prose prose-lg max-w-none text-[color:var(--color-foreground-muted)]"
          style={{
            color:
              config.style?.typography?.bodyTextColor ??
              config.style?.typography?.mutedTextColor ??
              "var(--section-body-color)",
            fontSize: config.style?.typography?.bodyTextSize,
            lineHeight: config.style?.typography?.lineHeight,
          }}
          dangerouslySetInnerHTML={{ __html: config.body }}
        />
      </div>
    </SectionContainer>
  );
}
