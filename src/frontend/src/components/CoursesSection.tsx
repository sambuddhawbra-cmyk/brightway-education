import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import type { Course } from "@/types";
import { Brain, Clock, Code2, Database, Globe, Smartphone } from "lucide-react";
import { motion } from "motion/react";

const COURSES: Course[] = [
  {
    id: 1,
    title: "Web Development",
    category: "Web",
    description:
      "Master HTML, CSS, JavaScript, and React to build modern, responsive websites and web applications from scratch.",
    duration: "6 Months",
    level: "Beginner",
    icon: "Code2",
  },
  {
    id: 2,
    title: "Python Programming",
    category: "Programming",
    description:
      "Learn Python fundamentals, data structures, OOP, and scripting for automation, backend APIs, and data analysis.",
    duration: "4 Months",
    level: "Beginner",
    icon: "Brain",
  },
  {
    id: 3,
    title: "Digital Marketing",
    category: "Marketing",
    description:
      "SEO, social media strategy, Google Ads, email campaigns and analytics — build a complete digital presence.",
    duration: "3 Months",
    level: "Beginner",
    icon: "Globe",
  },
  {
    id: 4,
    title: "IT Support",
    category: "Infrastructure",
    description:
      "Hardware troubleshooting, networking basics, OS administration, and helpdesk skills for a career in IT support.",
    duration: "3 Months",
    level: "Beginner",
    icon: "Database",
  },
  {
    id: 5,
    title: "Mobile App Development",
    category: "Mobile",
    description:
      "Build iOS and Android apps with React Native — UI design patterns, state management, and store deployment.",
    duration: "5 Months",
    level: "Intermediate",
    icon: "Smartphone",
  },
  {
    id: 6,
    title: "Data Science & AI",
    category: "AI / ML",
    description:
      "Python, machine learning, data analysis, and neural networks for real-world AI solutions and insights.",
    duration: "8 Months",
    level: "Intermediate",
    icon: "Brain",
  },
];

const ICON_MAP: Record<string, React.ElementType> = {
  Code2,
  Brain,
  Database,
  Globe,
  Smartphone,
};

const LEVEL_COLOR: Record<string, string> = {
  Beginner: "bg-primary/10 text-primary",
  Intermediate: "bg-accent/10 text-accent",
  Advanced: "bg-destructive/10 text-destructive",
};

function CourseCard({ course, index }: { course: Course; index: number }) {
  const Icon = ICON_MAP[course.icon] ?? Code2;
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      data-ocid={`courses.item.${index + 1}`}
    >
      <Card className="h-full shadow-card hover:shadow-elevated transition-smooth border-border group cursor-default">
        <CardContent className="p-6 flex flex-col gap-4 h-full">
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-smooth">
            <Icon className="w-6 h-6 text-primary" />
          </div>
          <div className="flex-1">
            <div className="flex items-start justify-between gap-2 mb-2">
              <h3 className="font-display font-semibold text-foreground leading-snug">
                {course.title}
              </h3>
              <Badge
                className={`shrink-0 text-xs font-medium border-0 ${LEVEL_COLOR[course.level]}`}
              >
                {course.level}
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {course.description}
            </p>
          </div>
          <div className="flex items-center justify-between pt-2 border-t border-border">
            <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Clock className="w-3.5 h-3.5" />
              {course.duration}
            </span>
            <Badge variant="outline" className="text-xs">
              {course.category}
            </Badge>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

export function CoursesSection() {
  return (
    <section
      id="courses"
      className="py-24 bg-background"
      data-ocid="courses.section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="text-center mb-14"
        >
          <Badge className="bg-primary/10 text-primary border-0 mb-4">
            Our Programmes
          </Badge>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-foreground mb-4 leading-tight">
            Courses Built for{" "}
            <span className="gradient-text">Real Careers</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Industry-aligned programmes designed with hiring partners to ensure
            you acquire the exact skills employers are looking for.
          </p>
        </motion.div>
        <div
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          data-ocid="courses.list"
        >
          {COURSES.map((course, i) => (
            <CourseCard key={course.id} course={course} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
