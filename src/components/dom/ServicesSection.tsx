"use client";

import { useRef } from "react";
import { useInView, motion } from "framer-motion";
import { SERVICES } from "@/lib/constants";
import { useStore } from "@/lib/store";

export function ServicesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="services" ref={ref} className="k-section">
      <div className="absolute inset-0 bg-gradient-to-b from-[#060914]/40 via-[#060914]/50 to-[#060914]/40" />
      <motion.div
        className="relative mb-12 text-center md:mb-16"
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <span className="k-eyebrow text-cyan-400/70">What We Build</span>
        <div className="mt-4 h-px w-14 mx-auto bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent" />
        <h2 className="k-heading">Services &amp; Platforms</h2>
      </motion.div>
      <div className="k-container">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-6">
          {SERVICES.map((service, i) => (
            <div
              key={service.title}
              className="klyven-card flex flex-1 flex-col rounded-3xl px-9 py-9 md:px-12 md:py-12"
              style={{
                transform: isInView ? "translateY(0)" : `translateY(${50 * (i + 1)}px)`,
                opacity: isInView ? 1 : 0,
                transition: `all 0.8s cubic-bezier(0.16,1,0.3,1) ${i * 0.15}s`,
              }}
              onMouseEnter={() => useStore.getState().setCursorVariant("hover")}
              onMouseLeave={() => useStore.getState().setCursorVariant("default")}
            >
              <span className="mb-6 block text-3xl text-cyan-400/80">{service.icon}</span>
              <h3 className="mb-4 text-lg font-normal uppercase tracking-[0.12em] text-white md:text-xl">
                {service.title}
              </h3>
              <p className="k-body">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
