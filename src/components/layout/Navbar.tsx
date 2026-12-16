"use client";

import { useRef, useState } from "react";
import Container from "@/components/ui/Container";
import { personal } from "@/data/personal";
import { navigation } from "@/lib/navigation";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  return (
    <header className="sticky top-0 z-20 border-b border-border bg-background-secondary">
      <Container>
        <nav aria-label="Main navigation" onKeyDown={(event) => {
          if (event.key === "Escape" && open) { setOpen(false); toggle.current?.focus(); }
        }}>
          <div className="flex h-(--nav-height) items-center justify-between gap-4">
            <a href="#home" onClick={() => setOpen(false)} className="font-semibold tracking-tight text-foreground hover:text-accent-light">{personal.name}</a>
            <ul className="hidden items-center gap-5 lg:flex">
              {navigation.map((item) => <li key={item.href}><a href={item.href} className="inline-flex min-h-11 items-center text-sm text-text-secondary hover:text-accent-light">{item.label}</a></li>)}
            </ul>
            <button ref={toggle} type="button" aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)} className="min-h-11 rounded-md border border-border-hover bg-surface px-4 text-sm text-foreground hover:bg-surface-elevated lg:hidden">
              {open ? "Close menu" : "Menu"}
            </button>
          </div>
          <ul id="mobile-navigation" hidden={!open} className="max-h-[70dvh] overflow-y-auto border-t border-border py-3 lg:hidden">
            {navigation.map((item) => <li key={item.href}><a href={item.href} onClick={() => setOpen(false)} className="flex min-h-11 items-center rounded-md px-3 text-text-secondary hover:bg-surface hover:text-accent-light">{item.label}</a></li>)}
          </ul>
        </nav>
      </Container>
    </header>
  );
}
