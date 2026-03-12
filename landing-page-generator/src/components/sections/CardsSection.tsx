import type { CardsSectionConfig } from "@/types/sections";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { HeadingBlock } from "@/components/ui/HeadingBlock";
import { ActionButtons } from "@/components/ui/ActionButtons";
import { SmartImage } from "@/components/ui/SmartImage";

interface Props {
  config: CardsSectionConfig;
}

export function CardsSection({ config }: Props) {
  const colClass =
    config.layout === "2-column"
      ? "md:grid-cols-2"
      : config.layout === "1-column"
        ? "grid-cols-1"
        : "md:grid-cols-2 lg:grid-cols-3";

  const cardVariantClass =
    config.cardVariant === "gradient"
      ? "bg-gradient-to-br from-white via-blue-50 to-indigo-100"
      : "bg-white";

  return (
    <SectionContainer id={config.id} style={config.style} visibility={config.visibility}>
      <HeadingBlock
        title={config.title}
        subtitle={config.subtitle}
        alignment={config.style?.alignment ?? "center"}
        textStyle={config.style?.typography}
      />
      <div className={`grid grid-cols-1 ${colClass} gap-6 md:gap-8`}>
        {config.items.map((card, i) => (
          <article
            key={i}
            className={`flex flex-col ${cardVariantClass} rounded-[var(--radius-lg)] border border-[color:var(--color-border)] shadow-[var(--shadow-sm)] hover:shadow-[var(--shadow-md)] transition-shadow duration-200 overflow-hidden`}
          >
            {card.image && (
              <SmartImage
                media={card.image}
                className="w-full"
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
            )}
            <div className="flex flex-col flex-1 p-6">
              {card.icon && (
                <span className="text-3xl mb-3" role="img" aria-hidden="true">
                  {card.icon}
                </span>
              )}
              <h3
                className="text-[length:var(--text-xl)] font-semibold mb-2"
                style={{
                  color: config.style?.typography?.textColor ?? "var(--color-foreground)",
                  fontSize: config.style?.typography?.bodyTextSize,
                }}
              >
                {card.title}
              </h3>
              <p
                className="text-[length:var(--text-sm)] text-[color:var(--color-foreground-muted)] flex-1"
                style={{
                  color:
                    config.style?.typography?.bodyTextColor ??
                    config.style?.typography?.mutedTextColor ??
                    "var(--color-foreground-muted)",
                  fontSize: config.style?.typography?.bodyTextSize,
                  lineHeight: config.style?.typography?.lineHeight,
                }}
              >
                {card.description}
              </p>
              {card.actions && (
                <div className="mt-4 flex justify-center">
                  <ActionButtons actions={card.actions} />
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </SectionContainer>
  );
}
