export interface NavLink {
  label: string;
  href: string;
}

export interface Course {
  id: number;
  title: string;
  category: string;
  description: string;
  duration: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  icon: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface FeatureItem {
  icon: string;
  title: string;
  description: string;
}

export interface ContactForm {
  name: string;
  email: string;
  phone: string;
  message: string;
}
