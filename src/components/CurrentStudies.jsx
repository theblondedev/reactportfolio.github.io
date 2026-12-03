import {
    BookOpen,
    CalendarDays,
    ArrowRight,
    Calculator,
    Leaf,
    Sprout,
    Code2,
    Cpu,
    Monitor,
    FlaskConical,
  } from "lucide-react";
  import { subjects } from "../data/subjects";

  const categoryIcons = {
    Business: Calculator,
    "Animal Science": Leaf,
    Agriculture: Sprout,
    Agribusiness: Sprout,
    "Software Engineering": Code2,
    "Computer Science": Cpu,
    "Information Technology": Monitor,
    "Science & Mathematics": FlaskConical,
  };

export const CurrentStudies = () => {
  const currentSubjects = subjects.filter(
    (subject) => subject.status === "in-progress"
  );

  const upcomingSubjects = subjects.filter(
    (subject) => subject.status === "upcoming"
  );

  return (
    <section className="max-w-6xl mx-auto px-6 py-12">

      {/* Current studies */}
      {currentSubjects.length > 0 && (
        <div className="mb-16">

          <p className="text-sm uppercase tracking-widest text-[#64856c] mb-4">
            Learning in progress
          </p>

          <h2 className="text-3xl md:text-4xl font-semibold text-[#294538] mb-6">
            Currently studying.
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {currentSubjects.map((subject) => (
              <article
                key={subject.id}
                className="bg-[#294538] text-white rounded-2xl p-7"
              >
                <div className="flex justify-between items-center mb-6">

                {(() => {
  const Icon = categoryIcons[subject.category] || BookOpen;

  return (
    <Icon
      size={26}
      className="text-[#e2e9e0]"
      aria-hidden="true"
    />
  );
})()}

                  <span className="bg-white/10 text-[#e2e9e0] rounded-full px-3 py-1 text-xs">
                    In progress
                  </span>

                </div>

                <p className="text-xs tracking-wider text-[#e2e9e0] mb-3">
                  {subject.code} · {subject.category}
                </p>

                <h3 className="text-2xl font-semibold mb-4">
                  {subject.title}
                </h3>

                {subject.description && (
                  <p className="text-[#e2e9e0] leading-relaxed mb-6">
                    {subject.description}
                  </p>
                )}

                <div className="flex items-center gap-2 text-sm text-[#e2e9e0]">
                  <CalendarDays size={16} />
                  {subject.period} · {subject.year}
                </div>

              </article>
            ))}

          </div>

        </div>
      )}

      {/* Upcoming studies */}
      {upcomingSubjects.length > 0 && (
        <div>

          <p className="text-sm uppercase tracking-widest text-[#64856c] mb-4">
            Looking ahead
          </p>

          <h2 className="text-3xl md:text-4xl font-semibold text-[#294538] mb-6">
            What's next.
          </h2>

          <div className="space-y-4">

            {upcomingSubjects.map((subject) => (
              <article
                key={subject.id}
                className="bg-[#e7e9dc] rounded-xl p-6 flex items-center gap-5"
              >

                <div className="hidden sm:flex bg-white/70 rounded-xl p-4">
                  <CalendarDays
                    size={24}
                    className="text-[#294538]"
                  />
                </div>

                <div className="flex-1">

                  <p className="text-xs text-[#64856c] mb-2">
                    {subject.code} · {subject.period} · {subject.year}
                  </p>

                  <h3 className="text-lg font-semibold text-[#294538] mb-2">
                    {subject.title}
                  </h3>

                  <p className="text-sm text-[#59665e]">
                    {subject.credits} credits · Enrolled
                  </p>

                </div>

                <ArrowRight
                  size={20}
                  className="text-[#64856c] shrink-0"
                  aria-hidden="true"
                />

              </article>
            ))}

          </div>

        </div>
      )}

    </section>
  );
};