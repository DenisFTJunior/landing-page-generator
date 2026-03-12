import type { CSSProperties } from "react";
import { SmartLink } from "./SmartLink";
import type { ActionButton, ThemeVariant } from "@/types/sections";
import { extractFirstColor, getReadableTextPalette } from "@/lib/contrast-colors";

interface ActionButtonsProps {
  actions: ActionButton[];
  className?: string;
  sectionTheme?: ThemeVariant;
}

const variantStyles: Record<ActionButton["variant"], string> = {
  primary:
    "bg-[color:var(--color-primary)] text-white hover:bg-[color:var(--color-primary-hover)] shadow-[var(--shadow-md)] hover:shadow-[var(--shadow-lg)]",
  secondary:
    "bg-[color:var(--color-secondary)] text-white hover:bg-[color:var(--color-secondary-hover)] shadow-[var(--shadow-md)]",
  highlight:
    "bg-[color:var(--color-btn-highlight)] text-white hover:bg-[color:var(--color-btn-highlight-hover)] shadow-[var(--shadow-glow)] hover:shadow-[0_0_30px_var(--color-btn-highlight-glow)] scale-100 hover:scale-105",
  success:
    "bg-[color:var(--color-btn-success)] text-white hover:bg-[color:var(--color-btn-success-hover)] shadow-[var(--shadow-md)]",
  warning:
    "bg-[color:var(--color-btn-warning)] text-white hover:bg-[color:var(--color-btn-warning-hover)] shadow-[var(--shadow-md)]",
  info:
    "bg-sky-500 text-white hover:bg-sky-600 shadow-[var(--shadow-md)]",
  danger:
    "bg-rose-600 text-white hover:bg-rose-700 shadow-[var(--shadow-md)]",
  purple:
    "bg-violet-600 text-white hover:bg-violet-700 shadow-[var(--shadow-md)]",
  teal:
    "bg-teal-600 text-white hover:bg-teal-700 shadow-[var(--shadow-md)]",
  sunset:
    "bg-gradient-to-r from-orange-500 to-pink-500 text-white hover:from-orange-600 hover:to-pink-600 shadow-[var(--shadow-md)]",
  outline:
    "border-2 border-[color:var(--section-text-color)] text-[color:var(--section-text-color)] hover:bg-[color:var(--section-hover-overlay)]",
  ghost:
    "text-[color:var(--section-text-color)] hover:bg-[color:var(--section-hover-overlay)]",
};

const variantEffectStyles: Record<ActionButton["variant"], string> = {
  primary: "shadow-[var(--shadow-md)] hover:shadow-[var(--shadow-lg)]",
  secondary: "shadow-[var(--shadow-md)]",
  highlight: "shadow-[var(--shadow-glow)] hover:shadow-[0_0_30px_var(--color-btn-highlight-glow)] scale-100 hover:scale-105",
  success: "shadow-[var(--shadow-md)]",
  warning: "shadow-[var(--shadow-md)]",
  info: "shadow-[var(--shadow-md)]",
  danger: "shadow-[var(--shadow-md)]",
  purple: "shadow-[var(--shadow-md)]",
  teal: "shadow-[var(--shadow-md)]",
  sunset: "shadow-[var(--shadow-md)]",
  outline: "",
  ghost: "",
};

function resolveVariant(action: ActionButton, sectionTheme?: ThemeVariant): ActionButton["variant"] {
  if (action.backgroundColor?.trim()) {
    return action.variant;
  }

  if (sectionTheme === "primary" && action.variant === "primary") {
    return "secondary";
  }

  if (sectionTheme === "secondary" && action.variant === "secondary") {
    return "highlight";
  }

  if (sectionTheme === "accent" && action.variant === "warning") {
    return "primary";
  }

  return action.variant;
}

function getActionStyle(action: ActionButton, variant: ActionButton["variant"]): {
  style: CSSProperties & Record<string, string | number>;
  colorClassName: string;
} {
  const style: CSSProperties & Record<string, string | number> = {};

  const backgroundColor = action.backgroundColor?.trim();
  const hoverBackgroundColor = action.hoverBackgroundColor?.trim();
  const explicitTextColor = action.textColor?.trim();
  const explicitBorderColor = action.borderColor?.trim();

  const hasTransparentBackground =
    backgroundColor === "transparent" ||
    backgroundColor === "none" ||
    backgroundColor === "rgba(0,0,0,0)" ||
    backgroundColor === "rgba(0, 0, 0, 0)";

  const hasCustomBackground = Boolean(backgroundColor) && !hasTransparentBackground;
  const usesCustomSurface = Boolean(hasCustomBackground || hasTransparentBackground || hoverBackgroundColor);

  if (hasCustomBackground && backgroundColor) {
    style.background = backgroundColor;
  }

  if (hasTransparentBackground) {
    style.backgroundColor = "transparent";
  }

  if (hoverBackgroundColor) {
    style["--action-hover-background"] = hoverBackgroundColor;
  }

  if (explicitBorderColor) {
    style.borderColor = explicitBorderColor;
  }

  if (explicitTextColor) {
    style.color = explicitTextColor;
  } else if (hasCustomBackground && backgroundColor) {
    const contrastBg = extractFirstColor(backgroundColor);
    if (contrastBg) {
      style.color = getReadableTextPalette(contrastBg).text;
    }
  } else if (hasTransparentBackground) {
    style.color = "var(--section-text-color)";
  }

  if (hasTransparentBackground && !explicitBorderColor && variant === "outline") {
    style.borderColor = "var(--section-text-color)";
  }

  const colorClassName = usesCustomSurface
    ? `${hasTransparentBackground ? "hover:bg-[color:var(--section-hover-overlay)]" : ""} ${hoverBackgroundColor ? "hover:bg-[color:var(--action-hover-background)]" : ""}`
    : variantStyles[variant];

  return {
    style,
    colorClassName,
  };
}

export function ActionButtons({ actions, className = "", sectionTheme }: ActionButtonsProps) {
  if (!actions.length) return null;

  return (
    <div className={`grid grid-cols-1 [@media(min-width:420px)]:grid-cols-2 gap-4 md:flex md:flex-wrap ${className}`}>
      {actions.map((action, i) => (
        (() => {
          const resolvedVariant = resolveVariant(action, sectionTheme);
          const { style, colorClassName } = getActionStyle(action, resolvedVariant);
          return (
            <SmartLink
              key={i}
              href={action.href}
              external={action.external}
              className={`inline-flex w-full md:w-auto items-center justify-center px-8 py-3.5 rounded-[var(--radius-md)] font-semibold text-[length:var(--text-sm)] transition-all duration-[var(--transition-base)] ${variantEffectStyles[resolvedVariant]} ${colorClassName}`}
              style={style}
              ariaLabel={action.label}
            >
              {action.label}
            </SmartLink>
          );
        })()
      ))}
    </div>
  );
}
