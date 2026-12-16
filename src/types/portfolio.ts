export interface EducationEntry {
  institution: string;
  qualification: string;
  period: string;
  facts: { label: string; value: string }[];
  distinction?: { title: string; detail: string };
  subjects?: string[];
}

export interface ExperienceEntry {
  id: string;
  role: string;
  organization: string;
  period: string;
  location?: string;
  summary?: string;
  contributions?: string[];
  technologies: string[];
  initiatives?: { title: string; description: string }[];
}

export type ProjectVisual = "agents" | "logistics" | "web" | "marketplace" | "interpreter" | "airline" | "game";

export interface Project {
  id: string;
  title: string;
  subtitle?: string;
  type?: "Academic" | "Academic · Final-year research" | "Non-academic";
  period: string;
  status?: "Ongoing" | "Live";
  categories: readonly [string] | readonly [string, string] | readonly [string, string, string];
  technologies: string[];
  description: string;
  problem: string;
  implementation: string;
  contributions: string[];
  visual: ProjectVisual;
}

export interface SkillCategory {
  id: "languages" | "web" | "storage" | "infrastructure" | "distributed" | "ai" | "tools";
  name: string;
  skills: string[];
}
