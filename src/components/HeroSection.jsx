
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export const HeroSection = () => {
  return (
    <section
      id="hero"
      className="relative min-h-[40svh] md:min-h-[75svh] flex flex-col justify-center px-6 md:px-12 lg:px-20 pt-28 pb-12 md:pt-32 md:pb-14 bg-cover bg-center bg-no-repeat"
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
      <div className="w-full max-w-6xl mx-auto relative z-10">
        <div className="max-w-4xl space-y-4 md:space-y-5">

          {/* Main heading */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.1] text-white opacity-0 animate-fade-in-delay-1">
            Business minded.
            <br />
            Technology driven.
            <br />
            <span className="text-[#c5d3bd]">
              Agriculture curious.
            </span>
          </h1>

          {/* Introduction */}
          <p className="text-base md:text-lg leading-relaxed text-white/85 max-w-2xl opacity-0 animate-fade-in-delay-2">
            I'm Sarsha, an e-commerce and digital professional
            combining commercial strategy, software engineering
            and technology to create practical solutions that
            drive business growth.
          </p>

          {/* Calls to action */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 md:gap-7 pt-3 opacity-0 animate-fade-in-delay-3">

            <Link
              to="/projects"
              className="inline-flex items-center justify-center gap-3 bg-[#e8ede3] text-[#263c30] px-6 md:px-7 py-3.5 rounded-full font-medium hover:bg-white transition-colors duration-300"
            >
              Explore my work
              <ArrowRight size={18} />
            </Link>

            <Link
              to="/about"
              className="text-white underline underline-offset-8 hover:text-[#c5d3bd] transition-colors"
            >
              Get to know me
            </Link>

          </div>
        </div>
      </div>
    </section>
  );
};
