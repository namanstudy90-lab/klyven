"use client";

import { useRef } from "react";
import { useInView, motion } from "framer-motion";
import { useStore } from "@/lib/store";

export function ResearchSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="research" ref={ref} className="k-section">
      <div className="absolute inset-0 bg-gradient-to-b from-[#060914]/30 via-[#060914]/50 to-[#060914]/30" />
      <motion.div
        className="k-container text-center"
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="klyven-card rounded-3xl px-9 py-10 md:px-16 md:py-14">
          <span className="mb-4 block text-4xl text-cyan-400/70">⌗</span>
          <h2 className="k-heading mt-0">
            Research in the <span className="text-cyan-400">Open</span>
          </h2>
          <div className="mt-6 h-px w-20 mx-auto bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent" />
          <p className="k-body mx-auto mt-6 max-w-2xl">
            We don&apos;t just build products — we publish the engineering and
            research behind them. From AI at 4GB scale to the systems that power
            what we ship, our work is open for anyone to read, reuse, and build on.
          </p>
          <a
            href="https://github.com/namanstudy90-lab/Project-Sparrow/tree/master/4GB-AI"
            target="_blank"
            rel="noopener noreferrer"
            className="k-button mt-10 text-blue-100/80"
            style={{
              background: "rgba(0, 212, 255, 0.1)",
              border: "1px solid rgba(0, 212, 255, 0.25)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "rgba(0, 212, 255, 0.2)";
              e.currentTarget.style.borderColor = "rgba(0, 212, 255, 0.5)";
              useStore.getState().setCursorVariant("hover");
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "rgba(0, 212, 255, 0.1)";
              e.currentTarget.style.borderColor = "rgba(0, 212, 255, 0.25)";
              useStore.getState().setCursorVariant("default");
            }}
          >
            View Research
          </a>
        </div>
      </motion.div>
    </section>
  );
}
