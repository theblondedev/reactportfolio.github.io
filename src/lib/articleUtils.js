// Extract plain text from article content
export const getArticleText = (article) => {
  return (article.content ?? [])
    .map((section) => {
      // Sanity Portable Text content
      if (section._type === "block") {
        return (section.children ?? [])
          .map((child) => child.text ?? "")
          .join("");
      }

      // Original hardcoded article content
      return [
        section.heading ?? "",
        ...(section.paragraphs ?? []),
      ].join(" ");
    })
    .join(" ")
    .trim();
};


// Calculate estimated reading time
export const getReadingTime = (article) => {
  const text = getArticleText(article);

  if (!text) return 0;

  const wordCount = text.split(/\s+/).length;
  const wordsPerMinute = 200;

  return Math.ceil(wordCount / wordsPerMinute);
};


// Format publication date
export const formatDate = (date) => {
  if (!date) return null;

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return null;
  }

  return parsedDate.toLocaleDateString("en-AU", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Australia/Brisbane",
  });
};


// Filter and sort articles
export const getVisibleArticles = (articles) => {
  return articles
    .filter(
      (article) =>
        import.meta.env.DEV ||
        article.status === "published"
    )
    .sort(
      (a, b) =>
        (Date.parse(b.publishedAt) || 0) -
        (Date.parse(a.publishedAt) || 0)
    );
};