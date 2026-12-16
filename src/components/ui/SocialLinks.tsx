import { Mail } from "lucide-react";
import { links } from "@/data/links";

export function GitHubIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .8a11.2 11.2 0 0 0-3.54 21.83c.56.1.77-.24.77-.54v-2.1c-3.12.68-3.78-1.32-3.78-1.32-.51-1.3-1.25-1.64-1.25-1.64-1.02-.7.08-.68.08-.68 1.13.08 1.73 1.15 1.73 1.15 1 .1.9 2.03 3.24 1.44.1-.72.39-1.22.71-1.5-2.49-.28-5.11-1.24-5.11-5.54 0-1.22.44-2.22 1.15-3.01-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.08 1.15a10.7 10.7 0 0 1 5.61 0c2.14-1.45 3.08-1.15 3.08-1.15.61 1.54.23 2.68.11 2.96.72.79 1.15 1.79 1.15 3.01 0 4.31-2.63 5.25-5.13 5.53.4.35.76 1.03.76 2.08v2.58c0 .3.2.65.77.54A11.2 11.2 0 0 0 12 .8Z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.45 2H3.55C2.69 2 2 2.67 2 3.5v17c0 .83.69 1.5 1.55 1.5h16.9c.86 0 1.55-.67 1.55-1.5v-17c0-.83-.69-1.5-1.55-1.5ZM8.03 18.75H5.08V9.2h2.95v9.55Zm-1.47-10.84a1.71 1.71 0 1 1 0-3.42 1.71 1.71 0 0 1 0 3.42Zm12.19 10.84H15.8v-4.64c0-1.11-.02-2.54-1.55-2.54-1.55 0-1.79 1.21-1.79 2.46v4.72H9.51V9.2h2.83v1.3h.04a3.1 3.1 0 0 1 2.79-1.53c2.99 0 3.58 1.97 3.58 4.54v5.24Z" />
    </svg>
  );
}

export default function SocialLinks({ email, showLabels = false }: { email?: string; showLabels?: boolean }) {
  const profiles = [
    { label: "GitHub", href: links.github, icon: <GitHubIcon /> },
    { label: "LinkedIn", href: links.linkedin, icon: <LinkedInIcon /> },
  ];

  return (
    <ul className={`social-links ${showLabels ? "social-links--labelled" : ""}`} aria-label="Social and contact links">
      {profiles.map(({ label, href, icon }) => (
        <li key={label}>
          <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
            {icon}{showLabels && <span>{label}</span>}
          </a>
        </li>
      ))}
      {email && (
        <li>
          <a href={`mailto:${email}`} aria-label="Email">
            <Mail size={18} aria-hidden="true" />{showLabels && <span>Email</span>}
          </a>
        </li>
      )}
    </ul>
  );
}
