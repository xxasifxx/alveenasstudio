import React from "react";
import { Helmet } from "react-helmet-async";

const SITE_ORIGIN = "https://photo-studio.online";
const DEFAULT_OG = `${SITE_ORIGIN}/og-image.jpg`;

export interface SEOProps {
  title: string;
  description: string;
  /** Path-only canonical, e.g. "/lahore-wedding-photographer". Defaults to current location. */
  canonical?: string;
  ogImage?: string;
  noindex?: boolean;
  keywords?: string;
  /** Optional extra JSON-LD nodes to embed. */
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
  /** Optional simple breadcrumb list: [{name, path}] */
  breadcrumbs?: { name: string; path: string }[];
}

const buildBreadcrumbLd = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, idx) => ({
    "@type": "ListItem",
    position: idx + 1,
    name: item.name,
    item: `${SITE_ORIGIN}${item.path}`,
  })),
});

const SEO: React.FC<SEOProps> = ({
  title,
  description,
  canonical,
  ogImage = DEFAULT_OG,
  noindex = false,
  keywords,
  jsonLd,
  breadcrumbs,
}) => {
  const path = canonical
    ? canonical.startsWith("http")
      ? canonical
      : `${SITE_ORIGIN}${canonical}`
    : typeof window !== "undefined"
      ? `${SITE_ORIGIN}${window.location.pathname}`
      : SITE_ORIGIN;

  const ldBlocks: Record<string, unknown>[] = [];
  if (jsonLd) {
    if (Array.isArray(jsonLd)) ldBlocks.push(...jsonLd);
    else ldBlocks.push(jsonLd);
  }
  if (breadcrumbs && breadcrumbs.length) ldBlocks.push(buildBreadcrumbLd(breadcrumbs));

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      {keywords ? <meta name="keywords" content={keywords} /> : null}
      <link rel="canonical" href={path} />
      <meta name="robots" content={noindex ? "noindex, nofollow" : "index, follow"} />

      <meta property="og:type" content="website" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={path} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:site_name" content="Photo Studio" />
      <meta property="og:locale" content="en_US" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />

      {ldBlocks.map((block, i) => (
        <script key={i} type="application/ld+json">{JSON.stringify(block)}</script>
      ))}
    </Helmet>
  );
};

export default SEO;