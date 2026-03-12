import type { Metadata } from "next";
import { getConfigByRoute } from "@/lib/config-registry";
import { LandingPageRenderer } from "@/components/LandingPageRenderer";

const config = getConfigByRoute("/")!;

export function generateMetadata(): Metadata {
  const { seo } = config;

  return {
    title: seo.title,
    description: seo.description,
    ...(seo.canonical && {
      alternates: { canonical: seo.canonical },
    }),
    openGraph: seo.openGraph
      ? {
          title: seo.openGraph.title ?? seo.title,
          description: seo.openGraph.description ?? seo.description,
          ...(seo.openGraph.image && {
            images: [{ url: seo.openGraph.image }],
          }),
          url: seo.openGraph.url,
          siteName: seo.openGraph.siteName,
          type: (seo.openGraph.type as "website") ?? "website",
        }
      : undefined,
    twitter: seo.twitter
      ? {
          card: seo.twitter.card ?? "summary_large_image",
          site: seo.twitter.site,
          creator: seo.twitter.creator,
        }
      : undefined,
  };
}

export default function HomePage() {
  return <LandingPageRenderer config={config} />;
}
