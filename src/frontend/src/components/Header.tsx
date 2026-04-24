import { Button } from "@/components/ui/button";
import type { NavLink } from "@/types";
import { Menu, Monitor, X } from "lucide-react";
import { useEffect, useState } from "react";

const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Courses", href: "#courses" },
  { label: "Contact", href: "#contact" },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-smooth bg-card border-b ${
        scrolled ? "shadow-elevated border-border" : "border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-18">
          {/* Logo */}
          <button
            type="button"
            className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-lg"
            onClick={() => handleNavClick("#home")}
            data-ocid="header.logo_link"
            aria-label="Brightway Computer Education – go to top"
          >
            <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center shadow-card group-hover:scale-105 transition-smooth">
              <Monitor className="w-5 h-5 text-primary-foreground" />
            </div>
            <div className="flex flex-col leading-tight">
              <span className="font-display font-bold text-sm text-foreground tracking-tight">
                Brightway
              </span>
              <span className="font-body text-[10px] text-muted-foreground tracking-wide uppercase">
                Computer Education
              </span>
            </div>
          </button>

          {/* Desktop Nav */}
          <nav
            className="hidden md:flex items-center gap-1"
            aria-label="Main navigation"
          >
            {NAV_LINKS.map((link) => (
              <button
                type="button"
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                data-ocid={`header.nav_${link.label.toLowerCase()}_link`}
                className="px-4 py-2 rounded-lg text-sm font-body font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-smooth focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* CTA + Mobile toggle */}
          <div className="flex items-center gap-2">
            <Button
              size="sm"
              className="hidden md:inline-flex bg-primary hover:bg-primary/90 text-primary-foreground font-display font-semibold shadow-card transition-smooth"
              onClick={() => handleNavClick("#contact")}
              data-ocid="header.enroll_button"
            >
              Enroll Now
            </Button>
            <button
              type="button"
              className="md:hidden p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-smooth focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              data-ocid="header.mobile_menu_toggle"
            >
              {menuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          className="md:hidden border-t border-border bg-card px-4 pt-2 pb-4 shadow-elevated"
          role="menu"
          data-ocid="header.mobile_menu"
        >
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <button
                type="button"
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                data-ocid={`header.mobile_nav_${link.label.toLowerCase()}_link`}
                role="menuitem"
                className="text-left px-4 py-3 rounded-lg text-sm font-body font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-smooth w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {link.label}
              </button>
            ))}
            <Button
              className="mt-2 w-full bg-primary hover:bg-primary/90 text-primary-foreground font-display font-semibold"
              onClick={() => handleNavClick("#contact")}
              data-ocid="header.mobile_enroll_button"
            >
              Enroll Now
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
