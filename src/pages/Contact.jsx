import { SEO } from "../components/SEO";
import { ContactSection } from "../components/ContactSection";
import { ContactOpportunities } from "../components/ContactOpportunities";

export const Contact = () => {
  return (
    <div className="bg-[#f7f5ef] min-h-screen pt-32">

      <SEO
        title="Connect with Me"
        description="Connect with Sarsha Paris for professional opportunities, digital projects and collaboration across e-commerce, software engineering, agriculture and AgTech."
        path="/contact"
      />

      {/* Page introduction */}
      <section className="max-w-6xl mx-auto px-6 pt-12 pb-16">

        <p className="text-sm uppercase tracking-widest text-[#64856c] mb-5">
          Let's connect
        </p>

        <h1 className="max-w-4xl text-5xl md:text-6xl font-semibold text-[#294538] leading-tight mb-6">
          Good things begin
          <br />
          with a conversation.
        </h1>

        <p className="max-w-3xl text-xl text-[#59665e] leading-relaxed">
          Whether it's a new opportunity, a collaborative
          project or a shared interest in business,
          technology and agriculture, I'd love to hear from you.
        </p>

      </section>

      {/* Contact information and form */}
      <ContactSection isContactPage />

      {/* Opportunities */}
      <ContactOpportunities />

    </div>
  );
};