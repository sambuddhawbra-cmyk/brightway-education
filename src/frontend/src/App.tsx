import { AboutSection } from "@/components/AboutSection";
import { ContactSection } from "@/components/ContactSection";
import { CoursesSection } from "@/components/CoursesSection";
import { FeaturesSection } from "@/components/FeaturesSection";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import type { Stat } from "@/types";
import { motion } from "motion/react";

const STATS: Stat[] = [
  { value: "25+", label: "Years of Excellence" },
  { value: "10,000+", label: "Alumni" },
  { value: "15+", label: "Accredited Courses" },
  { value: "90%", label: "Placement Rate" },
];

function StatsSection() {
  return (
    <section className="bg-primary py-14" aria-label="Key statistics">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="text-center"
              data-ocid={`stats.item.${i + 1}`}
            >
              <div className="font-display font-bold text-4xl text-primary-foreground">
                {stat.value}
              </div>
              <div className="text-primary-foreground/70 text-sm mt-1 font-body">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <div className="min-h-screen flex flex-col" data-ocid="app.root">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <StatsSection />
        <AboutSection />
        <CoursesSection />
        <FeaturesSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
