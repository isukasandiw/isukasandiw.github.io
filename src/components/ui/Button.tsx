import type { ReactNode } from "react";

export default function Button({
  children, href, variant = "primary", download, external,
}: {
  children: ReactNode;
  href: string;
  variant?: "primary" | "secondary";
  download?: boolean;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      className={`button button--${variant}`}
      download={download}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
    >
      {children}
    </a>
  );
}
