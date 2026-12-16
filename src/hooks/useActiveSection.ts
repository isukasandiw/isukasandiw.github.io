import { useEffect, useState } from "react";
import { navigation } from "@/lib/navigation";

export function useActiveSection() {
  const [active, setActive] = useState<string>("#home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const sections = navigation.map(({ href }) => [href, document.getElementById(href.slice(1))] as const);
    let frame: number | undefined;

    function update() {
      frame = undefined;
      const threshold = Math.min(220, window.innerHeight * 0.3);
      const current = sections.findLast(([, section]) => section && section.getBoundingClientRect().top <= threshold);
      setActive(current?.[0] ?? "#home");
      setScrolled(window.scrollY > 16);
    }

    function schedule() {
      if (frame === undefined) frame = window.requestAnimationFrame(update);
    }

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      if (frame !== undefined) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return { active, scrolled };
}
