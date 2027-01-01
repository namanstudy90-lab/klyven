"use client";

import { useRef } from "react";
import { useInView, motion } from "framer-motion";

const STATS = [
  { value: "2026", label: "Founded" },
  { value: "2", label: "Founders" },
  { value: "3", label: "Products & Tools" },
  { value: "Open", label: "Source + Commercial" },
];

export function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" ref={ref} className="k-section">
      <div className="absolute inset-0 bg-gradient-to-b from-[#060914]/40 via-[#060914]/50 to-[#060914]/40" />
      <motion.div
        className="relative mb-12 text-center md:mb-16"
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <span className="k-eyebrow text-violet-400/70">The KLYVEN way</span>
        <div className="mt-4 h-px w-14 mx-auto bg-gradient-to-r from-transparent via-violet-400/50 to-transparent" />
      </motion.div>
      <div className="k-container">
        <div
          className="relative overflow-hidden rounded-3xl px-9 py-10 md:px-16 md:py-14"
          style={{
            background: "linear-gradient(135deg, rgba(16, 20, 42, 0.95), rgba(22, 12, 48, 0.82))",
            border: "1px solid rgba(177, 151, 255, 0.22)",
            backdropFilter: "blur(20px)",
            boxShadow: "0 30px 100px rgba(0,0,0,0.35), 0 0 80px rgba(123,47,247,0.12)",
          }}
        >
          <div className="absolute -right-20 -top-28 h-72 w-72 rounded-full bg-violet-500/20 blur-3xl" />
          <div className="absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-cyan-400/10 blur-3xl" />
          <div className="relative grid gap-10 md:grid-cols-[1.1fr_0.9fr] md:items-center md:gap-12">
            <div>
              <span className="inline-flex rounded-full border border-violet-300/20 bg-violet-300/10 px-4 py-2 text-[10px] uppercase tracking-[0.25em] text-violet-200">
                Make the complex feel possible
              </span>
              <h2 className="k-heading">
                Build what matters{" "}
                <span className="bg-gradient-to-r from-violet-300 via-white to-cyan-300 bg-clip-text text-transparent">
                  next.
                </span>
              </h2>
              <p className="k-body mt-6 max-w-xl">
                KLYVEN is an AI software company founded by{" "}
                <a href="/team/" className="text-cyan-300 transition-colors hover:text-white">Naman Sharma</a>{" "}
                and{" "}
                <a href="/team/" className="text-cyan-300 transition-colors hover:text-white">Ayush Mishra</a>.
                We turn ambitious ideas into products people can actually use.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3 md:gap-4">
              {[
                { label: "Think in systems", color: "#8b7bff" },
                { label: "Ship real products", color: "#62e6ff" },
                { label: "Share what works", color: "#ff78b7" },
                { label: "Stay curious", color: "#ffb86b" },
              ].map((item, i) => (
                <div
                  key={item.label}
                  className="flex min-h-32 flex-col justify-between rounded-2xl p-5"
                  style={{
                    opacity: isInView ? 1 : 0,
                    transform: isInView ? "translateY(0)" : "translateY(20px)",
                    transition: `all 0.6s cubic-bezier(0.16,1,0.3,1) ${i * 0.1}s`,
                    background: `${item.color}12`,
                    border: `1px solid ${item.color}30`,
                  }}
                >
                  <span className="h-3 w-3 rounded-full" style={{ background: item.color, boxShadow: `0 0 18px ${item.color}` }} />
                  <span className="text-sm leading-snug text-white/85">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="relative mt-10 grid grid-cols-2 gap-6 border-t border-white/10 pt-8 md:mt-12 md:grid-cols-4">
            {STATS.map((stat) => (
              <div key={stat.label}>
                <span className="block text-2xl font-extralight tracking-[-0.02em] text-cyan-300 md:text-3xl">{stat.value}</span>
                <span className="mt-2 block text-[10px] uppercase tracking-[0.2em] text-blue-100/50">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
