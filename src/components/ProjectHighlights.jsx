import {
    MapPin,
    Users,
    Plane,
    Clock,
    Database,
    Layers,
    Globe,
    Code,
    TrendingUp,
    BarChart3,
  } from "lucide-react";
  
  const iconMap = {
    "map-pin": MapPin,
    users: Users,
    plane: Plane,
    clock: Clock,
    database: Database,
    layers: Layers,
    globe: Globe,
    code: Code,
    "trending-up": TrendingUp,
    "bar-chart": BarChart3,
  };
  
  export const ProjectHighlights = ({ highlights }) => {
    if (!highlights?.length) {
      return null;
    }
  
    return (
      <section className="mb-16">
  
        {/* Section heading */}
        <h2 className="text-2xl md:text-3xl font-semibold text-[#294538] mb-6">
          The project at a glance.
        </h2>
  
        {/* Highlights grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
  
          {highlights.map((highlight) => {
            const Icon = iconMap[highlight.icon];
  
            return (
              <div
                key={highlight.label}
                className="bg-[#e2e9e0] rounded-xl p-6 text-center"
              >
  
                {/* Highlight icon */}
                {Icon && (
                  <Icon
                    size={26}
                    className="text-[#64856c] mx-auto mb-4"
                    aria-hidden="true"
                  />
                )}
  
                {/* Highlight value */}
                <p className="text-3xl md:text-4xl font-semibold text-[#294538] mb-2">
                  {highlight.value}
                </p>
  
                {/* Highlight label */}
                <p className="text-sm text-[#59665e]">
                  {highlight.label}
                </p>
  
              </div>
            );
          })}
  
        </div>
  
      </section>
    );
  };