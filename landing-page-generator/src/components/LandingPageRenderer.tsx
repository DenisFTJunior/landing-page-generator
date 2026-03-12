import type { LandingPageConfig } from "@/types/sections";
import { renderSection } from "@/components/sections";
import { JsonLd } from "@/components/seo/JsonLd";
import { CalculatorSection } from "@/components/sections/CalculatorSection";
import { HeaderMenu } from "@/components/ui/HeaderMenu";

interface Props {
  config: LandingPageConfig;
}

export function LandingPageRenderer({ config }: Props) {
  return (
    <>
      {config.seo.structuredData && (
        <JsonLd data={config.seo.structuredData} />
      )}
      <HeaderMenu config={config} />
      <main>
        {config.sections.map((section, index) => {
          const rendered = renderSection(section, index);

          if (section.id === "calculator") {
            return (
              <div key={section.id}>
                {rendered}
                <CalculatorSection />
              </div>
            );
          }

          return rendered;
        })}
      </main>
    </>
  );
}
