import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Compass } from "lucide-react";
import { SEO } from "../components/SEO";

export const NotFound = () => {
  return (
    <section className="min-h-screen bg-[#f7f5ef] flex items-center justify-center px-6 pt-32 pb-24">

      <SEO
        title="Page Not Found"
        description="The page you are looking for could not be found."
        noIndex
      />

      <div className="max-w-2xl mx-auto text-center">

        <Compass
          size={48}
          className="mx-auto text-[#64856c] mb-8"
          aria-hidden="true"
        />

        <p className="text-sm uppercase tracking-[0.2em] text-[#64856c] mb-5">
          404 · Page not found
        </p>

        <h1 className="text-4xl md:text-6xl font-semibold text-[#294538] leading-tight mb-6">
          A little off the beaten track.
        </h1>

        <p className="text-lg text-[#59665e] leading-relaxed mb-10">
          It looks like the page you're searching for
          has moved or doesn't exist. There's still
          plenty to explore.
        </p>

        <div className="flex flex-wrap justify-center gap-4">

          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-[#294538] text-white rounded-full px-6 py-3 hover:bg-[#365746] transition-colors"
          >
            <ArrowLeft size={18} />
            Back to home
          </Link>

          <Link
            to="/journal"
            className="inline-flex items-center gap-2 border border-[#294538]/30 text-[#294538] rounded-full px-6 py-3 hover:bg-[#e7e9dc] transition-colors"
          >
            Explore the journal
            <ArrowRight size={18} />
          </Link>

        </div>

      </div>

    </section>
  );
};