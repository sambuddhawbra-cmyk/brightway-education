import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Award, ChevronRight } from "lucide-react";
import { motion } from "motion/react";

function handleScroll(href: string) {
  document
    .querySelector(href)
    ?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center bg-background overflow-hidden pt-16"
      data-ocid="hero.section"
    >
      {/* Background decoration */}
      <div
        className="absolute inset-0 pointer-events-none overflow-hidden"
        aria-hidden
      >
        <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute bottom-0 -left-40 w-[500px] h-[500px] rounded-full bg-accent/5 blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Copy */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-6"
          >
            <Badge className="w-fit bg-primary/10 text-primary border-0 font-medium px-3 py-1">
              🎓 Admissions Open 2026
            </Badge>
            <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl leading-tight tracking-tight text-foreground">
              Empowering the Next{" "}
              <span className="gradient-text">Generation</span>
              <br />
              of Tech Professionals.
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-lg">
              Brightway Computer Education provides in-depth, hands-on training
              to jumpstart your career in technology. From web development to AI
              — we have you covered.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Button
                type="button"
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground font-display font-semibold shadow-elevated transition-smooth"
                onClick={() => handleScroll("#courses")}
                data-ocid="hero.explore_courses_button"
              >
                Explore Courses
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
              <Button
                type="button"
                size="lg"
                variant="outline"
                className="border-border font-display font-semibold transition-smooth hover:bg-muted"
                onClick={() => handleScroll("#about")}
                data-ocid="hero.learn_more_button"
              >
                Learn More
              </Button>
            </div>
          </motion.div>

          {/* Hero image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-elevated">
              <img
                src="/assets/generated/hero-students.dim_900x480.jpg"
                alt="Students learning technology at Brightway Computer Education"
                className="w-full h-[480px] object-cover"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
            </div>
            {/* Floating stats badge */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.8 }}
              className="absolute -bottom-6 -left-6 bg-card border border-border rounded-2xl p-4 shadow-elevated"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-accent/15 flex items-center justify-center">
                  <Award className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <div className="font-display font-bold text-lg text-foreground">
                    90%
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Placement Rate
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
