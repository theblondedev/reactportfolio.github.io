
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const navItems = [
  { name: "Home", href: "#hero" },
  { name: "Journal", href: "#journal" },
  { name: "Projects", href: "#projects" },
  { name: "University", href: "#university" },
  { name: "About", href: "#about" },
  { name: "Contact", href: "#contact" },
];

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 w-full z-50 transition-all duration-300",
        isScrolled
          ? "py-3 bg-[#f8f7f2]/95 backdrop-blur-md shadow-sm"
          : "py-5 bg-transparent"
      )}
    >
      <div className="container max-w-7xl mx-auto px-6 flex items-center justify-between">

        {/* Brand */}
        <a
          href="#hero"
          className={cn(
            "flex flex-col transition-colors duration-300",
            isScrolled ? "text-[#294638]" : "text-white"
          )}
        >
          <span className="text-xl font-semibold tracking-wide">
            SARSHAPARIS
          </span>

          <span className="text-[9px] uppercase tracking-[0.25em] opacity-75">
            Digital · Business · Agriculture
          </span>
        </a>

        {/* Desktop navigation */}
        <div className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className={cn(
                "text-sm font-medium transition-colors duration-300",
                isScrolled
                  ? "text-[#405348] hover:text-[#8a9b7d]"
                  : "text-white/85 hover:text-white"
              )}
            >
              {item.name}
            </a>
          ))}
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setIsMenuOpen((prev) => !prev)}
          className={cn(
            "lg:hidden p-2 z-[60]",
            isScrolled || isMenuOpen ? "text-[#294638]" : "text-white"
          )}
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Mobile navigation */}
        <div
          className={cn(
            "fixed inset-0 bg-[#f8f7f2]/98 backdrop-blur-md z-50",
            "flex flex-col items-center justify-center gap-8 lg:hidden",
            "transition-all duration-300",
            isMenuOpen
              ? "opacity-100 pointer-events-auto"
              : "opacity-0 pointer-events-none"
          )}
        >
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="text-[#294638] text-2xl font-medium hover:text-[#8a9b7d] transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              {item.name}
            </a>
          ))}
        </div>

      </div>
    </nav>
  );
};
