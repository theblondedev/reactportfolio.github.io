import { ArrowRight, ArrowUpRight, Github } from "lucide-react";
import { Link } from "react-router-dom";
import { projects } from "../data/projects";

export const ProjectsSection = () => {
  const featuredProjects = projects
    .filter((project) => project.featured)
    .slice(0, 3);

  return (

    <section
      id="projects"
      className="py-24 md:py-32 bg-white"
    >
      <div className="container max-w-6xl mx-auto px-6">

        {/* Section heading */}
        <div className="max-w-2xl mb-16">
          <p className="text-sm uppercase tracking-[0.2em] text-[#294538] mb-4">
            Selected Work
          </p>

          <h2 className="text-3xl md:text-5xl font-semibold text-[#294538] mb-5">
            From ideas to implementation.
          </h2>

          <p className="text-lg text-[#59665e] leading-relaxed">
            A collection of professional projects, software
            applications and practical digital solutions.
          </p>
        </div>

        {/* Projects */}
        <div className="space-y-16 md:space-y-24">
        {featuredProjects.map((project, index) => (            <article
              key={project.id}
              className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-14 items-center"
            >

              {/* Project image */}
            {/* Project image */}
<figure
  className={index % 2 !== 0 ? "md:order-2" : ""}
>
  <div className="group aspect-[4/3] overflow-hidden rounded-2xl bg-[#f7f5ef]">

    <img
      src={project.image}
      alt={project.imageCaption || project.title}
      loading="lazy"
      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
    />

  </div>

  {project.imageCaption && (
    <figcaption className="text-xs text-[#59665e] mt-3">
      {project.imageCaption}
    </figcaption>
  )}

</figure>

              {/* Project information */}
              <div className="space-y-5">
                <p className="text-xs uppercase tracking-[0.15em] text-[#59665e]">
                0{index + 1} / {project.type}                </p>

                <h3 className="text-2xl md:text-3xl font-semibold text-[#294538]">
                  {project.title}
                </h3>

                <p className="text-[#59665e] leading-relaxed">
                  {project.description}
                </p>

                {/* Technology tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-3 py-1.5 rounded-full border border-[#294538]/15 bg-[#f7f5ef] text-[#294538]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Project links */}
                <div className="flex flex-wrap items-center gap-6 pt-3">
                <Link
  to={`/projects/${project.slug}`}
  className="inline-flex items-center gap-2 font-medium text-[#294538] hover:underline underline-offset-4"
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
                      <ArrowUpRight size={16} />
                    </a>
                  )}

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm text-[#59665e] hover:text-[#294538]"
                    >
                      <Github size={18} />
                      Source code
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* View all projects */}
        <div className="flex justify-center mt-16">
        <Link
  to="/projects"
  className="inline-flex items-center gap-3 bg-[#294538] text-white px-7 py-3.5 rounded-full hover:bg-[#3d5949] transition-colors"
>
  Explore all projects
  <ArrowRight size={18} />
</Link>
        </div>

      </div>
    </section>
  );
};