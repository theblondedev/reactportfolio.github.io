import { ArrowUpRight, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import {
  getReadingTime,
  formatDate,
} from "../lib/articleUtils";

export const ArticleCard = ({ article }) => {
  const readingTime = getReadingTime(article);
  const publishedDate = formatDate(article.publishedAt);
  const isDraft = article.status === "draft";

  return (
    <article className="group flex flex-col h-full">

      {/* Article image */}
      <Link
        to={`/journal/${article.slug}`}
        className="block aspect-[4/3] overflow-hidden rounded-xl bg-[#e7e9dc]"
      >
        <img
          src={article.image}
          alt={article.imageAlt || article.title}          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </Link>

      {/* Article details */}
      <div className="flex flex-col flex-1 pt-6">

        {/* Category and draft status */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">

          <p className="text-xs uppercase tracking-[0.15em] text-[#59665e]">
            {article.category}
          </p>

          {import.meta.env.DEV && isDraft && (
            <span className="text-xs font-medium bg-[#ece4d7] text-[#806b48] px-3 py-1 rounded-full">
              Draft
            </span>
          )}

        </div>

        {/* Article title */}
        <Link to={`/journal/${article.slug}`}>
          <h3 className="text-xl font-semibold text-[#294538] leading-snug mb-3 group-hover:underline underline-offset-4">
            {article.title}
          </h3>
        </Link>

        {/* Article metadata */}
        {(publishedDate || readingTime > 0) && (
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-[#59665e] mb-4">

            {publishedDate && (
              <time dateTime={article.publishedAt}>
                {publishedDate}
              </time>
            )}

            {publishedDate && readingTime > 0 && (
              <span aria-hidden="true">·</span>
            )}

            {readingTime > 0 && (
              <span className="inline-flex items-center gap-1.5">
                <Clock size={14} />
                {readingTime} min read
              </span>
            )}

          </div>
        )}

        {/* Description */}
        <p className="text-[#59665e] leading-relaxed mb-6">
          {article.description}
        </p>

        {/* Article link */}
        <Link
          to={`/journal/${article.slug}`}
          className="mt-auto inline-flex items-center gap-2 text-[#294538] font-medium hover:underline underline-offset-4"
        >
          Read article
          <ArrowUpRight size={17} />
        </Link>

      </div>
    </article>
  );
};