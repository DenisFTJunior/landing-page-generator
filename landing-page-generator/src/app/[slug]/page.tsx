import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getConfigByRoute, getAllConfigs } from "@/lib/config-registry";
import { LandingPageRenderer } from "@/components/LandingPageRenderer";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const configs = getAllConfigs();
  return configs
    .filter((c) => c.route !== "/")
    .map((c) => ({
      slug: c.route.replace(/^\//, ""),
    }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const config = getConfigByRoute(`/${slug}`);
  if (!config) return {};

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

export default async function SlugPage({ params }: PageProps) {
  const { slug } = await params;
  const config = getConfigByRoute(`/${slug}`);

  if (!config) {
    notFound();
  }

  return <LandingPageRenderer config={config} />;
}
