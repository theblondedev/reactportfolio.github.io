import {
    GraduationCap,
    Sprout,
    CalendarDays,
    Globe,
  } from "lucide-react";
  
  const iconMap = {
    "graduation-cap": GraduationCap,
    sprout: Sprout,
  };
  
  const statusLabels = {
    "in-progress": "In progress",
    completed: "Completed",
    planned: "Planned studies",
  };
  
  export const EducationCard = ({ qualification }) => {
    const Icon = iconMap[qualification.icon] || GraduationCap;
  
    const isFeatured = qualification.featured;
  
    const headingColour = isFeatured
      ? "text-white"
      : "text-[#294538]";
  
    const textColour = isFeatured
      ? "text-[#e2e9e0]"
      : "text-[#59665e]";
  
    return (
      <article
        className={`rounded-2xl p-7 md:p-10 h-full flex flex-col ${
          isFeatured
            ? "bg-[#294538]"
            : "bg-[#ece4d7]"
        }`}
      >
  
        {/* Icon and status */}
        <div className="flex justify-between items-start gap-4 mb-8">
          <Icon
            size={36}
            className={headingColour}
            aria-hidden="true"
          />
  
          <span
            className={`text-xs rounded-full px-3 py-1.5 ${
              isFeatured
                ? "bg-white/10 text-[#e2e9e0]"
                : "bg-white/60 text-[#294538]"
            }`}
          >
            {statusLabels[qualification.status]}
          </span>
        </div>
  
        {/* Institution */}
        <p
          className={`text-xs uppercase tracking-widest mb-4 ${textColour}`}
        >
          {qualification.institution
            ? [
                qualification.institution,
                qualification.location,
              ].filter(Boolean).join(" · ")
            : "Future education"}
        </p>
  
        {/* Qualification title */}
        <h3
          className={`text-3xl font-semibold mb-3 ${headingColour}`}
        >
          {qualification.title}
        </h3>
  
        {/* Major */}
        {qualification.major && (
          <p className={`text-xl mb-5 ${textColour}`}>
            {qualification.major}
          </p>
        )}
  
        {/* Description */}
        <p className={`leading-relaxed mb-8 ${textColour}`}>
          {qualification.description}
        </p>
  
        {/* Study information */}
        <div
          className={`grid grid-cols-1 sm:grid-cols-2 gap-6 border-t pt-6 mb-6 mt-auto ${
            isFeatured
              ? "border-white/15"
              : "border-[#294538]/15"
          }`}
        >
  
          <div className="flex items-center gap-3">
            <CalendarDays
              size={22}
              className={textColour}
              aria-hidden="true"
            />
  
            <div>
              <p className={`text-xs mb-1 ${textColour}`}>
                {qualification.status === "planned"
                  ? "Planned commencement"
                  : "Study period"}
              </p>
  
              <p className={`font-medium ${headingColour}`}>
                {qualification.startYear}
                {qualification.endYear
                  ? ` – ${qualification.endYear}`
                  : ""}
              </p>
            </div>
          </div>
  
          {qualification.studyMode && (
            <div className="flex items-center gap-3">
              <Globe
                size={22}
                className={textColour}
                aria-hidden="true"
              />
  
              <div>
                <p className={`text-xs mb-1 ${textColour}`}>
                  Study mode
                </p>
  
                <p className={`font-medium ${headingColour}`}>
                  {qualification.studyMode}
                </p>
              </div>
            </div>
          )}
  
        </div>
  
        {/* Disciplines */}
        <div className="flex flex-wrap gap-2">
          {qualification.disciplines?.map((discipline) => (
            <span
              key={discipline}
              className={`text-xs rounded-full px-3 py-1.5 ${
                isFeatured
                  ? "bg-white/10 text-[#e2e9e0]"
                  : "bg-white/60 text-[#294538]"
              }`}
            >
              {discipline}
            </span>
          ))}
        </div>
  
      </article>
    );
  };