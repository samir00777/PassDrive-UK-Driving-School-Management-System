import { Helmet } from "react-helmet-async";

interface SeoHeadProps {
  title: string;
  description: string;
  path?: string;
  structuredData?: Record<string, unknown>;
}

const BASE_SITE_URL = "https://www.passdrive-uk.co.uk";

export function SeoHead({ title, description, path = "/", structuredData }: SeoHeadProps) {
  const fullTitle = title.includes("PassDrive UK") ? title : `${title} | PassDrive UK`;
  const canonicalUrl = `${BASE_SITE_URL}${path === "/" ? "" : path}`;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <link rel="canonical" href={canonicalUrl} />
      {structuredData && (
        <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
      )}
    </Helmet>
  );
}
