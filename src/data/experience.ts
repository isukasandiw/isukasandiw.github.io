import type { ExperienceEntry } from "@/types/portfolio";

export const experience: ExperienceEntry[] = [
  {
    id: "operating-systems",
    role: "Teaching Assistant – Operating Systems",
    organization: "University of Moratuwa",
    period: "July 2026 – November 2026",
    technologies: ["Operating Systems", "Solution Design"],
    contributions: [
      "Mentored two undergraduate teams through project design, implementation and problem-solving.",
      "Assisted with evaluating deliverables, technical documentation and presentations, and gave feedback to improve engineering approaches.",
    ],
  },
  {
    id: "gtn",
    role: "Software Engineering Intern – TRTE Team",
    organization: "GTN Tech (Pvt) Ltd",
    period: "November 2025 – May 2026",
    location: "Colombo 02, Sri Lanka",
    summary: "Rebuilt a legacy JSP/Java release management system as a full-stack platform for software releases, bundles and downloadable assets.",
    technologies: ["React.js", "Spring Boot", "PostgreSQL", "AWS S3", "JWT", "Terraform", "Redux", "SSE"],
    initiatives: [
      { title: "Release Management System", description: "Implemented JWT-based role authorization, S3-backed storage, pagination and multi-user workflows. Deployed infrastructure using Terraform." },
      { title: "Internal API Request Console", description: "Contributed to a React, Redux and Spring Boot console. Implemented JWT authentication, Server-Sent Events for progress updates, feature enhancements and bug fixes." },
      { title: "API Testing and Integration Validation", description: "Designed positive and negative API tests, evaluated external endpoints and analyzed request-response flows to verify integration behavior and reliability." },
      { title: "AI-Assisted Customer Support", description: "Contributed to a support solution that embeds backend codebases in a vector database so an AI agent can answer questions about implementation and logic." },
    ],
  },
  {
    id: "certdirectory",
    role: "Junior Software Engineer (Part-time)",
    organization: "CertDirectory",
    period: "April 2025 – January 2026",
    technologies: ["GitHub Integration", "Web Development"],
    contributions: [
      "Improved frontend features and resolved usability bugs.",
      "Worked on GitHub contribution heatmap integration and extended user profiles with Work Experience and Education sections.",
    ],
  },
];
