"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { LandingPageConfig, SectionConfig } from "@/types/sections";

interface HeaderMenuProps {
  config: LandingPageConfig;
}

function getSectionLabel(section: SectionConfig): string {
  if ("title" in section && typeof section.title === "string" && section.title.trim().length > 0) {
    return section.title;
  }

  const byType: Record<SectionConfig["type"], string> = {
    hero: "Início",
    text: "Texto",
    split: "Detalhes",
    video: "Vídeo",
    cards: "Cards",
    features: "Recursos",
    testimonials: "Depoimentos",
    faq: "FAQ",
    cta: "Ação",
    footer: "Rodapé",
  };

  return byType[section.type] ?? section.id;
}

export function HeaderMenu({ config }: HeaderMenuProps) {
  const [expanded, setExpanded] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [maxDesktopItemsByWidth, setMaxDesktopItemsByWidth] = useState<number>(Infinity);

  const desktopMenuRef = useRef<HTMLDivElement | null>(null);
  const overflowMenuRef = useRef<HTMLDivElement | null>(null);
  const measureRefs = useRef<Record<string, HTMLSpanElement | null>>({});

  const menuItems = useMemo(
    () =>
      config.sections
        .filter((section) => section.type !== "footer")
        .map((section) => ({
          id: section.id,
          label: getSectionLabel(section),
        })),
    [config.sections]
  );

  const maxVisibleItems = config.header?.maxVisibleItems ?? Number.POSITIVE_INFINITY;
  const maxVisibleByWidth = Number.isFinite(maxDesktopItemsByWidth)
    ? Math.max(0, maxDesktopItemsByWidth)
    : menuItems.length;
  const maxVisibleFinal = Math.min(maxVisibleItems, maxVisibleByWidth);

  const visibleItems = menuItems.slice(0, maxVisibleFinal);
  const overflowItems = menuItems.slice(maxVisibleFinal);

  const brand = useMemo(() => {
    if (config.header?.logoText?.trim()) {
      return config.header.logoText.trim();
    }

    const footer = config.sections.find((section) => section.type === "footer");
    if (footer && "companyName" in footer && typeof footer.companyName === "string") {
      return footer.companyName;
    }
    return config.seo.title.split("—")[0].trim();
  }, [config.header?.logoText, config.sections, config.seo.title]);

  useEffect(() => {
    const menuEl = desktopMenuRef.current;
    if (!menuEl) return;

    const overflowTriggerWidth = 46;
    const itemGap = 6;

    const calculateVisibleItems = () => {
      const availableWidth = menuEl.clientWidth;

      if (!availableWidth) {
        setMaxDesktopItemsByWidth(0);
        return;
      }

      let occupied = 0;
      let visibleCount = 0;

      for (let i = 0; i < menuItems.length; i += 1) {
        const item = menuItems[i];
        const itemWidth = measureRefs.current[item.id]?.offsetWidth ?? 0;
        const isFirst = visibleCount === 0;
        const remainingAfterThis = menuItems.length - (i + 1);
        const gapWidth = isFirst ? 0 : itemGap;
        const needsOverflowTrigger = remainingAfterThis > 0;
        const reservedOverflowWidth = needsOverflowTrigger ? overflowTriggerWidth + itemGap : 0;

        if (occupied + gapWidth + itemWidth + reservedOverflowWidth <= availableWidth) {
          occupied += gapWidth + itemWidth;
          visibleCount += 1;
        } else {
          break;
        }
      }

      setMaxDesktopItemsByWidth(visibleCount);
    };

    calculateVisibleItems();

    const observer = new ResizeObserver(calculateVisibleItems);
    observer.observe(menuEl);

    return () => {
      observer.disconnect();
    };
  }, [menuItems]);

  useEffect(() => {
    if (!expanded) return;

    const onPointerDown = (event: MouseEvent) => {
      const target = event.target as Node | null;
      if (!target) return;

      if (overflowMenuRef.current && !overflowMenuRef.current.contains(target)) {
        setExpanded(false);
      }
    };

    document.addEventListener("mousedown", onPointerDown);

    return () => {
      document.removeEventListener("mousedown", onPointerDown);
    };
  }, [expanded]);

  return (
    <header className="sticky top-0 z-50 border-b border-[color:var(--color-border)] bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <nav
        className="mx-auto flex max-w-[var(--container-wide)] items-center justify-between gap-4 px-[var(--section-padding-x)] py-3"
        aria-label="Section menu"
      >
        <a href="#" className="flex min-w-0 items-center gap-3 pr-4">
          {config.header?.logoImage ? (
            <img
              src={config.header.logoImage}
              alt={config.header.logoAlt ?? brand}
              className="h-8 w-8 object-contain"
            />
          ) : (
            <span className="inline-flex h-8 w-8 items-center justify-center bg-[color:var(--color-primary)] text-white text-xs font-bold">
              {brand.charAt(0).toUpperCase()}
            </span>
          )}
          <span className="truncate text-[length:var(--text-sm)] font-bold text-[color:var(--color-foreground)]">
            {brand}
          </span>
        </a>

        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle mobile menu"
          className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius-sm)] text-[color:var(--color-foreground)] transition-colors duration-200 hover:bg-slate-100"
        >
          {mobileOpen ? "✕" : "☰"}
        </button>

        <div ref={desktopMenuRef} className="hidden lg:flex items-center justify-end gap-1 pl-4 border-l border-gray-300 min-w-0 flex-1">
          <div className="flex items-center gap-1 text-[length:var(--text-sm)] font-semibold min-w-0">
            {visibleItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="text-xs px-3 py-2 rounded-[var(--radius-sm)] whitespace-nowrap text-[color:var(--color-foreground)] transition-colors duration-200 hover:bg-slate-100"
              >
                {item.label}
              </a>
            ))}
          </div>

          {overflowItems.length > 0 && (
            <div ref={overflowMenuRef} className="relative">
              <button
                type="button"
                onClick={() => setExpanded((v) => !v)}
                aria-label="Expand menu items"
                className="inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius-sm)] text-[color:var(--color-foreground)] transition-colors duration-200 hover:bg-slate-100"
              >
                <span className="block leading-none text-base">...</span>
              </button>

              {expanded && (
                <div className="absolute right-0 mt-2 min-w-[220px] border border-[color:var(--color-border)] bg-white p-2 shadow-[var(--shadow-lg)]">
                  {overflowItems.map((item) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={() => setExpanded(false)}
                      className="block text-xs px-3 py-2 rounded-[var(--radius-sm)] whitespace-nowrap text-[length:var(--text-sm)] font-semibold text-[color:var(--color-foreground)] hover:bg-slate-100"
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </nav>

      {mobileOpen && (
        <div className="lg:hidden border-t border-gray-200 bg-white">
          <div className="mx-auto max-w-[var(--container-wide)] px-[var(--section-padding-x)] py-3">
            <div className="flex flex-col gap-3 text-[length:var(--text-sm)] font-semibold">
              {menuItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileOpen(false)}
                  className="px-3 py-2 rounded-[var(--radius-sm)] whitespace-nowrap text-[color:var(--color-foreground)] transition-colors duration-200 hover:bg-slate-100"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="pointer-events-none invisible absolute -z-10" aria-hidden="true">
        {menuItems.map((item) => (
          <span
            key={`measure-${item.id}`}
            ref={(el) => {
              measureRefs.current[item.id] = el;
            }}
            className="inline-flex px-3 py-2 text-[length:var(--text-sm)] font-semibold whitespace-nowrap"
          >
            {item.label}
          </span>
        ))}
      </div>
    </header>
  );
}
