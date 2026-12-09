import { useState } from "react";
import { ArticleCard } from "../components/ArticleCard";
import { useArticles } from "../hooks/useArticles";
import { useCategories } from "../hooks/useCategories";
import { SEO } from "../components/SEO";


export const Journal = () => {
  const [activeCategory, setActiveCategory] =
    useState("All articles");

  const { articles, loading, error } = useArticles();
  const {
    categories: cmsCategories,
    loading: categoriesLoading,
    error: categoriesError,
  } = useCategories();
  
  const categories = [
    "All articles",
    ...cmsCategories.map((category) => category.title),
  ];



  const filteredArticles =
    activeCategory === "All articles"
      ? articles
      : articles.filter(
          (article) => article.category === activeCategory
        );

        const journalSEO = (
          <SEO
            title="Journal | Business, Technology & Agriculture"
            description="Explore insights, experiences and lessons across e-commerce, software engineering, agriculture and AgTech as I share my continuous learning journey."
            path="/journal"
          />
        ); 

if (loading || categoriesLoading) {
    return (
      <section className="min-h-screen bg-[#f7f5ef] pt-40 pb-24 text-center">
             {journalSEO}

        <p className="text-[#59665e]">
          Loading journal articles...
        </p>
      </section>
    );
  }

  if (error || categoriesError) {
    return (
      <section className="min-h-screen bg-[#f7f5ef] pt-40 pb-24 text-center">
             {journalSEO}

       
        <h2 className="text-2xl font-semibold text-[#294538] mb-4">
          Something went wrong.
        </h2>

        <p className="text-[#59665e]">
          Unable to load journal articles.
          Please try again shortly.
        </p>

        <button
          onClick={() => window.location.reload()}
          className="mt-6 text-[#294538] underline"
        >
          Try again
        </button>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-[#f7f5ef] pt-40 pb-24">
      {journalSEO}

      <div className="container max-w-6xl mx-auto px-6">

        {/* Page introduction */}
        <div className="max-w-3xl mx-auto text-center mb-14">

          <p className="text-sm uppercase tracking-[0.2em] text-[#294538] mb-5">
            The Journal
          </p>

          <h1 className="text-4xl md:text-6xl font-semibold text-[#294538] leading-tight mb-6">
            Always learning.
            <br />
            Always curious.
          </h1>

          <p className="text-lg text-[#59665e] leading-relaxed">
            A collection of thoughts, experiences and
            lessons from my journey through business,
            technology and agriculture.
          </p>

        </div>

        {/* Category filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">

          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              aria-pressed={activeCategory === category}
              className={`px-5 py-2.5 rounded-full text-sm
                font-medium border transition-colors duration-200
                ${
                  activeCategory === category
                    ? "bg-[#294538] text-white border-[#294538]"
                    : "border-[#294538]/20 text-[#294538] hover:bg-[#e2e9e0]"
                }`}
            >
              {category}
            </button>
          ))}

        </div>

        {/* Article count */}
        <div className="border-t border-[#294538]/15 pt-6 mb-8">

          <p className="text-sm text-[#59665e]">
            {filteredArticles.length}{" "}
            {filteredArticles.length === 1
              ? "article"
              : "articles"}
          </p>

        </div>

        {/* Article grid */}
        {filteredArticles.length > 0 ? (

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">

            {filteredArticles.map((article) => (
              <ArticleCard
                key={article.id}
                article={article}
              />
            ))}

          </div>

        ) : (

          <div className="text-center py-20">

            <h2 className="text-2xl font-semibold text-[#294538] mb-4">
              More to come.
            </h2>

            <p className="text-[#59665e] mb-6">
              I'm still exploring this topic.
              New articles will be added along the way.
            </p>

            <button
              onClick={() => setActiveCategory("All articles")}
              className="text-[#294538] font-medium underline underline-offset-4"
            >
              Explore all articles
            </button>

          </div>

        )}

      </div>

    </section>
  );
};