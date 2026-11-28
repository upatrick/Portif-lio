import { Helmet } from "react-helmet-async";
import { useTranslation } from "react-i18next";

interface SEOProps {
  title?: string;
  description?: string;
  image?: string;
  url?: string;
  type?: "website" | "article";
  keywords?: string[];
  author?: string;
  publishedTime?: string;
  modifiedTime?: string;
}

export default function SEO({
  title,
  description,
  image = "/sparkles-gradient.svg",
  url = "https://patrickdutra.com",
  type = "website",
  keywords = [
    "desenvolvedor",
    "fullstack",
    "react",
    "typescript",
    "javascript",
    "web",
    "portfolio",
  ],
  author = "Patrick Dutra",
  publishedTime,
  modifiedTime,
}: SEOProps) {
  const { t } = useTranslation();
  const pageTitle = title ?? t("seo.title");
  const pageDescription = description ?? t("seo.description");
  const siteName = t("seo.siteName");

  return (
    <Helmet>
      {/* Basic meta tags */}
      <title>{pageTitle}</title>
      <meta name="description" content={pageDescription} />
      <meta name="keywords" content={keywords.join(", ")} />
      <meta name="author" content={author} />
      <link rel="canonical" href={url} />

      {/* Open Graph */}
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={pageDescription} />
      <meta property="og:image" content={image} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={siteName} />

      {/* Article specific */}
      {type === "article" && publishedTime && (
        <meta property="article:published_time" content={publishedTime} />
      )}
      {type === "article" && modifiedTime && (
        <meta property="article:modified_time" content={modifiedTime} />
      )}

      {/* Additional meta tags */}
      <meta name="robots" content="index, follow" />
      <meta name="language" content={t("seo.language")} />
      <meta name="revisit-after" content="7 days" />
      <meta name="theme-color" content="#000000" />

      {/* Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: author,
          url: url,
          image: image,
          description: pageDescription,
          sameAs: [
            "https://github.com/upatrick",
            "https://www.linkedin.com/feed/update/urn:li:activity:7027077877246377984",
          ],
          knowsAbout: keywords,
          hasOccupation: {
            "@type": "Occupation",
            name: t("seo.occupation"),
            occupationLocation: {
              "@type": "City",
              name: "São Paulo",
              addressCountry: "BR",
            },
          },
        })}
      </script>
    </Helmet>
  );
}
