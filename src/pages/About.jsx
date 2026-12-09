import { Link } from "react-router-dom";
import {
  ArrowRight,
  Download,
  Sprout,
} from "lucide-react";

import { aboutInterests } from "../data/about";
import { AboutInterestCard } from "../components/AboutInterestCard";
import { SEO } from "../components/SEO";


export const About = () => {
  return (
    <div className="bg-[#f7f5ef] min-h-screen pt-32 pb-24">
      <SEO
        title="About Me"
        description="Meet Sarsha Paris, a Queensland-based e-commerce professional and software engineering student with a passion for agriculture, livestock and digital innovation."
        path="/about"
        image="/images/portfolioaboutsection (1).png"
      />



      {/* Page introduction */}
      <section className="max-w-6xl mx-auto px-6 pt-12 pb-16">

        <p className="text-sm uppercase tracking-widest text-[#64856c] mb-5">
          A little about me
        </p>

        <h1 className="max-w-4xl text-5xl md:text-6xl font-semibold text-[#294538] leading-tight mb-6">
          Driven by curiosity.
          <br />
          Inspired by possibility.
        </h1>

        <p className="max-w-3xl text-xl text-[#59665e] leading-relaxed">
          Exploring the connections between business,
          technology, agriculture and the opportunities
          that exist between them.
        </p>

      </section>

      {/* My story */}
      <section className="max-w-6xl mx-auto px-6 pb-24">

        <div className="grid grid-cols-1 md:grid-cols-5 gap-10 lg:gap-16 items-center">

          {/* Portrait */}
          <div className="md:col-span-2">
            <img
              src="/images/portfolioaboutsection (1).png"
              alt="Sarsha spending time with her horse"
              className="w-full aspect-[3/4] object-cover rounded-2xl"
            />
          </div>

          {/* Personal introduction */}
          <div className="md:col-span-3">

            <p className="text-sm uppercase tracking-widest text-[#64856c] mb-4">
              My story
            </p>

            <h2 className="text-4xl font-semibold text-[#294538] mb-6">
              Hi, I'm Sarsha.
            </h2>

            <div className="space-y-5 text-lg text-[#59665e] leading-relaxed">

              <p>
                I'm an e-commerce and digital professional
                based in Queensland, Australia, with a
                background in digital business and an
                ongoing education in software engineering.
              </p>

              <p>
                Curiosity has always been a driving force
                in my life. I enjoy understanding how
                things work, finding better ways of doing
                things and continually challenging myself
                to learn something new.
              </p>

              <p>
                My professional experience has given me
                an appreciation for the relationship
                between business, technology and people.
                Through my university studies, I've been
                able to explore that relationship from
                a more technical perspective.
              </p>

              <p>
                Outside of technology, my passion for
                horses, livestock and agriculture continues
                to shape my interests and ambitions.
                I'm increasingly curious about how these
                seemingly different worlds can come together.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* Core interests */}
      <section className="max-w-6xl mx-auto px-6 pb-24">

        <div className="max-w-3xl mb-10">

          <p className="text-sm uppercase tracking-widest text-[#64856c] mb-4">
            What drives me
          </p>

          <h2 className="text-3xl md:text-4xl font-semibold text-[#294538] mb-5">
            Three interests. One curious mind.
          </h2>

          <p className="text-lg text-[#59665e] leading-relaxed">
            My interests span different industries,
            but they're connected by a desire to learn,
            improve and create practical solutions.
          </p>

        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {aboutInterests.map((interest) => (
            <AboutInterestCard
              key={interest.id}
              interest={interest}
            />
          ))}

        </div>

      </section>

      {/* Future direction */}
      <section className="max-w-6xl mx-auto px-6 pb-24">

        <div className="bg-[#294538] rounded-2xl p-8 md:p-14 text-white">

          <Sprout
            size={36}
            className="text-[#e2e9e0] mb-6"
            aria-hidden="true"
          />

          <p className="text-sm uppercase tracking-widest text-[#e2e9e0] mb-5">
            Looking ahead
          </p>

          <h2 className="text-3xl md:text-5xl font-semibold mb-6">
            Where technology meets the land.
          </h2>

          <div className="max-w-3xl space-y-5 text-lg text-[#e2e9e0] leading-relaxed">

            <p>
              I'm particularly interested in the
              intersection of agriculture, technology
              and business, and how digital innovation
              can support the future of agricultural
              industries.
            </p>

            <p>
              From livestock management and agricultural
              data to practical digital tools and farm
              business systems, I see exciting opportunities
              to apply my existing experience in new ways.
            </p>

            <p>
              My long-term ambition is to continue
              developing my technical and commercial
              capabilities while building a deeper
              understanding of agriculture and agribusiness.
            </p>

          </div>

          <Link
            to="/journal"
            className="inline-flex items-center gap-2 mt-8 text-white font-medium hover:gap-3 transition-all"
          >
            Follow my learning journey
            <ArrowRight size={18} />
          </Link>

        </div>

      </section>

      {/* Contact call to action */}
      <section className="max-w-6xl mx-auto px-6">

        <div className="border-t border-[#294538]/15 pt-12">

          <h2 className="text-3xl font-semibold text-[#294538] mb-5">
            Good things begin with a conversation.
          </h2>

          <p className="max-w-2xl text-lg text-[#59665e] leading-relaxed mb-8">
            I'm always interested in connecting with
            people who share a curiosity for business,
            technology, agriculture and continuous learning.
          </p>

          <div className="flex flex-wrap gap-4">

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-[#294538] text-white rounded-full px-6 py-3 hover:bg-[#365746] transition-colors"
            >
              Get in touch
              <ArrowRight size={18} />
            </Link>

            <a
              href="/sarsha-paris-cv.pdf"
              download
              className="inline-flex items-center gap-2 border border-[#294538]/30 text-[#294538] rounded-full px-6 py-3 hover:bg-[#e7e9dc] transition-colors"
            >
              <Download size={18} />
              Download CV
            </a>

          </div>

        </div>

      </section>

    </div>
  );
};