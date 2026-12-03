import {
    ShoppingBag,
    Code2,
    Sprout,
  } from "lucide-react";
  
  const iconMap = {
    "shopping-bag": ShoppingBag,
    code: Code2,
    sprout: Sprout,
  };
  
  export const AboutInterestCard = ({ interest }) => {
    const Icon = iconMap[interest.icon];
  
    return (
      <article
        style={{ backgroundColor: interest.background }}
        className="rounded-2xl p-7 md:p-9 border border-[#294538]/5 h-full flex flex-col"
      >
        {Icon && (
          <Icon
            size={32}
            className="text-[#64856c] mb-6"
            aria-hidden="true"
          />
        )}
  
        <h3 className="text-2xl font-semibold text-[#294538] mb-5">
          {interest.title}
        </h3>
  
        <p className="text-[#59665e] leading-relaxed whitespace-pre-line mb-8">
          {interest.description}
        </p>
  
        <div className="flex flex-wrap gap-2 mt-auto">
          {interest.topics.map((topic) => (
            <span
              key={topic}
              className="text-xs text-[#294538] bg-[#294538]/5 rounded-full px-3 py-1.5"
            >
              {topic}
            </span>
          ))}
        </div>
      </article>
    );
  };