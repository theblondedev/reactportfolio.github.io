
import { ArrowDown, ArrowRight } from "lucide-react";

export const HeroSection = () => {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center px-6 md:px-12 lg:px-20 bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: `
          linear-gradient(
            rgba(20, 35, 27, 0.62),
            rgba(20, 35, 27, 0.72)
          ),
          url('/projects/pic1v2.jpg')
        `,
      }}
    >
      <div className="container max-w-6xl mx-auto relative z-10">
        <div className="max-w-4xl space-y-7">

          <p className="text-sm md:text-base uppercase tracking-[0.25em] text-white/80 opacity-0 animate-fade-in">
            E-commerce · Technology · Agriculture
          </p>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-semibold tracking-tight leading-[1.08] text-white opacity-0 animate-fade-in-delay-1">
            Business minded.
            <br />
            Technology driven.
            <br />
            <span className="text-[#c5d3bd]">
              Agriculture curious.
            </span>
          </h1>

          <p className="text-lg md:text-xl leading-relaxed text-white/85 max-w-2xl opacity-0 animate-fade-in-delay-2">
            I'm Sarsha — an e-commerce and digital professional
            with a background in software engineering and a
            growing interest in agriculture and AgTech.
            Exploring how technology, data and business can
            create practical solutions across industries.
          </p>

          <div className="flex flex-wrap items-center gap-5 pt-4 opacity-0 animate-fade-in-delay-3">

            <a
              href="#interests"
              className="inline-flex items-center gap-3 bg-[#e8ede3] text-[#263c30] px-7 py-3.5 rounded-full font-medium hover:bg-white transition-colors duration-300"
            >
              Explore my interests
              <ArrowRight size={18} />
            </a>

            <a
              href="#about"
              className="text-white underline underline-offset-8 hover:text-[#c5d3bd] transition-colors"
            >
              A little about me
            </a>

          </div>
        </div>
      </div>

      <a
        href="#interests"
        aria-label="Scroll to explore"
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/75 hover:text-white transition-colors"
      >
        <span className="text-xs uppercase tracking-[0.2em]">
          Discover more
        </span>
        <ArrowDown className="h-5 w-5 animate-bounce" />
      </a>
    </section>
  );
};
