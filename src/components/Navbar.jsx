import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";

const navItems = [
  { name: "Home", href: "/" },
  { name: "Journal", href: "/journal" },
  { name: "Projects", href: "/projects" },
  { name: "University", href: "/university" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const location = useLocation();

  const isHomePage = location.pathname === "/";
  const isTransparent =
    isHomePage && !isScrolled && !isMenuOpen;

  // Detect scroll position
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu when navigating
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 w-full z-50 transition-all duration-300",
        isTransparent
          ? "py-5 bg-transparent"
          : "py-3 bg-[#f8f7f2]/95 backdrop-blur-md shadow-sm"
      )}
    >
      <div className="container max-w-7xl mx-auto px-6 flex items-center justify-between">

        {/* Brand */}
        <Link
          to="/"
          className={cn(
            "flex flex-col transition-colors duration-300",
            isTransparent
              ? "text-white"
              : "text-[#294638]"
          )}
        >
          <span className="text-xl font-semibold tracking-wide">
            SARSHAPARIS
          </span>

          <span className="text-[9px] uppercase tracking-[0.25em] opacity-75">
            Digital · Business · Agriculture
          </span>
        </Link>

        {/* Desktop navigation */}
        <div className="hidden lg:flex items-center gap-8">

          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.href}
              end={item.href === "/"}
              className={({ isActive }) =>
                cn(
                  "relative text-sm font-medium transition-colors duration-300 py-1",
                  isTransparent
                    ? "text-white/85 hover:text-white"
                    : "text-[#405348] hover:text-[#8a9b7d]",
                  isActive &&
                    "after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-current"
                )
              }
            >
              {item.name}
            </NavLink>
          ))}

        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          className={cn(
            "lg:hidden p-2 z-[60]",
            isTransparent
              ? "text-white"
              : "text-[#294638]"
          )}
          aria-label={
            isMenuOpen ? "Close menu" : "Open menu"
          }
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Mobile navigation */}
        {isMenuOpen && (
          <div
            id="mobile-navigation"
            className="fixed inset-0 h-dvh bg-[#f8f7f2] z-50 flex flex-col items-center justify-center gap-8 lg:hidden"
          >
            {navItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.href}
                end={item.href === "/"}
                onClick={() => setIsMenuOpen(false)}
                className={({ isActive }) =>
                  cn(
                    "text-[#294638] text-2xl font-medium hover:text-[#8a9b7d] transition-colors",
                    isActive && "underline underline-offset-8"
                  )
                }
              >
                {item.name}
              </NavLink>
            ))}
          </div>
        )}

      </div>
    </nav>
  );
};