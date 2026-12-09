import { Helmet } from "react-helmet-async";

export const SEO = ({
  title,
  description = "Exploring the intersection of e-commerce, software engineering and agriculture. Discover my projects, professional experience and continuous learning.",
  path = "/",
  image = "/images/og-image.png",
  type = "website",
  author,
  publishedAt,
  noIndex = false,
  

}) => {
  const siteName = "Sarsha Paris";
  const siteUrl = "https://sarshaparisdigital.tech";

  const pageTitle = title
    ? `${title} | ${siteName}`
    : "Sarsha Paris | Digital, Business & Agriculture";

  const canonicalUrl = new URL(path, siteUrl).href;
  const imageUrl = image
    ? new URL(image = "/images/og-image.png", siteUrl).href
    : null;
    const shouldNoIndex =
    noIndex || import.meta.env.VITE_NOINDEX === "true";
  return (
    <Helmet>
      {/* Primary SEO */}
      <title>{pageTitle}</title>
      <meta name="description" content={description} />
      {shouldNoIndex ? (
  <meta name="robots" content="noindex, follow" />
) : (
  <link rel="canonical" href={canonicalUrl} />
)}
      {/* Open Graph */}
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={siteName} />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:locale" content="en_AU" />

      {imageUrl && (
        <meta property="og:image" content={imageUrl} />
      )}

      {/* Social sharing */}
      <meta
        name="twitter:card"
        content={imageUrl ? "summary_large_image" : "summary"}
      />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={description} />

      {imageUrl && (
        <meta name="twitter:image" content={imageUrl} />
      )}
        {/* Article metadata */}
        {author && (
        <meta name="author" content={author} />
        )}

        {type === "article" && publishedAt && (
        <meta
            property="article:published_time"
            content={publishedAt}
        />
        )}
      

    </Helmet>
  );
};