import { education } from "../data/education";
import { EducationCard } from "./EducationCard";

export const EducationSection = () => {
  return (
    <section className="py-12">
      <div className="max-w-6xl mx-auto px-6">

        {/* Section introduction */}
        <div className="max-w-3xl mb-10">

          <p className="text-sm uppercase tracking-widest text-[#64856c] mb-4">
            Formal education
          </p>

          <h2 className="text-3xl md:text-4xl font-semibold text-[#294538] mb-5">
            Building knowledge across disciplines.
          </h2>

          <p className="text-lg text-[#59665e] leading-relaxed">
            Combining technical education with a growing
            understanding of business, agriculture and
            livestock production.
          </p>

        </div>

        {/* Qualifications */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">

          {education.map((qualification) => (
            <div
              key={qualification.id}
              className={
                qualification.featured
                  ? "lg:col-span-3"
                  : "lg:col-span-2"
              }
            >
              <EducationCard qualification={qualification} />
            </div>
          ))}

        </div>

      </div>
    </section>
  );
};