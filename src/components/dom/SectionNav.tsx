"use client";

import { useEffect, useState } from "react";

const SECTIONS = [
  { id: "services", label: "Services" },
  { id: "products", label: "Products" },
  { id: "schools", label: "Schools" },
  { id: "opensource", label: "Open Source" },
  { id: "research", label: "Research" },
  { id: "blog", label: "Blog" },
  { id: "about", label: "About" },
  { id: "join", label: "Join" },
  { id: "get-started", label: "Connect" },
];

export function SectionNav() {
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => {
      const mid = window.innerHeight * 0.45;
      let current = "";
      for (const section of SECTIONS) {
        const el = document.getElementById(section.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= mid && rect.bottom >= mid) {
          current = section.id;
          break;
        }
      }
      setActive(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <nav
      aria-label="Section navigation"
      className="fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end gap-3 md:flex"
    >
      {SECTIONS.map((section) => {
        const isActive = active === section.id;
        return (
          <a
            key={section.id}
            href={`#${section.id}`}
            aria-label={section.label}
            className="group flex items-center gap-3"
          >
            <span
              className={`text-[10px] uppercase tracking-[0.2em] text-blue-100/70 opacity-0 transition-all duration-300 group-hover:opacity-100 ${
                isActive ? "text-cyan-300" : ""
              }`}
            >
              {section.label}
            </span>
            <span
              className={`block rounded-full transition-all duration-300 ${
                isActive
                  ? "h-2.5 w-2.5 bg-cyan-400 shadow-[0_0_12px_rgba(0,212,255,0.6)]"
                  : "h-1.5 w-1.5 bg-white/30 group-hover:bg-white/70"
              }`}
            />
          </a>
        );
      })}
    </nav>
  );
}
