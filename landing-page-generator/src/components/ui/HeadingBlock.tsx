import type { SectionTypography } from "@/types/sections";

interface HeadingBlockProps {
  title?: string;
  subtitle?: string;
  alignment?: "left" | "center" | "right";
  titleAs?: "h1" | "h2" | "h3";
  textStyle?: SectionTypography;
  className?: string;
}

export function HeadingBlock({
  title,
  subtitle,
  alignment = "center",
  titleAs: Tag = "h2",
  textStyle,
  className = "",
}: HeadingBlockProps) {
  if (!title && !subtitle) return null;

  const alignClass =
    alignment === "center"
      ? "text-center"
      : alignment === "right"
        ? "text-right"
        : "text-left";

  return (
    <div className={`mb-8 md:mb-12 ${alignClass} ${className}`}>
      {title && (
        <Tag
          className={`font-bold ${
            Tag === "h1"
              ? "text-[length:var(--text-4xl)] mb-4"
              : Tag === "h2"
                ? "text-[length:var(--text-3xl)] mb-3"
                : "text-[length:var(--text-2xl)] mb-2"
          }`}
          style={{
            color: textStyle?.titleColor ?? "var(--section-title-color)",
            fontSize: textStyle?.titleSize,
            lineHeight: textStyle?.titleLineHeight ?? "1.1em",
          }}
        >
          {title}
        </Tag>
      )}
      {subtitle && (
        <p
          className="text-[length:var(--text-lg)] text-[color:var(--color-foreground-muted)] max-w-2xl mx-auto"
          style={{
            color: textStyle?.subtitleColor ?? "var(--section-subtitle-color)",
            fontSize: textStyle?.subtitleSize,
            lineHeight: textStyle?.subtitleLineHeight ?? textStyle?.lineHeight ?? "1.2em",
          }}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
