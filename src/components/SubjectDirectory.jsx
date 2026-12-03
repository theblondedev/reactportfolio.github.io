import { useState } from "react";
import { Search } from "lucide-react";
import { subjects, subjectCategories } from "../data/subjects";
import { SubjectCard } from "./SubjectCard";

export const SubjectDirectory = () => {
  const [activeCategory, setActiveCategory] =
    useState("All subjects");

  const [searchQuery, setSearchQuery] = useState("");

  const studiedSubjects = subjects
  .filter(
    (subject) =>
      subject.status === "completed" ||
      subject.status === "studied"
  )
  .sort((a, b) => b.year - a.year);

const filteredSubjects = studiedSubjects.filter((subject) => {    const matchesCategory =
      activeCategory === "All subjects" ||
      subject.category === activeCategory;

    const searchableText = [
      subject.title,
      subject.code,
      subject.description,
      ...(subject.topics || []),
    ].join(" ").toLowerCase();

    const matchesSearch = searchableText.includes(
      searchQuery.trim().toLowerCase()
    );

    return matchesCategory && matchesSearch;
  });

  return (
    <section className="py-20">

      <div className="max-w-6xl mx-auto px-6">

        {/* Section introduction */}
        <div className="max-w-2xl mb-10">
          <p className="text-sm uppercase tracking-widest text-[#64856c] mb-4">
            Academic journey
          </p>

          <h2 className="text-4xl font-semibold text-[#294538] mb-5">
            My subject directory.
          </h2>

          <p className="text-lg text-[#59665e] leading-relaxed">
            Explore the subjects, disciplines and concepts
            that have shaped my education and continue to
            influence my professional interests.
          </p>
        </div>

        {/* Search */}
        <div className="relative max-w-md mb-8">
          <Search
            size={20}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-[#64856c]"
          />

          <input
            type="search"
            aria-label="Search subjects"
            placeholder="Search subjects, topics or course codes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white border border-[#294538]/15 rounded-xl py-3 pl-12 pr-4 text-[#294538] focus:outline-none focus:ring-2 focus:ring-[#64856c]/40"
          />
        </div>

        {/* Category filters */}
        <div className="flex flex-wrap gap-3 mb-8">
          {subjectCategories.map((category) => (
            <button
              key={category}
              aria-pressed={activeCategory === category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 rounded-full text-sm transition-colors ${
                activeCategory === category
                  ? "bg-[#294538] text-white"
                  : "bg-[#e7e9dc] text-[#294538] hover:bg-[#dce2d8]"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Subject count */}
        <p className="text-sm text-[#59665e] mb-6">
  Showing {filteredSubjects.length} of {studiedSubjects.length} subjects
</p>

        {/* Subject grid */}
        {filteredSubjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredSubjects.map((subject) => (
              <SubjectCard
                key={subject.id}
                subject={subject}
              />
            ))}
          </div>
        ) : (
          <div className="bg-[#e7e9dc] rounded-2xl p-12 text-center">
            <h3 className="text-xl font-semibold text-[#294538] mb-3">
              No subjects found.
            </h3>

            <p className="text-[#59665e] mb-5">
              Try another search or category.
            </p>

            <button
              onClick={() => {
                setSearchQuery("");
                setActiveCategory("All subjects");
              }}
              className="text-[#294538] underline"
            >
              Clear filters
            </button>
          </div>
        )}

      </div>

    </section>
  );
};