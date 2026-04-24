import { Badge } from "@/components/ui/badge";
import type { Stat } from "@/types";
import { BookOpen, GraduationCap, Star, Trophy, Users } from "lucide-react";
import { motion } from "motion/react";

const STATS: Stat[] = [
  { value: "25+", label: "Years of Excellence" },
  { value: "10,000+", label: "Students Enrolled" },
  { value: "15+", label: "Accredited Courses" },
  { value: "90%", label: "Success Rate" },
];

const HIGHLIGHTS = [
  {
    icon: GraduationCap,
    text: "Certified instructors with 10+ years of industry experience",
  },
  {
    icon: BookOpen,
    text: "Curriculum updated every semester with real employer feedback",
  },
  {
    icon: Trophy,
    text: "Award-winning institution recognised by state education board",
  },
  {
    icon: Users,
    text: "Active alumni network of 10,000+ professionals worldwide",
  },
];

export function AboutSection() {
  return (
    <section id="about" className="py-24 bg-muted/30" data-ocid="about.section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: copy */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Badge className="bg-primary/10 text-primary border-0 mb-4">
              About Us
            </Badge>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-foreground mb-6 leading-tight">
              Empowering Careers{" "}
              <span className="gradient-text">Since 2000</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Brightway Computer Education is a premier institution dedicated to
              transforming aspiring learners into industry-ready technology
              professionals. With over 25 years of excellence, we combine
              rigorous academics with real-world projects.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Our faculty brings classroom instruction alive with live case
              studies, hackathons, and direct industry mentorship — ensuring
              every graduate is job-ready from day one.
            </p>
            <ul className="flex flex-col gap-3">
              {HIGHLIGHTS.map(({ icon: Icon, text }, i) => (
                <motion.li
                  key={text}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: i * 0.08 }}
                  className="flex items-start gap-3"
                  data-ocid={`about.highlight.${i + 1}`}
                >
                  <span className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                    <Icon className="w-4 h-4 text-primary" />
                  </span>
                  <span className="text-sm text-muted-foreground leading-relaxed">
                    {text}
                  </span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Right: stats grid + image badge */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="flex flex-col gap-8"
          >
            {/* Image */}
            <div className="relative rounded-2xl overflow-hidden shadow-elevated">
              <img
                src="/assets/generated/about-classroom.dim_700x440.jpg"
                alt="Modern computer lab classroom at Brightway Computer Education"
                className="w-full h-[300px] sm:h-[360px] object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
              {/* Floating badge */}
              <div className="absolute top-4 right-4 bg-card border border-border rounded-xl px-4 py-3 shadow-elevated">
                <div className="flex items-center gap-2">
                  <Star className="w-4 h-4 text-accent fill-accent" />
                  <span className="font-display font-bold text-sm text-foreground">
                    Est. 2000
                  </span>
                </div>
              </div>
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-4">
              {STATS.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.2 + i * 0.07 }}
                  className="bg-card border border-border rounded-xl p-5 shadow-card text-center"
                  data-ocid={`about.stat.${i + 1}`}
                >
                  <div className="font-display font-bold text-3xl text-primary mb-1">
                    {stat.value}
                  </div>
                  <div className="text-xs text-muted-foreground font-body">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
