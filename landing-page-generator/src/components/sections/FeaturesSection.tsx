import type { FeaturesSectionConfig } from "@/types/sections";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { HeadingBlock } from "@/components/ui/HeadingBlock";

interface Props {
  config: FeaturesSectionConfig;
}

export function FeaturesSection({ config }: Props) {
  const colClass =
    config.layout === "2-column"
      ? "md:grid-cols-2"
      : config.layout === "1-column"
        ? "grid-cols-1"
        : "md:grid-cols-2 lg:grid-cols-3";

  return (
    <SectionContainer id={config.id} style={config.style} visibility={config.visibility}>
      <HeadingBlock
        title={config.title}
        subtitle={config.subtitle}
        alignment={config.style?.alignment ?? "center"}
        textStyle={config.style?.typography}
      />
      <div className={`grid grid-cols-1 ${colClass} gap-8`}>
        {config.items.map((feature, i) => (
          <div key={i} className="flex flex-col items-start gap-3">
            {feature.icon && (
              <span className="text-3xl" role="img" aria-hidden="true">
                {feature.icon}
              </span>
            )}
            <h3
              className="text-[length:var(--text-lg)] font-semibold"
              style={{
                color: config.style?.typography?.textColor ?? "var(--section-text-color)",
                fontSize: config.style?.typography?.bodyTextSize,
              }}
            >
              {feature.title}
            </h3>
            <p
              className="text-[length:var(--text-sm)] text-left text-[color:var(--color-foreground-muted)]"
              style={{
                color:
                  config.style?.typography?.bodyTextColor ??
                  config.style?.typography?.mutedTextColor ??
                  "var(--section-body-color)",
                fontSize: config.style?.typography?.bodyTextSize,
                lineHeight: config.style?.typography?.lineHeight,
              }}
            >
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </SectionContainer>
  );
}
