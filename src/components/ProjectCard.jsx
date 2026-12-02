import { ArrowUpRight, Github } from "lucide-react";
import { Link } from "react-router-dom";

export const ProjectCard = ({ project }) => {
  return (
    <article className="group flex flex-col h-full">

      {/* Project image */}
      <figure>

        <Link
          to={`/projects/${project.slug}`}
          className="block aspect-[4/3] overflow-hidden rounded-2xl bg-[#e7e9dc]"
        >
          <img
            src={project.image}
            alt={project.imageCaption || project.title}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </Link>

        {project.imageCaption && (
          <figcaption className="text-xs text-[#59665e] mt-2">
            {project.imageCaption}
          </figcaption>
        )}

      </figure>

      {/* Project information */}
      <div className="flex flex-col flex-1 pt-6">

        {/* Project classification */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">

          <p className="text-xs uppercase tracking-[0.15em] text-[#59665e]">
            {project.type}
          </p>

          {project.status === "in-progress" && (
            <span className="text-xs bg-[#ece4d7] text-[#806b48] px-3 py-1 rounded-full">
              In progress
            </span>
          )}

        </div>

        {/* Project title */}
        <Link to={`/projects/${project.slug}`}>

          <h3 className="text-2xl font-semibold text-[#294538] leading-snug mb-4 group-hover:underline underline-offset-4">
            {project.title}
          </h3>

        </Link>

        {/* Description */}
        <p className="text-[#59665e] leading-relaxed mb-5">
          {project.description}
        </p>

        {/* Technology tags */}
        <div className="flex flex-wrap gap-2 mb-8">

          {project.tags?.map((tag) => (
            <span
              key={tag}
              className="text-xs px-3 py-1.5 rounded-full border border-[#294538]/15 bg-[#e2e9e0] text-[#294538]"
            >
              {tag}
            </span>
          ))}

        </div>

        {/* Project links */}
        <div className="flex flex-wrap items-center gap-5 mt-auto">

          <Link
            to={`/projects/${project.slug}`}
            className="inline-flex items-center gap-2 text-[#294538] font-medium hover:underline underline-offset-4"
          >
            View project
            <ArrowUpRight size={17} />
          </Link>

          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-[#59665e] hover:text-[#294538]"
            >
              Live demo
              <ArrowUpRight size={15} />
            </a>
          )}

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-[#59665e] hover:text-[#294538]"
            >
              <Github size={17} />
              Source code
            </a>
          )}

        </div>

      </div>

    </article>
  );
};