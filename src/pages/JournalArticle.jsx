import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Clock } from "lucide-react";

import { useArticles } from "../hooks/useArticles";
import { ArticleContent } from "../components/ArticleContent";
import { ArticleCard } from "../components/ArticleCard";
import { NotFound } from "./NotFound";
import { SEO } from "../components/SEO";

import {
    getReadingTime,
    formatDate,
  } from "../lib/articleUtils";

  export const JournalArticle = () => {
    const { slug } = useParams();
  
    const { articles, loading, error } = useArticles();
  
    if (loading) {
      return (
        <section className="min-h-screen bg-[#f7f5ef] pt-40 pb-24 text-center">
          <p className="text-[#59665e]">
            Loading article...
          </p>
        </section>
      );
    }
  
    if (error) {
      return (
        <section className="min-h-screen bg-[#f7f5ef] pt-40 pb-24 text-center">
          <h2 className="text-2xl font-semibold text-[#294538] mb-4">
            Unable to load article.
          </h2>
  
          <Link
            to="/journal"
            className="text-[#294538] underline"
          >
            Back to journal
          </Link>
        </section>
      );
    }
  
    // Find the requested article
    const article = articles.find(
      (item) => item.slug === slug
    );
  
    if (!article) {
      return <NotFound />;
    }
  
    // Article metadata
    const readingTime = getReadingTime(article);
    const publishedDate = formatDate(article.publishedAt);
  
    // Find related articles
    const relatedArticles = articles
      .filter((item) => item.id !== article.id)
      .sort(
        (a, b) =>
          Number(b.category === article.category) -
          Number(a.category === article.category)
      )
      .slice(0, 2);

  return (
    <div className="bg-[#f7f5ef] pt-32 md:pt-40 pb-24">
 <SEO
      title={article.title}
      description={article.description}
      path={`/journal/${article.slug}`}
      image={article.image}
      type="article"
      author="Sarsha Paris"
      publishedAt={article.publishedAt}
    />


      <div className="container max-w-6xl mx-auto px-6">

        {/* Back navigation */}
        <Link
          to="/journal"
          className="inline-flex items-center gap-2 text-[#59665e] hover:text-[#294538] transition-colors mb-12"
        >
          <ArrowLeft size={18} />
          Back to journal
        </Link>

        <article>

          {/* Article header */}
          <header className="max-w-4xl mx-auto text-center mb-12">

            <p className="text-sm uppercase tracking-[0.2em] text-[#59665e] mb-6">
              {article.category}
            </p>

            <h1 className="text-4xl md:text-6xl font-semibold text-[#294538] leading-tight mb-6">
              {article.title}
            </h1>

            <p className="text-lg md:text-xl text-[#59665e] leading-relaxed max-w-3xl mx-auto mb-8">
              {article.description}
            </p>

           {/* Article metadata */}
<div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm text-[#59665e]">

<span className="font-medium">
  By Sarsha Paris
</span>

{publishedDate && (
  <>
    <span aria-hidden="true">·</span>

    <time dateTime={article.publishedAt}>
      {publishedDate}
    </time>
  </>
)}

{readingTime > 0 && (
  <>
    <span aria-hidden="true">·</span>

    <span className="inline-flex items-center gap-1.5">
      <Clock size={15} />
      {readingTime} min read
    </span>
  </>
)}

</div>

          </header>

          {/* Cover image */}
          <div className="aspect-[16/9] rounded-2xl overflow-hidden bg-[#e7e9dc] mb-16">

            <img
              src={article.image}
              alt={article.imageAlt || article.title}              className="w-full h-full object-cover"
            />

          </div>

          {/* Article content */}
          <div className="max-w-3xl mx-auto">

          <ArticleContent content={article.content} />

            {/* Article tags */}
            <div className="flex flex-wrap gap-3 mt-12">

              {article.tags?.map((tag) => (
                <span
                  key={tag}
                  className="bg-[#e2e9e0] text-[#294538] text-sm px-4 py-2 rounded-full"
                >
                  {tag}
                </span>
              ))}

            </div>

            {/* Author information */}
            <div className="border-t border-[#294538]/15 mt-12 pt-10">

              <p className="text-xs uppercase tracking-[0.2em] text-[#59665e] mb-3">
                About the author
              </p>

              <h3 className="text-xl font-semibold text-[#294538] mb-3">
                Sarsha Paris
              </h3>

              <p className="text-[#59665e] leading-relaxed mb-5">
                An e-commerce and digital professional
                exploring software engineering, agriculture
                and the opportunities that exist where
                business and technology meet.
              </p>

              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-[#294538] font-medium hover:underline underline-offset-4"
              >
                More about me
                <ArrowRight size={17} />
              </Link>

            </div>

          </div>

        </article>

        {/* Related articles */}
        {relatedArticles.length > 0 && (

          <section className="border-t border-[#294538]/15 mt-20 pt-16">

            <p className="text-sm uppercase tracking-[0.2em] text-[#59665e] mb-4">
              From the journal
            </p>

            <h2 className="text-3xl md:text-4xl font-semibold text-[#294538] mb-10">
              Continue exploring.
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

              {relatedArticles.map((item) => (
                <ArticleCard
                  key={item.id}
                  article={item}
                />
              ))}

            </div>

            <div className="mt-12">

              <Link
                to="/journal"
                className="inline-flex items-center gap-2 bg-[#294538] text-white px-6 py-3 rounded-full hover:bg-[#3d5949] transition-colors"
              >
                Explore all articles
                <ArrowRight size={18} />
              </Link>

            </div>

          </section>

        )}

      </div>

    </div>
  );
};