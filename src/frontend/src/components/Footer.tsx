import { Monitor } from "lucide-react";

const QUICK_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Courses", href: "#courses" },
  { label: "Features", href: "#features" },
  { label: "Contact", href: "#contact" },
];

const COURSES_LINKS = [
  "Web Development",
  "Python Programming",
  "Digital Marketing",
  "IT Support",
  "Mobile App Dev",
  "Data Science & AI",
];

function handleScroll(href: string) {
  document
    .querySelector(href)
    ?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function Footer() {
  const year = new Date().getFullYear();
  const utm = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
    typeof window !== "undefined" ? window.location.hostname : "",
  )}`;

  return (
    <footer
      className="bg-card border-t border-border"
      data-ocid="footer.section"
    >
      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center shadow-card">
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
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4">
              Empowering the next generation of technology professionals since
              2000. Chennai's most trusted computer education institution.
            </p>
            <div className="flex flex-col gap-1 text-sm text-muted-foreground">
              <span>📞 +91 98765 43210</span>
              <span>✉️ admissions@brightwayedu.com</span>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-display font-semibold text-foreground text-sm mb-4 uppercase tracking-wide">
              Quick Links
            </h4>
            <ul className="flex flex-col gap-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <button
                    type="button"
                    onClick={() => handleScroll(link.href)}
                    className="text-sm text-muted-foreground hover:text-primary transition-smooth focus:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
                    data-ocid={`footer.nav_${link.label.toLowerCase().replace(" ", "_")}_link`}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Courses */}
          <div>
            <h4 className="font-display font-semibold text-foreground text-sm mb-4 uppercase tracking-wide">
              Our Courses
            </h4>
            <ul className="flex flex-col gap-2.5">
              {COURSES_LINKS.map((course) => (
                <li key={course}>
                  <button
                    type="button"
                    onClick={() => handleScroll("#courses")}
                    className="text-sm text-muted-foreground hover:text-primary transition-smooth focus:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded text-left"
                    data-ocid={`footer.course_${course.toLowerCase().replace(/[^a-z0-9]/g, "_")}_link`}
                  >
                    {course}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact details */}
          <div>
            <h4 className="font-display font-semibold text-foreground text-sm mb-4 uppercase tracking-wide">
              Visit Us
            </h4>
            <address className="not-italic text-sm text-muted-foreground leading-relaxed mb-4">
              14, Nehru Street,
              <br />
              T. Nagar, Chennai – 600 017,
              <br />
              Tamil Nadu, India
            </address>
            <div className="flex flex-col gap-1 text-sm text-muted-foreground">
              <span className="font-medium text-foreground">Office Hours</span>
              <span>Mon – Sat: 9:00 AM – 6:00 PM</span>
              <span>Sunday: Closed</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-border bg-muted/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-sm text-muted-foreground text-center sm:text-left">
            © {year} Brightway Computer Education. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground">
            Built with love using{" "}
            <a
              href={utm}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline transition-smooth"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
