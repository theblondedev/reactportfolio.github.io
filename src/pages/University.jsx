import { SEO } from "../components/SEO";
import { SubjectDirectory } from "../components/SubjectDirectory";
import { CurrentStudies } from "../components/CurrentStudies";
import { EducationSection } from "../components/EducationSection";

export const University = () => {
  return (
    <div className="bg-[#f7f5ef] min-h-screen pt-32">

      <SEO
        title="Education & Academic Journey"
        description="Explore my academic journey at Massey University, software engineering studies and ongoing learning across technology, agriculture and agribusiness."
        path="/university"
      />

      <section className="max-w-6xl mx-auto px-6 pt-12 pb-10">

        <p className="text-sm uppercase tracking-widest text-[#64856c] mb-5">
          Education & Continuous Learning
        </p>

        <h1 className="text-5xl md:text-6xl font-semibold text-[#294538] mb-6">
          A lifelong learner.
        </h1>

        <p className="max-w-3xl text-xl text-[#59665e] leading-relaxed">
          Exploring the intersection of technology,
          business and agriculture through formal
          education, practical experience and curiosity.
        </p>

      </section>

      <EducationSection />
      <CurrentStudies />
      <SubjectDirectory />

    </div>
  );
};