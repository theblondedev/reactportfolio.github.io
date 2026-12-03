import { BookOpen } from "lucide-react";

export const SubjectCard = ({ subject }) => {
  return (
    <article className="bg-white border border-[#294538]/10 rounded-2xl p-6 h-full transition-all duration-300 hover:-translate-y-1 hover:shadow-md">

      {/* Subject metadata */}
      <div className="flex justify-between items-start mb-5">
        <div className="bg-[#e2e9e0] rounded-xl p-3">
          <BookOpen
            size={22}
            className="text-[#294538]"
          />
        </div>

        <span className="text-xs text-[#59665e]">
          {subject.code}
        </span>
      </div>

      {/* Category */}
      <p className="text-xs uppercase tracking-wider text-[#64856c] mb-2">
        {subject.category}
      </p>

      {/* Subject title */}
      <h3 className="text-xl font-semibold text-[#294538] mb-3">
        {subject.title}
      </h3>

      {/* Description */}
      <p className="text-sm text-[#59665e] leading-relaxed mb-5">
        {subject.description}
      </p>

      {/* Topics */}
      <div className="flex flex-wrap gap-2 mb-5">
        {subject.topics?.map((topic) => (
          <span
            key={topic}
            className="bg-[#e7e9dc] text-[#294538] text-xs px-3 py-1 rounded-full"
          >
            {topic}
          </span>
        ))}
      </div>

      {/* Subject details */}
      <div className="border-t border-[#294538]/10 pt-4 flex justify-between text-xs text-[#59665e]">
        <span>{subject.year}</span>

        {subject.credits && (
          <span>{subject.credits} credits</span>
        )}
      </div>

    </article>
  );
};