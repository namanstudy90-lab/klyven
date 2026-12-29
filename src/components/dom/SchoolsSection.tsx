"use client";

import { useRef } from "react";
import { useInView, motion } from "framer-motion";
import Link from "next/link";
import { useStore } from "@/lib/store";

export function SchoolsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="schools" ref={ref} className="k-section">
      <div className="k-ambient">
        <span className="k-orb k-orb-cyan k-orb-a" />
        <span className="k-orb k-orb-violet k-orb-b" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-[#060914]/40 via-[#060914]/50 to-[#060914]/40" />
      <div className="k-container text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="k-eyebrow text-cyan-400/70">For Schools</span>
          <div className="mt-4 h-px w-14 mx-auto bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent" />
        </motion.div>
        <motion.div
          className="klyven-card k-sheen mt-6 rounded-3xl px-9 py-10 md:px-16 md:py-14"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
        >
          <h2 className="k-heading mt-0">
            A brighter way to build{" "}
            <span className="k-shimmer-text k-shimmer-cyan">school software</span>
          </h2>
          <p className="k-body mx-auto mt-6 max-w-2xl">
            KLYVEN builds software for schools — from custom campus systems to
            ClassSync, our first education product that turns a teacher&apos;s
            recorded class into a clear, animated lesson that never wastes a
            day.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/schools/"
              className="k-button text-white"
              style={{
                background: "rgba(0,212,255,0.2)",
                border: "1px solid rgba(0,212,255,0.45)",
                boxShadow: "0 0 30px rgba(0,212,255,0.08)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(0,212,255,0.32)";
                e.currentTarget.style.borderColor = "rgba(0,212,255,0.7)";
                e.currentTarget.style.boxShadow = "0 0 40px rgba(0,212,255,0.2)";
                useStore.getState().setCursorVariant("hover");
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "rgba(0,212,255,0.2)";
                e.currentTarget.style.borderColor = "rgba(0,212,255,0.45)";
                e.currentTarget.style.boxShadow = "0 0 30px rgba(0,212,255,0.08)";
                useStore.getState().setCursorVariant("default");
              }}
            >
              Explore For Schools <span aria-hidden="true">↗</span>
            </Link>
            <Link
              href="/classsync/"
              className="k-button text-cyan-300"
              style={{
                background: "rgba(0,212,255,0.08)",
                border: "1px solid rgba(0,212,255,0.25)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(0,212,255,0.16)";
                e.currentTarget.style.borderColor = "rgba(0,212,255,0.45)";
                useStore.getState().setCursorVariant("hover");
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "rgba(0,212,255,0.08)";
                e.currentTarget.style.borderColor = "rgba(0,212,255,0.25)";
                useStore.getState().setCursorVariant("default");
              }}
            >
              Explore ClassSync
            </Link>
            <Link
              href="/contact/"
              className="k-button text-blue-100/70"
              style={{ border: "1px solid rgba(255,255,255,0.14)" }}
              onMouseEnter={() => useStore.getState().setCursorVariant("hover")}
              onMouseLeave={() => useStore.getState().setCursorVariant("default")}
            >
              Talk to KLYVEN
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
