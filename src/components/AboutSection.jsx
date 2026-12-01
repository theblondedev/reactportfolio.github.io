import {
  ArrowUpRight,
  GraduationCap,
  Sprout,
  Download,
} from "lucide-react";

export const AboutSection = () => {
  return (
    <section
      id="about"
      className="py-24 md:py-32 bg-[#f7f5ef]"
    >
      <div className="container max-w-6xl mx-auto px-6">

        {/* About me */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">

          {/* Personal photograph */}
          <div className="aspect-[3/4] overflow-hidden rounded-2xl bg-[#e7e9dc]">
            <img
              src="/images/portfolioaboutsection (1).png"
              alt="Sarsha Paris"
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Introduction */}
          <div className="space-y-6">
            <p className="text-sm uppercase tracking-[0.2em] text-[#294538]">
              A little about me
            </p>

            <h2 className="text-3xl md:text-5xl font-semibold text-[#294538] leading-tight">
              Curiosity has always been my driving force.
            </h2>

            <p className="text-[#59665e] leading-relaxed">
              I'm an e-commerce and digital professional with
              experience across online retail, platform
              management, systems integration and digital
              transformation.
            </p>

            <p className="text-[#59665e] leading-relaxed">
              Alongside my professional career, I'm studying
              software engineering, developing my technical
              capabilities and exploring how technology can
              solve real-world business challenges.
            </p>

            <p className="text-[#59665e] leading-relaxed">
              Beyond technology, I have a genuine passion for
              horses, livestock and agriculture. I'm particularly
              interested in cattle production, agribusiness and
              the opportunities technology presents for the
              agricultural industry.
            </p>

            <p className="text-[#59665e] leading-relaxed">
              This website is a space to bring those interests
              together, share what I'm learning and document
              the projects and experiences along the way.
            </p>

            {/* Links */}
            <div className="flex flex-wrap items-center gap-6 pt-4">
              <a
                href="/about"
                className="inline-flex items-center gap-2 bg-[#294538] text-white px-6 py-3 rounded-full hover:bg-[#3d5949] transition-colors"
              >
                More about me
                <ArrowUpRight size={18} />
              </a>

              <a
                href="/sarsha-paris-cv.pdf"
                download
                className="inline-flex items-center gap-2 text-[#294538] font-medium hover:underline underline-offset-4"
              >
                <Download size={18} />
                Download CV
              </a>
            </div>
          </div>
        </div>

        {/* Education */}
        <div className="mt-20 pt-12 border-t border-[#294538]/15">

          <p className="text-sm uppercase tracking-[0.2em] text-[#294538] mb-4">
            Continuous Learning
          </p>

          <h3 className="text-2xl md:text-3xl font-semibold text-[#294538] mb-8">
            Always a student of something.
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

            {/* Software Engineering */}
            <article className="bg-[#e2e9e0] rounded-2xl p-7 md:p-8">
              <GraduationCap
                size={30}
                className="text-[#294538] mb-5"
              />

              <p className="text-xs uppercase tracking-widest text-[#59665e] mb-3">
                Currently studying
              </p>

              <h4 className="text-xl font-semibold text-[#294538] mb-2">
                Bachelor of Information Technology
              </h4>

              <p className="text-[#59665e] mb-4">
                Major in Software Engineering
              </p>

              <p className="text-sm text-[#59665e]">
                Massey University · Expected completion 2027
              </p>
            </article>

            {/* Agribusiness */}
            <article className="bg-[#ece4d7] rounded-2xl p-7 md:p-8">
              <Sprout
                size={30}
                className="text-[#294538] mb-5"
              />

              <p className="text-xs uppercase tracking-widest text-[#59665e] mb-3">
                Future studies
              </p>

              <h4 className="text-xl font-semibold text-[#294538] mb-2">
                Diploma of Agribusiness/Agriculture
              </h4>

              <p className="text-[#59665e] mb-4">
                Agricultural business and enterprise management
              </p>

              <p className="text-sm text-[#59665e]">
                Planned for 2027
              </p>
            </article>

          </div>

          <div className="mt-8">
            <a
              href="/university"
              className="inline-flex items-center gap-2 text-[#294538] font-medium hover:underline underline-offset-4"
            >
              Explore my academic journey
              <ArrowUpRight size={18} />
            </a>
          </div>

        </div>
      </div>
    </section>
  );
};