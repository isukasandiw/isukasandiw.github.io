import type { ReactNode } from "react";

type ButtonProps = { children: ReactNode; variant?: "primary" | "secondary" } & (
  | { href: string; disabled?: never }
  | { href?: never; disabled: true }
);

export default function Button({ children, href, variant = "primary" }: ButtonProps) {
  const base = "inline-flex min-h-11 items-center justify-center rounded-md border px-5 py-2.5 text-sm font-semibold";
  if (!href) return <button type="button" disabled className={`${base} cursor-not-allowed border-border bg-surface-elevated text-text-secondary`}>{children}</button>;
  const colors = variant === "primary"
    ? "border-accent bg-accent text-on-accent hover:border-accent-hover hover:bg-accent-hover hover:text-on-accent-hover"
    : "border-border-hover bg-surface text-accent-secondary hover:bg-surface-elevated hover:text-accent-light";
  return <a href={href} className={`${base} ${colors}`}>{children}</a>;
}
