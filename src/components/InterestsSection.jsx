
import { ArrowUpRight } from "lucide-react";

const interests = [
    {
        number: "01",
        title: "E-commerce & Digital Business",
        description:
          "Managing and growing digital experiences through e-commerce platforms, website operations, integrations and digital strategy.",
        tags: ["Shopify", "Adobe Commerce", "Digital Strategy"],
        className: "bg-[#e2e9e0]",
      },
      {
        number: "02",
        title: "Technology & Software",
        description:
          "Exploring software engineering, application development and building practical digital solutions.",
        tags: ["React", "Next.js", "APIs & Data"],
        className: "bg-white",
      },
      {
        number: "03",
        title: "Agriculture & Livestock",
        description:
          "Developing my knowledge of cattle production, livestock management, animal science and agribusiness.",
        tags: ["Beef Cattle", "Livestock", "Agribusiness"],
        className: "bg-[#e7e9dc]",
      },
      {
        number: "04",
        title: "AgTech & Innovation",
        description:
          "Exploring how technology, software and data can support agricultural businesses and modern livestock operations.",
        tags: ["AgTech", "Farm Data", "Innovation"],
        className: "bg-[#ece4d7]",
      },
];

export const InterestsSection = () => {
  return (
    <section id="interests" className="py-24 md:py-32 bg-background">
      <div className="container max-w-6xl mx-auto px-6">

        <div className="max-w-2xl mb-14">
          <p className="text-sm uppercase tracking-[0.2em] text-primary mb-4">
            What I'm interested in
          </p>

          <h2 className="text-3xl md:text-5xl font-semibold text-foreground leading-tight mb-5">
            Different industries.
            <br />
            <span className="text-primary">
              Connected by curiosity.
            </span>
          </h2>

          <p className="text-muted-foreground text-lg leading-relaxed">
            My experience, education and interests span digital
            business, software engineering and agriculture.
            Here's where those worlds come together.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {interests.map((interest) => (
            <article
            key={interest.number}
            className={`group relative flex flex-col p-6 md:p-8 rounded-2xl border border-border hover:shadow-lg hover:-translate-y-1 transition-all duration-300 ${interest.className}`}
          >
              <div className="flex justify-between items-start mb-6">
                <span className="text-sm tracking-widest text-muted-foreground">
                  {interest.number}
                </span>

                <ArrowUpRight
                  size={20}
                  className="text-primary transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </div>

              <h3 className="text-xl md:text-2xl font-semibold text-[#294538]mb-4">
                {interest.title}
              </h3>

              <p className="text-[#59665e] leading-relaxed max-w-xl mb-7">
                {interest.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-auto">
  {interest.tags.map((tag) => (
    <span
      key={tag}
      className="text-xs px-3 py-1.5 rounded-full bg-white/50 border border-[#294538]/15 text-[#294538]"
    >
      {tag}
    </span>
  ))}
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
};
