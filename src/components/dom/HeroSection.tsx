"use client";

import Link from "next/link";
import { useStore } from "@/lib/store";

export function HeroSection() {
  const scrollProgress = useStore((s) => s.scrollProgress);
  const local = Math.max(0, Math.min(1, scrollProgress * 4));
  const opacity = Math.max(0, 1 - local * 2);
  const y = local * 60;

  return (
    <section className="relative w-full h-screen flex items-center justify-center select-none overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#060914]/60 via-transparent to-[#060914]/60" />
      <div className="relative text-center" style={{ opacity, transform: `translateY(${y}px)` }}>
        <h1 className="text-center k-hero-rise">
          <span
            className="block bg-gradient-to-b from-white via-[#a0c4ff] to-[#00d4ff] bg-clip-text text-transparent text-[clamp(5rem,15vw,13rem)] font-extralight tracking-[-0.06em] leading-[0.8]"
            style={{ filter: "drop-shadow(0 0 40px rgba(0,212,255,0.2))" }}
          >
            KLYVEN
          </span>
          <span className="block h-px w-20 bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent" />
          <span className="block text-sm tracking-[0.45em] uppercase text-white/70">
            Build the Future
          </span>
        </h1>
        <p className="k-hero-rise k-hero-delay-1 text-[11px] tracking-[0.3em] uppercase text-white/30">
          Software · OS · Digital Products
        </p>
        <p className="k-hero-rise k-hero-delay-2 text-[11px] tracking-[0.3em] uppercase text-white/40">
          Founded by Naman Sharma &amp; Ayush Mishra
        </p>
        <p className="k-hero-rise k-hero-delay-2 max-w-xl mx-auto text-sm leading-relaxed text-blue-100/65">
          KLYVEN is an AI software company building ClassSync for schools,
          Nexcarto, Pikoo OS, and open-source tools.
        </p>
        <div className="k-hero-rise k-hero-delay-3 mt-8">
          <Link
            href="/#services"
            className="inline-flex items-center justify-center px-10 py-4 rounded-full text-xs tracking-[0.3em] uppercase transition-all duration-500"
            style={{
              background: "linear-gradient(135deg, rgba(0,212,255,0.2), rgba(123,47,247,0.2))",
              border: "1px solid rgba(0,212,255,0.35)",
              color: "#fff",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "linear-gradient(135deg, rgba(0,212,255,0.35), rgba(123,47,247,0.35))";
              e.currentTarget.style.borderColor = "rgba(0,212,255,0.6)";
              e.currentTarget.style.boxShadow = "0 0 40px rgba(0,212,255,0.2)";
              useStore.getState().setCursorVariant("hover");
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "linear-gradient(135deg, rgba(0,212,255,0.2), rgba(123,47,247,0.2))";
              e.currentTarget.style.borderColor = "rgba(0,212,255,0.35)";
              e.currentTarget.style.boxShadow = "none";
              useStore.getState().setCursorVariant("default");
            }}
          >
            Explore Our World
          </Link>
        </div>
      </div>
      <div
        className="absolute bottom-6 left-0 right-0 flex flex-col items-center gap-2 transition-opacity duration-500"
        style={{ opacity: local > 0 ? 0 : 0.7 }}
      >
        <div className="w-px h-12 bg-gradient-to-b from-cyan-400/50 to-transparent" />
        <span className="text-[10px] tracking-[0.3em] uppercase text-cyan-400/50">Scroll</span>
      </div>
    </section>
  );
}
