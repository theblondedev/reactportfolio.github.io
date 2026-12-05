import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { ArticleCard } from "./ArticleCard";
import { useArticles } from "../hooks/useArticles";

export const JournalSection = () => {
  const { articles, loading, error } = useArticles();

  const featuredArticles = articles
    .filter((article) => article.featured)
    .slice(0, 3);

  return (
    <section
      id="journal"
      className="py-24 md:py-32 bg-[#f7f5ef]"
    >
      <div className="container max-w-6xl mx-auto px-6">

        {/* Section heading */}
        <div className="max-w-2xl mb-12">

          <p className="text-sm uppercase tracking-[0.2em] text-[#294538] mb-4">
            The Journal
          </p>

          <h2 className="text-3xl md:text-5xl font-semibold text-[#294538] mb-5">
            Notes from my journey.
          </h2>

          <p className="text-lg text-[#59665e] leading-relaxed">
            Sharing insights, experiences and lessons across
            business, software engineering and agriculture.
          </p>

        </div>

        {/* Loading state */}
        {loading ? (

          <div
            role="status"
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            <span className="sr-only">
              Loading journal articles...
            </span>

            {[1, 2, 3].map((item) => (
              <div key={item} className="animate-pulse">

                <div className="aspect-[4/3] bg-[#e7e9dc] rounded-xl mb-6" />

                <div className="h-3 w-24 bg-[#e7e9dc] rounded mb-4" />

                <div className="h-6 w-full bg-[#e7e9dc] rounded mb-3" />

                <div className="h-6 w-3/4 bg-[#e7e9dc] rounded mb-4" />

                <div className="h-4 w-full bg-[#e7e9dc] rounded mb-2" />

                <div className="h-4 w-2/3 bg-[#e7e9dc] rounded" />

              </div>
            ))}
          </div>

        ) : error ? (

          /* Error state */
          <div className="bg-[#e7e9dc] rounded-2xl p-10 md:p-14 text-center">

            <h3 className="text-2xl font-semibold text-[#294538] mb-4">
              Temporarily unavailable.
            </h3>

            <p className="text-[#59665e] max-w-lg mx-auto leading-relaxed">
              Journal articles are currently unavailable.
              Please check back shortly.
            </p>

          </div>

        ) : featuredArticles.length > 0 ? (

          /* Featured articles */
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

            {featuredArticles.map((article) => (
              <ArticleCard
                key={article.id}
                article={article}
              />
            ))}

          </div>

        ) : (

          /* Empty state */
          <div className="bg-[#e7e9dc] rounded-2xl p-10 md:p-14 text-center">

            <h3 className="text-2xl font-semibold text-[#294538] mb-4">
              A new chapter is coming.
            </h3>

            <p className="text-[#59665e] max-w-lg mx-auto leading-relaxed">
              I'm currently putting together a collection of
              thoughts, experiences and lessons to share here.
              More to come soon.
            </p>

          </div>

        )}

        {/* Journal button */}
        <div className="flex justify-center mt-14">

          <Link
            to="/journal"
            className="inline-flex items-center gap-3 bg-[#294538] text-white px-7 py-3.5 rounded-full hover:bg-[#3d5949] transition-colors"
          >
            Explore the journal
            <ArrowRight size={18} />
          </Link>

        </div>

      </div>
    </section>
  );
};