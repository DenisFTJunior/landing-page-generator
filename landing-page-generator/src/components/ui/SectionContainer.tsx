import type { CSSProperties, ReactNode } from "react";
import type { SectionStyle } from "@/types/sections";
import { extractFirstColor, getReadableTextPalette, toAlphaColor } from "@/lib/contrast-colors";

interface SectionContainerProps {
  id: string;
  style?: SectionStyle;
  children: ReactNode;
  as?: "section" | "header" | "footer";
  className?: string;
  visibility?: {
    mobile?: boolean;
    tablet?: boolean;
    desktop?: boolean;
  };
}

const themeClasses: Record<string, string> = {
  light: "bg-[color:var(--color-background)] text-[color:var(--color-foreground)]",
  dark: "bg-[color:var(--color-background-dark)] text-[color:var(--color-foreground-on-dark)]",
  primary: "bg-[color:var(--color-primary)] text-white",
  secondary: "bg-[color:var(--color-secondary)] text-white",
  accent: "bg-[color:var(--color-accent)] text-[color:var(--color-foreground)]",
};

const spacingClasses: Record<string, string> = {
  none: "py-0",
  sm: "py-6",
  md: "py-[calc(var(--section-padding-y)/1.5)]",
  lg: "py-15 md:py-21",
  xl: "py-21 md:py-28",
};

const alignClasses: Record<string, string> = {
  left: "text-left",
  center: "text-center",
  right: "text-right",
};

const themeBackgroundColorMap: Record<string, string> = {
  light: "#ffffff",
  dark: "#0f172a",
  primary: "#2563eb",
  secondary: "#7c3aed",
  accent: "#f59e0b",
};

export function SectionContainer({
  id,
  style,
  children,
  as: Tag = "section",
  className = "",
  visibility,
}: SectionContainerProps) {
  const theme = themeClasses[style?.theme ?? "light"] ?? "";
  const spacing = spacingClasses[style?.spacing ?? "md"] ?? "";
  const alignment = alignClasses[style?.alignment ?? "left"] ?? "";

  let visibilityClass = "";
  if (visibility) {
    const parts: string[] = [];
    if (visibility.mobile === false) parts.push("hidden sm:block");
    if (visibility.tablet === false) parts.push("sm:hidden md:block");
    if (visibility.desktop === false) parts.push("md:hidden");
    visibilityClass = parts.join(" ");
  }

  const backgroundStyle: CSSProperties & Record<string, string | number> = {};
  if (style?.background === "image" && style.backgroundImage) {
    backgroundStyle.backgroundImage = `url(${style.backgroundImage})`;
    backgroundStyle.backgroundSize = "cover";
    backgroundStyle.backgroundPosition = "center";
  }
  if (style?.background === "gradient" && style.backgroundGradient) {
    backgroundStyle.backgroundImage = style.backgroundGradient;
  }

  const backgroundColorForContrast =
    extractFirstColor(style?.backgroundGradient) ??
    themeBackgroundColorMap[style?.theme ?? "light"] ??
    themeBackgroundColorMap.light;

  const contrastPalette = getReadableTextPalette(backgroundColorForContrast);
  const forcedTextColor = style?.typography?.textColor;

  const textColor = forcedTextColor ?? contrastPalette.text;
  const softenedTextColor = toAlphaColor(
    textColor,
    0.9,
    textColor === "#ffffff" ? "rgba(255, 255, 255, 0.9)" : "rgba(15, 23, 42, 0.9)"
  );

  const mutedColor = style?.typography?.mutedTextColor ?? softenedTextColor;
  const bodyColor = style?.typography?.bodyTextColor ?? mutedColor;
  const titleColor = forcedTextColor ?? style?.typography?.titleColor ?? textColor;
  const subtitleColor = style?.typography?.subtitleColor ?? mutedColor;

  backgroundStyle.color = bodyColor;
  backgroundStyle["--section-text-color"] = textColor;
  backgroundStyle["--section-muted-color"] = mutedColor;
  backgroundStyle["--section-body-color"] = bodyColor;
  backgroundStyle["--section-title-color"] = titleColor;
  backgroundStyle["--section-subtitle-color"] = subtitleColor;
  backgroundStyle["--color-foreground-muted"] = mutedColor;
  backgroundStyle["--section-hover-overlay"] = toAlphaColor(textColor, 0.12, "rgba(15, 23, 42, 0.12)");

  if (style?.typography?.textSize) {
    backgroundStyle.fontSize = style.typography.textSize;
  }

  if (style?.typography?.lineHeight) {
    backgroundStyle.lineHeight = style.typography.lineHeight;
  }

  if (style?.typography?.bodyTextSize) {
    backgroundStyle["--section-body-size"] = style.typography.bodyTextSize;
  }

  return (
    <Tag
      id={id}
      className={`${theme} ${spacing} ${alignment} ${visibilityClass} [scroll-margin-top:5.5rem] ${style?.className ?? ""} ${className}`}
      style={backgroundStyle}
    >
      <div
        className="mx-auto px-[var(--section-padding-x)]"
        style={{ maxWidth: style?.maxWidth ?? "var(--container-max-width)" }}
      >
        {children}
      </div>
    </Tag>
  );
}
