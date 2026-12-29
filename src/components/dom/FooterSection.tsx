"use client";

import { useRef } from "react";
import { useInView, motion } from "framer-motion";
import Link from "next/link";
import { useStore } from "@/lib/store";

const LINKS = [
  { label: "Services", href: "/#services" },
  { label: "Products", href: "/#products" },
  { label: "For Schools", href: "/schools" },
  { label: "Open Source", href: "/#opensource" },
  { label: "Research", href: "/#research" },
  { label: "About", href: "/about" },
  { label: "Team", href: "/team" },
  { label: "Contact", href: "/contact" },
];

const year = new Date().getFullYear();

export function FooterSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section ref={ref} className="k-section">
      <div className="absolute inset-0 bg-gradient-to-b from-[#060914]/50 to-[#060914]" />
      <div className="k-container">
        <motion.div
          className="klyven-card rounded-3xl px-9 py-11 text-center md:px-16 md:py-14"
          style={{
            transform: isInView ? "translateY(0)" : "translateY(30px)",
            opacity: isInView ? 1 : 0,
            transition: "all 0.8s cubic-bezier(0.16,1,0.3,1)",
          }}
        >
          <span
            className="block text-[clamp(3.5rem,11vw,8.5rem)] font-extralight leading-[0.85] tracking-[-0.06em] text-white"
            style={{
              filter: "drop-shadow(0 0 40px rgba(0,212,255,0.08))",
            }}
          >
            KLYVEN
          </span>
          <div className="mx-auto mt-6 h-px w-16 bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent" />
          <div className="mt-8 flex flex-wrap justify-center gap-x-7 gap-y-3">
            {LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-[11px] uppercase tracking-[0.25em] text-blue-100/55 transition-all duration-300 hover:text-blue-100/95 md:text-xs"
                onMouseEnter={() => useStore.getState().setCursorVariant("hover")}
                onMouseLeave={() => useStore.getState().setCursorVariant("default")}
              >
                {link.label}
              </Link>
            ))}
          </div>
          <p className="mt-8 text-[10px] uppercase tracking-[0.25em] text-blue-100/25">
            &copy; {year} KLYVEN. All rights reserved.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
