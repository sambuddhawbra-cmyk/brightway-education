import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import type { FeatureItem } from "@/types";
import { Award, BookOpen, Code2, DollarSign, Users } from "lucide-react";
import { motion } from "motion/react";

const FEATURES: FeatureItem[] = [
  {
    icon: "Users",
    title: "Expert Instructors",
    description:
      "Learn from industry professionals with 10+ years of hands-on experience in their respective fields.",
  },
  {
    icon: "Code2",
    title: "Hands-On Training",
    description:
      "Build a real portfolio with live projects and capstone assignments that impress employers.",
  },
  {
    icon: "Award",
    title: "Job Placement Support",
    description:
      "Dedicated placement cell with 90%+ placement record and 200+ active hiring partners.",
  },
  {
    icon: "DollarSign",
    title: "Affordable Fees",
    description:
      "Flexible instalment plans, scholarships for merit students, and no-cost EMI options available.",
  },
  {
    icon: "BookOpen",
    title: "Industry-Relevant Curriculum",
    description:
      "Course content reviewed and updated every semester in collaboration with our hiring partners.",
  },
];

const ICON_MAP: Record<string, React.ElementType> = {
  Users,
  Code2,
  Award,
  DollarSign,
  BookOpen,
};

export function FeaturesSection() {
  return (
    <section
      id="features"
      className="py-24 bg-muted/30"
      data-ocid="features.section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="text-center mb-14"
        >
          <Badge className="bg-accent/10 text-accent border-0 mb-4">
            Why Choose Us
          </Badge>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-foreground mb-4 leading-tight">
            The <span className="gradient-text">Brightway Advantage</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            We go beyond textbooks — combining mentorship, real projects, and
            career services to give every student the best shot at a successful
            tech career.
          </p>
        </motion.div>

        <div
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          data-ocid="features.list"
        >
          {FEATURES.map((feature, i) => {
            const Icon = ICON_MAP[feature.icon] ?? BookOpen;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                data-ocid={`features.item.${i + 1}`}
              >
                <Card className="h-full shadow-card hover:shadow-elevated transition-smooth border-border group cursor-default">
                  <CardContent className="p-6 flex flex-col gap-4">
                    <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-smooth">
                      <Icon className="w-6 h-6 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-display font-semibold text-foreground mb-2">
                        {feature.title}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
