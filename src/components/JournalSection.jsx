import { ArrowRight, ArrowUpRight } from "lucide-react";

const articles = [
  {
    id: 1,
    category: "E-commerce",
    title: "Behind the scenes of an e-commerce platform migration",
    description:
      "Exploring the complexities, challenges and lessons involved in moving from Magento to Shopify.",
    image: "/public/journal/shopifymigration.png",
    slug: "ecommerce-platform-migration",
  },
  {
    id: 2,
    category: "Software Engineering",
    title: "Building an airline booking application",
    description:
      "Lessons from developing a booking application using Next.js, MongoDB and modern web technologies.",
    image: "/public/journal/airlinebookingapp.png",
    slug: "airline-booking-application",
  },
  {
    id: 3,
    category: "Agriculture",
    title: "Understanding Australian beef production systems",
    description:
      "Exploring breeding, backgrounding, finishing and cattle trading within the Australian beef industry.",
    image: "/public/journal/cattleproduction.png",
    slug: "australian-beef-production",
  },
];

export const JournalSection = () => {
    return (
      <section id="journal" className="py-24 md:py-32 bg-[#f7f5ef]">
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
  
          {/* Article grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {articles.map((article) => (
              <article
                key={article.id}
                className="group flex flex-col"
              >
                {/* Article image */}
                <div className="aspect-[4/3] overflow-hidden rounded-xl mb-6">
                  <img
                    src={article.image}
                    alt={article.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
  
                {/* Category */}
                <p className="text-xs uppercase tracking-[0.15em] text-[#59665e] mb-3">
                  {article.category}
                </p>
  
                {/* Title */}
                <h3 className="text-xl font-semibold text-[#294538] mb-3">
                  {article.title}
                </h3>
  
                {/* Description */}
                <p className="text-[#59665e] leading-relaxed mb-5">
                  {article.description}
                </p>
  
                {/* Article link */}
                <a
                  href={`/journal/${article.slug}`}
                  className="inline-flex items-center gap-2 text-[#294538] font-medium mt-auto"
                >
                  Read article
                  <ArrowUpRight size={16} />
                </a>
              </article>
            ))}
          </div>
  
          {/* Journal button */}
          <div className="flex justify-center mt-14">
            <a
              href="/journal"
              className="inline-flex items-center gap-3 bg-[#294538] text-white px-7 py-3.5 rounded-full hover:bg-[#3d5949] transition-colors"
            >
              Explore the journal
              <ArrowRight size={18} />
            </a>
          </div>
  
        </div>
      </section>
    );
  };