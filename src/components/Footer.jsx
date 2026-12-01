import {
  ArrowUp,
  Github,
  Linkedin,
  Mail,
} from "lucide-react";

const footerLinks = [
  {
    title: "Explore",
    links: [
      { name: "Home", href: "/" },
      { name: "Journal", href: "/journal" },
      { name: "Projects", href: "/projects" },
    ],
  },
  {
    title: "Discover",
    links: [
      { name: "University", href: "/university" },
      { name: "About", href: "/about" },
      { name: "Contact", href: "/#contact" },
    ],
  },
];

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="bg-[#294538] text-white">
      <div className="container max-w-6xl mx-auto px-6">

        {/* Main footer */}
        <div className="border-t border-white/15 py-14">

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

            {/* Brand */}
            <div className="space-y-5">

              <a href="/" className="inline-block">
                <h2 className="text-2xl font-bold tracking-tight">
                  SARSHAPARIS
                </h2>

                <p className="text-xs tracking-[0.2em] text-[#c5d3bd] mt-1">
                  DIGITAL · BUSINESS · AGRICULTURE
                </p>
              </a>

              <p className="text-[#c5d3bd] leading-relaxed max-w-sm">
                Exploring the intersection of business,
                technology and agriculture.
              </p>

              {/* Social links */}
              <div className="flex items-center gap-5">

                <a
                  href="https://www.linkedin.com/in/sarsha-p-ba2a15222/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="text-[#c5d3bd] hover:text-white transition-colors"
                >
                  <Linkedin size={21} />
                </a>

                <a
                  href="https://github.com/theblondedev"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="text-[#c5d3bd] hover:text-white transition-colors"
                >
                  <Github size={21} />
                </a>

                <a
                  href="mailto:sarshabryant@gmail.com"
                  aria-label="Email"
                  className="text-[#c5d3bd] hover:text-white transition-colors"
                >
                  <Mail size={21} />
                </a>

              </div>
            </div>

            {/* Footer navigation */}
            <div className="grid grid-cols-2 gap-8">

              {footerLinks.map((group) => (
                <div key={group.title}>

                  <h3 className="font-semibold text-white mb-5">
                    {group.title}
                  </h3>

                  <ul className="space-y-3">
                    {group.links.map((link) => (
                      <li key={link.name}>
                        <a
                          href={link.href}
                          className="text-sm text-[#c5d3bd] hover:text-white transition-colors"
                        >
                          {link.name}
                        </a>
                      </li>
                    ))}
                  </ul>

                </div>
              ))}

            </div>
          </div>
        </div>

        {/* Bottom footer */}
        <div className="border-t border-white/15 py-7 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">

          <div className="space-y-2">
            <p className="text-xs text-[#c5d3bd]">
              &copy; {currentYear} Sarsha Paris.
              All rights reserved.
            </p>

            <p className="text-xs text-[#c5d3bd]">
              Designed and developed with curiosity
              and a love of learning.
            </p>
          </div>

          {/* Back to top */}
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="p-3 rounded-full border border-white/30 hover:bg-white/10 transition-colors"
          >
            <ArrowUp size={20} />
          </button>

        </div>
      </div>
    </footer>
  );
};