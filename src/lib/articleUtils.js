// Calculate estimated reading time
export const getReadingTime = (article) => {
    const text = (article.content ?? [])
      .map((section) =>
        [
          section.heading,
          ...section.paragraphs,
        ].join(" ")
      )
      .join(" ")
      .trim();
  
    if (!text) return 0;
  
    const wordCount = text.split(/\s+/).length;
  
    const wordsPerMinute = 200;
  
    return Math.ceil(wordCount / wordsPerMinute);
  };
  
  
  // Format publication date
  export const formatDate = (date) => {
    if (!date) return null;
  
    return new Date(date).toLocaleDateString("en-AU", {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "UTC",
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