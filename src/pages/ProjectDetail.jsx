import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Github,
} from "lucide-react";

import { projects } from "../data/projects";
import { ProjectCard } from "../components/ProjectCard";
import { CaseStudySection } from "../components/CaseStudySection";
import { NotFound } from "./NotFound";
import { TechnologyEcosystem } from "../components/TechnologyEcosystem";
import { ProjectHighlights } from "../components/ProjectHighlights";


export const ProjectDetail = () => {
  const { slug } = useParams();

  // Find the requested project
  const project = projects.find(
    (item) => item.slug === slug
  );

  // Handle invalid project URLs
  if (!project) {
    return <NotFound />;
  }

  // Find related projects
  const relatedProjects = projects
    .filter((item) => item.id !== project.id)
    .sort(
      (a, b) =>
        Number(b.category === project.category) -
        Number(a.category === project.category)
    )
    .slice(0, 2);

  // Check whether case study content exists
  const hasCaseStudyContent = Boolean(
    project.overview?.trim() ||
    project.objectives?.length ||
    project.responsibilities?.length ||
    project.challenges?.length ||
    project.outcomes?.length ||
    project.lessons?.length
  );

  return (
<div className="bg-[#f7f5ef] pt-28 md:pt-32 pb-24">
      <div className="container max-w-6xl mx-auto px-6">

        {/* Back navigation */}
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 text-[#59665e] hover:text-[#294538] transition-colors mb-12"
        >
          <ArrowLeft size={18} />
          Back to projects
        </Link>

        <article>

          {/* Project header */}
          <header className="max-w-4xl mx-auto text-center mb-6">
            <p className="text-sm uppercase tracking-[0.2em] text-[#59665e] mb-6">
              {project.category} · {project.type}
            </p>

            <h1 className="text-4xl md:text-6xl font-semibold text-[#294538] leading-tight mb-6">
              {project.title}
            </h1>

            <p className="text-lg md:text-xl text-[#59665e] leading-relaxed max-w-3xl mx-auto mb-8">
              {project.description}
            </p>

            {/* Technology tags */}
            <div className="flex flex-wrap justify-center gap-2 mb-8">

              {project.tags?.map((tag) => (
                <span
                  key={tag}
                  className="text-sm bg-[#e2e9e0] text-[#294538] px-4 py-2 rounded-full"
                >
                  {tag}
                </span>
              ))}

            </div>

            {/* External project links */}
            <div className="flex flex-wrap justify-center gap-4">

              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#294538] text-white px-6 py-3 rounded-full hover:bg-[#3d5949] transition-colors"
                >
                  Live demo
                  <ArrowUpRight size={18} />
                </a>
              )}

              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[#294538]/20 text-[#294538] px-6 py-3 rounded-full hover:bg-[#e2e9e0] transition-colors"
                >
                  <Github size={18} />
                  Source code
                </a>
              )}

            </div>

          </header>

         {/* Project cover image */}
<figure className="max-w-3xl mx-auto mb-10">

<div className="h-[240px] md:h-[340px] overflow-hidden rounded-2xl">

  <img
    src={project.image}
    alt={project.imageCaption || project.title}
    className="w-full h-full object-contain"
  />

</div>

{project.imageCaption && (
  <figcaption className="text-xs text-[#59665e] mt-3 text-center">
    {project.imageCaption}
  </figcaption>
)}

</figure>

  {/* Project summary */}
<div
  className={`grid grid-cols-1 sm:grid-cols-2 ${
    project.duration ? "lg:grid-cols-3" : ""
  } gap-4 max-w-4xl mx-auto mb-12`}
>

  {/* Project type */}
  <div className="bg-[#e2e9e0] rounded-xl p-6">

    <p className="text-xs uppercase tracking-[0.15em] text-[#59665e] mb-3">
      Project type
    </p>

    <p className="text-xl font-semibold text-[#294538]">
      {project.type}
    </p>

  </div>

  {/* Project status */}
  <div className="bg-[#e2e9e0] rounded-xl p-6">

    <p className="text-xs uppercase tracking-[0.15em] text-[#59665e] mb-3">
      Project status
    </p>

    <p className="text-xl font-semibold text-[#294538] capitalize">
      {project.status?.replaceAll("-", " ") || "Not specified"}
    </p>

  </div>

  {/* Project timeline */}
  {project.duration && (
    <div className="bg-[#e2e9e0] rounded-xl p-6">

      <p className="text-xs uppercase tracking-[0.15em] text-[#59665e] mb-3">
        Project timeline
      </p>

      <p className="text-xl font-semibold text-[#294538]">
        {project.duration}
      </p>

    </div>
  )}

</div>

          {/* Case study content */}
          <div className="max-w-3xl mx-auto">
          <ProjectHighlights highlights={project.highlights} />
            {project.overview && (
              <section className="mb-12">

                <h2 className="text-2xl md:text-3xl font-semibold text-[#294538] mb-6">
                  Project overview.
                </h2>

                <p className="text-lg text-[#59665e] leading-relaxed whitespace-pre-line">
                  {project.overview}
                </p>

              </section>
            )}

            <CaseStudySection
              title="Project objectives."
              items={project.objectives}
            />

            <CaseStudySection
              title="My responsibilities."
              items={project.responsibilities}
            />

            <CaseStudySection
              title="Challenges and solutions."
              items={project.challenges}
            />

            <CaseStudySection
              title="Project outcomes."
              items={project.outcomes}
            />

            <CaseStudySection
              title="Lessons learned."
              items={project.lessons}
            />

                <TechnologyEcosystem
                architecture={project.architecture}
                />

            {/* Empty case study state */}
            {!hasCaseStudyContent && (

              <div className="bg-[#e7e9dc] rounded-2xl p-10 text-center">

                <h2 className="text-2xl font-semibold text-[#294538] mb-4">
                  Behind the scenes.
                </h2>

                <p className="text-[#59665e] leading-relaxed">
                  I'm currently putting together a detailed
                  case study exploring the development process,
                  challenges and lessons behind this project.
                </p>

              </div>

            )}

          </div>

        </article>

        {/* Related projects */}
        {relatedProjects.length > 0 && (

          <section className="border-t border-[#294538]/15 mt-20 pt-16">

            <p className="text-sm uppercase tracking-[0.2em] text-[#59665e] mb-4">
              Selected work
            </p>

            <h2 className="text-3xl md:text-4xl font-semibold text-[#294538] mb-10">
              Continue exploring.
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

              {relatedProjects.map((item) => (
                <ProjectCard
                  key={item.id}
                  project={item}
                />
              ))}

            </div>

            <div className="mt-12">

              <Link
                to="/projects"
                className="inline-flex items-center gap-2 bg-[#294538] text-white px-6 py-3 rounded-full hover:bg-[#3d5949] transition-colors"
              >
                Explore all projects
                <ArrowRight size={18} />
              </Link>

            </div>

          </section>

        )}

      </div>

    </div>
  );
};