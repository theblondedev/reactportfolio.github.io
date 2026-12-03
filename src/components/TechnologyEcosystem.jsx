import { ArrowDown } from "lucide-react";

export const TechnologyEcosystem = ({ architecture }) => {
  if (!architecture?.core) {
    return null;
  }

  return (
    <section className="mb-16">

      {/* Section heading */}
      <h2 className="text-2xl md:text-3xl font-semibold text-[#294538] mb-6">
        The technology ecosystem.
      </h2>

      <p className="text-lg text-[#59665e] leading-relaxed mb-8">
        {architecture.description}
      </p>

      {/* Architecture container */}
      <div className="border border-[#294538]/15 rounded-2xl p-6 md:p-10">

        {/* Previous platform */}
        {architecture.previousPlatform && (
          <div className="flex flex-col items-center">

            <div className="bg-[#ece4d7] rounded-xl px-8 py-5 text-center">

              <p className="text-xs uppercase tracking-wider text-[#59665e] mb-2">
                Previous platform
              </p>

              <p className="font-semibold text-[#294538]">
                {architecture.previousPlatform}
              </p>

            </div>

            <ArrowDown
              size={24}
              className="text-[#64856c] my-4"
              aria-hidden="true"
            />

          </div>
        )}

        {/* Core platform */}
        <div className="flex justify-center">

          <div className="bg-[#294538] text-white rounded-xl px-10 py-6 text-center">

            <p className="text-xs uppercase tracking-wider text-[#e2e9e0] mb-2">
              {architecture.core.role}
            </p>

            <h3 className="text-2xl font-semibold">
              {architecture.core.name}
            </h3>

          </div>

        </div>

        {/* Connected systems */}
        {architecture.systems?.length > 0 && (
          <>

            {/* Vertical connector */}
            <div
              aria-hidden="true"
              className="h-8 w-px bg-[#64856c] mx-auto"
            />

            {/* Systems grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

              {architecture.systems.map((system) => (
                <div
                  key={system.name}
                  className="bg-[#e2e9e0] rounded-xl p-5"
                >

                  <p className="text-xs uppercase tracking-wider text-[#59665e] mb-2">
                    {system.role}
                  </p>

                  <h4 className="text-lg font-semibold text-[#294538] mb-2">
                    {system.name}
                  </h4>

                  <p className="text-sm text-[#59665e] leading-relaxed">
                    {system.description}
                  </p>

                </div>
              ))}

            </div>

          </>
        )}

      </div>

      <p className="text-xs text-[#59665e] mt-4">
        High-level technology ecosystem illustrating
        platform relationships rather than detailed
        integration architecture.
      </p>

    </section>
  );
};