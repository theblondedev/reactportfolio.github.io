export const CaseStudySection = ({ title, items }) => {
    if (!items?.length) {
      return null;
    }
  
    return (
      <section className="mb-12">
  
        <h2 className="text-2xl md:text-3xl font-semibold text-[#294538] mb-6">
          {title}
        </h2>
  
        <ul className="space-y-4">
  
          {items.map((item, index) => (
            <li
              key={index}
              className="flex items-start gap-4"
            >
  
              <span
                aria-hidden="true"
                className="w-2 h-2 rounded-full bg-[#64856c] mt-2.5 shrink-0"
              />
  
              <p className="text-lg text-[#59665e] leading-relaxed">
                {item}
              </p>
  
            </li>
          ))}
  
        </ul>
  
      </section>
    );
  };