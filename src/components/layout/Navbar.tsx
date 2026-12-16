"use client";

import { Menu, X } from "lucide-react";
import { useRef, useState } from "react";
import Container from "@/components/ui/Container";
import SocialLinks from "@/components/ui/SocialLinks";
import { useActiveSection } from "@/hooks/useActiveSection";
import { navigation } from "@/lib/navigation";

export default function Navbar({ name }: { name: string }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const { active, scrolled } = useActiveSection();

  function selectSection(href: string) {
    setOpen(false);
    document.getElementById(href.slice(1))?.focus({ preventScroll: true });
  }

  const navigationItems = navigation.map(({ href, label }) => (
    <li key={href}>
      <a href={href} aria-current={active === href ? "location" : undefined} onClick={() => selectSection(href)}>
        {label}
      </a>
    </li>
  ));

  return (
    <header className="site-header" data-scrolled={scrolled} data-open={open}>
      <Container>
        <nav
          aria-label="Main navigation"
          onKeyDown={(event) => {
            if (event.key === "Escape" && open) {
              setOpen(false);
              toggle.current?.focus();
            }
          }}
        >
          <div className="nav-row">
            <a href="#home" className="brand" onClick={() => selectSection("#home")}>
              <span className="monogram" aria-hidden="true">IS</span>
              <span>{name}</span>
            </a>
            <ul className="desktop-navigation">{navigationItems}</ul>
            <div className="nav-socials"><SocialLinks /></div>
            <button
              ref={toggle}
              type="button"
              className="icon-button menu-toggle"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-navigation"
              onClick={() => setOpen((previous) => !previous)}
            >
              {open ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
            </button>
          </div>
          <div id="mobile-navigation" className="mobile-navigation" inert={!open}>
            <div>
              <ul>{navigationItems}</ul>
              <SocialLinks showLabels />
            </div>
          </div>
        </nav>
      </Container>
    </header>
  );
}
