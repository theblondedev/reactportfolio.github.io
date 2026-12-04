import {
    ShoppingBag,
    Code2,
    Sprout,
    Users,
  } from "lucide-react";
  
  import { contactOpportunities } from "../data/contact";
  
  const iconMap = {
    "shopping-bag": ShoppingBag,
    code: Code2,
    sprout: Sprout,
    users: Users,
  };
  
  export const ContactOpportunities = () => {
    return (
      <section className="max-w-6xl mx-auto px-6 py-20">
  
        <div className="max-w-3xl mb-10">
  
          <p className="text-sm uppercase tracking-widest text-[#64856c] mb-4">
            Opportunities & Collaboration
          </p>
  
          <h2 className="text-3xl md:text-4xl font-semibold text-[#294538] mb-5">
            What we could work on together.
          </h2>
  
          <p className="text-lg text-[#59665e] leading-relaxed">
            I'm open to conversations across a range of
            industries, whether you're looking for digital
            expertise, a fresh perspective or someone
            who shares your curiosity.
          </p>
  
        </div>
  
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
  
          {contactOpportunities.map((opportunity) => {
            const Icon = iconMap[opportunity.icon];
  
            return (
              <article
                key={opportunity.id}
                className="bg-[#e7e9dc] rounded-2xl p-8"
              >
  
                {Icon && (
                  <Icon
                    size={30}
                    className="text-[#64856c] mb-5"
                    aria-hidden="true"
                  />
                )}
  
                <h3 className="text-xl font-semibold text-[#294538] mb-3">
                  {opportunity.title}
                </h3>
  
                <p className="text-[#59665e] leading-relaxed">
                  {opportunity.description}
                </p>
  
              </article>
            );
          })}
  
        </div>
  
      </section>
    );
  };