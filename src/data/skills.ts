import type { SkillCategory } from "@/types/portfolio";

export const skills: SkillCategory[] = [
  { id: "languages", name: "Programming Languages", skills: ["Python", "JavaScript", "TypeScript", "Java", "C++"] },
  { id: "web", name: "Web & Backend", skills: ["React.js", "Next.js", "Redux", "Node.js", "Express.js", "Spring Boot", "Django", "HTML", "CSS", "Tailwind CSS", "REST APIs", "Server-Sent Events (SSE)"] },
  { id: "storage", name: "Databases & Storage", skills: ["MongoDB", "MySQL", "PostgreSQL", "Supabase"] },
  { id: "infrastructure", name: "DevOps & Infrastructure", skills: ["Docker", "Terraform", "Git", "GitHub", "GitHub Actions", "AWS S3", "Vercel"] },
  { id: "distributed", name: "Distributed Systems & Messaging", skills: ["Apache Kafka", "Microservices", "Event-driven communication"] },
  { id: "ai", name: "AI & Intelligent Systems", skills: ["Agentic AI", "Multi-Agent LLM Systems", "OpenAI API", "Gemini API", "Vector Databases", "OpenTelemetry"] },
  { id: "tools", name: "Other Tools & Technologies", skills: ["Postman", "Swagger", "JWT", "OpenRouteService"] },
];
