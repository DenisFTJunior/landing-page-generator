import type { CtaSectionConfig } from "@/types/sections";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { HeadingBlock } from "@/components/ui/HeadingBlock";
import { ActionButtons } from "@/components/ui/ActionButtons";

interface Props {
  config: CtaSectionConfig;
}

export function CtaSection({ config }: Props) {
  const sectionTheme = config.style?.theme ?? "primary";

  return (
    <SectionContainer
      id={config.id}
      style={{ theme: "primary", alignment: "center", ...config.style }}
      visibility={config.visibility}
    >
      <div className="max-w-2xl mx-auto text-center">
        <HeadingBlock
          title={config.title}
          subtitle={config.subtitle}
          alignment="center"
          textStyle={config.style?.typography}
        />
        {config.body && (
          <p
            className="text-[length:var(--text-lg)] opacity-90 mb-8"
            style={{
              color: config.style?.typography?.bodyTextColor ?? "var(--section-body-color)",
              fontSize: config.style?.typography?.bodyTextSize,
              lineHeight: config.style?.typography?.lineHeight,
            }}
          >
            {config.body}
          </p>
        )}
        <ActionButtons actions={config.actions} className="justify-center" sectionTheme={sectionTheme} />
      </div>
    </SectionContainer>
  );
}
