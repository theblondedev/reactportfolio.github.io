import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

export const FeaturedProject = ({ project }) => {
  return (
    <article className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-14 items-center">

      {/* Featured project image */}
      <figure>

        <Link
          to={`/projects/${project.slug}`}
          className="group block aspect-[4/3] rounded-2xl overflow-hidden bg-[#e7e9dc]"
        >
          <img
            src={project.image}
            alt={project.imageCaption || project.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </Link>

        {project.imageCaption && (
          <figcaption className="text-xs text-[#59665e] mt-3">
            {project.imageCaption}
          </figcaption>
        )}

      </figure>

      {/* Featured project details */}
      <div className="space-y-6">

        <p className="text-xs uppercase tracking-[0.2em] text-[#59665e]">
          Featured case study
        </p>

        <span className="inline-flex bg-[#e2e9e0] text-[#294538] text-xs px-4 py-2 rounded-full">
          {project.type}
        </span>

        <h2 className="text-3xl md:text-4xl font-semibold text-[#294538] leading-tight">
          {project.title}
        </h2>

        <p className="text-lg text-[#59665e] leading-relaxed">
          {project.description}
        </p>

        {/* Technology tags */}
        <div className="flex flex-wrap gap-2">

          {project.tags?.map((tag) => (
            <span
              key={tag}
              className="text-xs px-3 py-1.5 rounded-full border border-[#294538]/15 text-[#294538]"
            >
              {tag}
            </span>
          ))}

        </div>

        <Link
          to={`/projects/${project.slug}`}
          className="inline-flex items-center gap-3 bg-[#294538] text-white px-6 py-3 rounded-full hover:bg-[#3d5949] transition-colors"
        >
          View case study
          <ArrowUpRight size={18} />
        </Link>

      </div>

    </article>
  );
};