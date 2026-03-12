import type { FooterSectionConfig } from "@/types/sections";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { SmartLink } from "@/components/ui/SmartLink";
import { SmartImage } from "@/components/ui/SmartImage";

interface Props {
  config: FooterSectionConfig;
}

export function FooterSection({ config }: Props) {
  return (
    <SectionContainer
      id={config.id}
      style={{ theme: "dark", spacing: "lg", ...config.style }}
      as="footer"
      visibility={config.visibility}
    >
      <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr_1fr] gap-8 mb-8">
        {/* Brand column */}
        <div>
          {config.logo && (
            <SmartImage
              media={{ ...config.logo, width: config.logo.width ?? 140, height: config.logo.height ?? 40 }}
              className="mb-4"
              sizes="140px"
            />
          )}
          {config.companyName && (
            <p className="text-xl font-bold mb-2">{config.companyName}</p>
          )}
          {config.description && (
            <p className="text-sm opacity-70 max-w-xs">{config.description}</p>
          )}
          {config.social && config.social.length > 0 && (
            <div className="flex gap-4 mt-4">
              {config.social.map((s, i) => (
                <SmartLink
                  key={i}
                  href={s.href}
                  external
                  className="opacity-70 hover:opacity-100 transition-opacity"
                  ariaLabel={`Visit us on ${s.platform}`}
                >
                  {s.icon ?? s.platform}
                </SmartLink>
              ))}
            </div>
          )}
        </div>

        {/* Link columns */}
        {config.columns?.map((col, i) => (
          <nav key={i} aria-label={col.title}>
            <h4 className="font-semibold mb-3 text-sm uppercase tracking-wider opacity-60">
              {col.title}
            </h4>
            <ul className="space-y-2">
              {col.links.map((link, j) => (
                <li key={j}>
                  <SmartLink
                    href={link.href}
                    external={link.external}
                    className="text-sm opacity-70 hover:opacity-100 transition-opacity"
                  >
                    {link.label}
                  </SmartLink>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      {config.copyright && (
        <div className="border-t border-white/10 pt-6 text-center">
          <p className="text-xs opacity-50">{config.copyright}</p>
        </div>
      )}
    </SectionContainer>
  );
}
