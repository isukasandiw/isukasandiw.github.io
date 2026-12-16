export interface SocialLink { label: string; url: string }
export interface PersonalInfo {
  name: string;
  title: string;
  summary: string;
  profileImage: { src: string; alt: string } | null;
  cvUrl: string | null;
  email: string | null;
  socialLinks: SocialLink[];
}
export interface EducationEntry { id: string; qualification: string; institution: string; period: string; description: string }
export interface ExperienceEntry { id: string; role: string; organization: string; period: string; description: string }
export interface Project { id: string; title: string; category: "academic" | "non-academic"; description: string; technologies: string[]; url?: string }
export interface SkillCategory { id: string; name: string; skills: string[] }
