import { useState } from "react";
import {
  projects,
  projectCategories,
} from "../data/projects";

import { ProjectCard } from "../components/ProjectCard";
import { FeaturedProject } from "../components/FeaturedProject";

import { SEO } from "../components/SEO";

export const Projects = () => {
  const [activeCategory, setActiveCategory] =
    useState("All projects");

  // Filter projects by category
  const filteredProjects =
    activeCategory === "All projects"
      ? projects
      : projects.filter(
          (project) => project.category === activeCategory
        );

  // Find the flagship project
  const flagshipProject = filteredProjects.find(
    (project) => project.flagship
  );

  // Exclude flagship project from the standard grid
  const remainingProjects = filteredProjects.filter(
    (project) => project.id !== flagshipProject?.id
  );

  return (
    <section className="min-h-screen bg-[#f7f5ef] pt-40 pb-24">

<SEO
      title="E-commerce & Software Engineering Projects"
      description="Explore my portfolio of e-commerce platform migrations, Shopify development, software engineering projects, web applications and practical digital solutions."
      path="/projects"
    />
      <div className="container max-w-6xl mx-auto px-6">

        {/* Page introduction */}
        <div className="max-w-3xl mx-auto text-center mb-14">

          <p className="text-sm uppercase tracking-[0.2em] text-[#294538] mb-5">
            The Projects
          </p>

          <h1 className="text-4xl md:text-6xl font-semibold text-[#294538] leading-tight mb-6">
            Turning ideas into
            <br />
            practical solutions.
          </h1>

          <p className="text-lg text-[#59665e] leading-relaxed">
            Exploring the intersection of business,
            technology and innovation through
            professional projects, software applications
            and practical digital solutions.
          </p>

        </div>

        {/* Category filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">

          {projectCategories.map((category) => (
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

        {/* Project count */}
        <div className="border-t border-[#294538]/15 pt-6 mb-10">

          <p className="text-sm text-[#59665e]">
            {filteredProjects.length}{" "}
            {filteredProjects.length === 1
              ? "project"
              : "projects"}
          </p>

        </div>

        {/* Flagship project */}
        {flagshipProject && (

          <div className="mb-20">

            <FeaturedProject project={flagshipProject} />

          </div>

        )}

        {/* Remaining projects */}
        {remainingProjects.length > 0 && (

          <div
            className={
              flagshipProject
                ? "border-t border-[#294538]/15 pt-14"
                : ""
            }
          >

            <h2 className="text-3xl md:text-4xl font-semibold text-[#294538] mb-10">
              Explore my work.
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">

              {remainingProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                />
              ))}

            </div>

          </div>

        )}

        {/* Empty state */}
        {filteredProjects.length === 0 && (

          <div className="bg-[#e7e9dc] rounded-2xl text-center py-20 px-8">

            <h2 className="text-3xl font-semibold text-[#294538] mb-4">
              Room to grow.
            </h2>

            <p className="text-[#59665e] leading-relaxed max-w-lg mx-auto mb-6">
              I'm continuing to explore new ideas,
              develop my skills and work on practical
              solutions in this space.
            </p>

            <button
              type="button"
              onClick={() => setActiveCategory("All projects")}
              className="text-[#294538] font-medium underline underline-offset-4"
            >
              Explore all projects
            </button>

          </div>

        )}

      </div>

    </section>
  );
};