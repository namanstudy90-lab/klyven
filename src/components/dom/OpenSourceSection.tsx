"use client";

import { useRef } from "react";
import { useInView, motion } from "framer-motion";
import { useStore } from "@/lib/store";

export function OpenSourceSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="opensource" ref={ref} className="k-section">
      <div className="absolute inset-0 bg-gradient-to-b from-[#060914]/30 via-[#060914]/50 to-[#060914]/30" />
      <motion.div
        className="k-container text-center"
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="klyven-card rounded-3xl px-9 py-10 md:px-16 md:py-14">
          <span className="mb-4 block text-4xl text-pink-400/70">&lt;/&gt;</span>
          <h2 className="k-heading mt-0">
            Built in the <span className="text-pink-400">Open</span>
          </h2>
          <div className="mt-6 h-px w-20 mx-auto bg-gradient-to-r from-transparent via-pink-400/50 to-transparent" />
          <p className="k-body mx-auto mt-6 max-w-2xl">
            We believe great software should be shared. Our tools, libraries, and frameworks
            are open source and free for everyone — and our commercial products fund the work
            that keeps them that way. A healthy mix of open and sustainable.
          </p>
          <a
            href="https://github.com/klyven"
            target="_blank"
            rel="noopener noreferrer"
            className="k-button mt-10 text-blue-100/80"
            style={{
              background: "rgba(255, 45, 120, 0.1)",
              border: "1px solid rgba(255, 45, 120, 0.25)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "rgba(255, 45, 120, 0.2)";
              e.currentTarget.style.borderColor = "rgba(255, 45, 120, 0.5)";
              useStore.getState().setCursorVariant("hover");
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "rgba(255, 45, 120, 0.1)";
              e.currentTarget.style.borderColor = "rgba(255, 45, 120, 0.25)";
              useStore.getState().setCursorVariant("default");
            }}
          >
            Browse GitHub
          </a>
        </div>
      </motion.div>
    </section>
  );
}
