import type { TestimonialsSectionConfig } from "@/types/sections";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { HeadingBlock } from "@/components/ui/HeadingBlock";
import { SmartImage } from "@/components/ui/SmartImage";

interface Props {
  config: TestimonialsSectionConfig;
}

export function TestimonialsSection({ config }: Props) {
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
      <div className={`grid grid-cols-1 ${colClass} gap-6 md:gap-8`}>
        {config.items.map((item, i) => (
          <blockquote
            key={i}
            className="flex flex-col bg-white rounded-[var(--radius-lg)] border border-[color:var(--color-border)] p-6 shadow-[var(--shadow-sm)]"
          >
            {item.rating && (
              <div className="flex gap-1 mb-3" aria-label={`Rating: ${item.rating} out of 5`}>
                {Array.from({ length: 5 }).map((_, s) => (
                  <span key={s} className={s < item.rating! ? "text-yellow-400" : "text-gray-200"}>
                    ★
                  </span>
                ))}
              </div>
            )}
            <p
              className="text-[length:var(--text-base)] text-[color:var(--color-foreground-muted)] italic flex-1 mb-4"
              style={{
                color:
                  config.style?.typography?.bodyTextColor ??
                  config.style?.typography?.mutedTextColor ??
                  "var(--color-foreground-muted)",
                fontSize: config.style?.typography?.bodyTextSize,
                lineHeight: config.style?.typography?.lineHeight,
              }}
            >
              &ldquo;{item.quote}&rdquo;
            </p>
            <footer className="flex items-center gap-3 mt-auto">
              {item.avatar && (
                <SmartImage
                  media={{ ...item.avatar, width: 48, height: 48 }}
                  className="rounded-full w-12 h-12 object-cover"
                  sizes="48px"
                />
              )}
              <div>
                <cite
                  className="not-italic font-semibold text-[length:var(--text-sm)]"
                  style={{ color: config.style?.typography?.textColor ?? "var(--color-foreground)" }}
                >
                  {item.author}
                </cite>
                {item.role && (
                  <p
                    className="text-[length:var(--text-xs)] text-[color:var(--color-foreground-muted)]"
                    style={{
                      color: config.style?.typography?.mutedTextColor ?? "var(--color-foreground-muted)",
                    }}
                  >
                    {item.role}
                  </p>
                )}
              </div>
            </footer>
          </blockquote>
        ))}
      </div>
    </SectionContainer>
  );
}
