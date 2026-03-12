const HEX_COLOR_REGEX = /#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})\b/;
const RGB_COLOR_REGEX = /rgba?\(([^)]+)\)/i;

function normalizeHex(hex: string): string {
  const clean = hex.trim().replace("#", "");
  if (clean.length === 3) {
    return `#${clean
      .split("")
      .map((c) => c + c)
      .join("")
      .toLowerCase()}`;
  }

  return `#${clean.toLowerCase()}`;
}

function parseColorToRgb(color: string): { r: number; g: number; b: number } | null {
  const value = color.trim();

  const hexMatch = value.match(HEX_COLOR_REGEX);
  if (hexMatch) {
    const normalized = normalizeHex(hexMatch[0]).replace("#", "");
    const r = parseInt(normalized.slice(0, 2), 16);
    const g = parseInt(normalized.slice(2, 4), 16);
    const b = parseInt(normalized.slice(4, 6), 16);

    if (Number.isNaN(r) || Number.isNaN(g) || Number.isNaN(b)) return null;
    return { r, g, b };
  }

  const rgbMatch = value.match(RGB_COLOR_REGEX);
  if (rgbMatch) {
    const channels = rgbMatch[1]
      .split(",")
      .slice(0, 3)
      .map((part) => Number.parseFloat(part.trim()));

    if (channels.length < 3 || channels.some((n) => Number.isNaN(n))) return null;

    return {
      r: Math.max(0, Math.min(255, channels[0])),
      g: Math.max(0, Math.min(255, channels[1])),
      b: Math.max(0, Math.min(255, channels[2])),
    };
  }

  return null;
}

function toLinear(channel: number): number {
  const s = channel / 255;
  return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
}

function relativeLuminance(color: string): number | null {
  const rgb = parseColorToRgb(color);
  if (!rgb) return null;

  return 0.2126 * toLinear(rgb.r) + 0.7152 * toLinear(rgb.g) + 0.0722 * toLinear(rgb.b);
}

function getContrastRatio(backgroundColor: string, textColor: string): number | null {
  const bg = relativeLuminance(backgroundColor);
  const text = relativeLuminance(textColor);
  if (bg === null || text === null) return null;

  const lighter = Math.max(bg, text);
  const darker = Math.min(bg, text);
  return (lighter + 0.05) / (darker + 0.05);
}

function pickBestByContrast(backgroundColor: string, candidates: string[], fallback: string): string {
  const scored = candidates
    .map((candidate) => ({
      candidate,
      ratio: getContrastRatio(backgroundColor, candidate) ?? -1,
    }))
    .sort((a, b) => b.ratio - a.ratio);

  return scored[0]?.ratio && scored[0].ratio > 0 ? scored[0].candidate : fallback;
}

export function extractFirstColor(input?: string): string | null {
  if (!input) return null;

  const hex = input.match(HEX_COLOR_REGEX);
  if (hex) return normalizeHex(hex[0]);

  const rgb = input.match(RGB_COLOR_REGEX);
  if (rgb) return rgb[0];

  return null;
}

export function getReadableTextPalette(backgroundColor: string): { text: string; muted: string } {
  const text = pickBestByContrast(backgroundColor, ["#ffffff", "#0f172a"], "#0f172a");

  const mutedCandidates =
    text === "#ffffff"
      ? ["#e2e8f0", "#cbd5e1", "#f8fafc"]
      : ["#334155", "#475569", "#64748b"];

  const muted = pickBestByContrast(backgroundColor, mutedCandidates, text === "#ffffff" ? "#e2e8f0" : "#475569");

  return { text, muted };
}

export function toAlphaColor(color: string, alpha: number, fallback: string): string {
  const rgb = parseColorToRgb(color);
  if (!rgb) return fallback;

  const clampedAlpha = Math.max(0, Math.min(1, alpha));
  return `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${clampedAlpha})`;
}
