"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import { useStore } from "@/lib/store";

const EASE = [0.16, 1, 0.3, 1] as const;

const capabilities = [
  {
    index: "01",
    title: "School Management Systems",
    body: "Admissions, attendance, grading, timetables — the core systems that run your campus, engineered around how your school actually works.",
  },
  {
    index: "02",
    title: "Learning & Classroom Platforms",
    body: "Assignments, resources, and communication in one clear space — built so teachers and students stay on the same page.",
  },
  {
    index: "03",
    title: "Student · Parent · Admin Portals",
    body: "One place for the whole school. Progress, schedules, fees, and announcements without the clutter of off-the-shelf suites.",
  },
  {
    index: "04",
    title: "Custom Tools & Integrations",
    body: "Software that plugs into what you already use — and fills the exact gaps that generic tools could never cover.",
  },
];

const steps = ["Consult", "Design", "Build", "Deploy", "Support"];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.12,
      duration: 0.8,
      ease: EASE,
    },
  }),
};

export function SchoolsContent() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <div ref={ref} className="w-full">
      {/* Hero */}
      <section className="k-section">
        <div className="k-ambient">
          <span className="k-orb k-orb-cyan k-orb-a" />
          <span className="k-orb k-orb-violet k-orb-b" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#060914]/50 via-transparent to-[#060914]/60" />
        <div className="k-container text-center">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: EASE }}
            className="k-eyebrow inline-block text-cyan-400/70"
          >
            KLYVEN × Education
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, ease: EASE, delay: 0.1 }}
            className="k-heading"
          >
            Software built for{" "}
            <span className="k-shimmer-text k-shimmer-cyan">your school</span>
          </motion.h1>
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={isInView ? { scaleX: 1, opacity: 1 } : {}}
            transition={{ duration: 0.8, ease: EASE, delay: 0.3 }}
            className="mx-auto mt-6 h-px w-16 bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent"
          />
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: EASE, delay: 0.35 }}
            className="k-body mx-auto mt-6 max-w-2xl"
          >
            KLYVEN custom-builds software for schools — from the systems that
            run your campus to the tools your teachers and students use every
            day. No bloated suites. No one-size-fits-all.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: EASE, delay: 0.5 }}
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <Link
              href="/classsync/"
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
              See ClassSync <span aria-hidden="true">↗</span>
            </Link>
            <Link
              href="/contact"
              className="k-button text-white"
              style={{
                background: "rgba(0,212,255,0.15)",
                border: "1px solid rgba(0,212,255,0.3)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(0,212,255,0.25)";
                e.currentTarget.style.borderColor = "rgba(0,212,255,0.5)";
                e.currentTarget.style.boxShadow = "0 0 30px rgba(0,212,255,0.15)";
                useStore.getState().setCursorVariant("hover");
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "rgba(0,212,255,0.15)";
                e.currentTarget.style.borderColor = "rgba(0,212,255,0.3)";
                e.currentTarget.style.boxShadow = "none";
                useStore.getState().setCursorVariant("default");
              }}
            >
              Get in Touch
            </Link>
            <a
              href="#capabilities"
              className="k-button text-blue-100/60"
              style={{ border: "1px solid rgba(255,255,255,0.1)" }}
              onMouseEnter={() => useStore.getState().setCursorVariant("hover")}
              onMouseLeave={() => useStore.getState().setCursorVariant("default")}
            >
              Learn More
            </a>
          </motion.div>
        </div>
      </section>

      {/* Capabilities */}
      <section id="capabilities" className="relative w-full px-4 py-20 md:px-6 md:py-28">
        <div className="k-ambient">
          <span className="k-orb k-orb-cyan k-orb-c" />
        </div>
        <div className="k-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: EASE }}
            className="mb-12 md:mb-16"
          >
            <span className="k-eyebrow text-cyan-400/70">
              What we build
            </span>
            <h2 className="k-heading">
              The Campus <span className="k-shimmer-text k-shimmer-cyan">Spec</span>
            </h2>
          </motion.div>

          <div className="space-y-0">
            {capabilities.map((cap, i) => (
              <motion.div
                key={cap.index}
                variants={fadeUp}
                custom={i}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                className="k-cap-row grid grid-cols-12 gap-4 border-t px-4 py-9 md:px-6 md:py-10"
                style={{ borderColor: "rgba(255,255,255,0.08)" }}
                onMouseEnter={() => useStore.getState().setCursorVariant("hover")}
                onMouseLeave={() => useStore.getState().setCursorVariant("default")}
              >
                <div className="col-span-12 md:col-span-2">
                  <span className="k-cap-num text-4xl font-extralight text-cyan-400/40">
                    {cap.index}
                  </span>
                </div>
                <div className="col-span-12 md:col-span-4">
                  <h3 className="text-lg font-extralight leading-snug tracking-[0.02em] text-white md:text-xl">
                    {cap.title}
                  </h3>
                </div>
                <div className="col-span-12 md:col-span-6">
                  <p className="k-body">{cap.body}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="relative w-full px-4 py-20 md:px-6 md:py-28">
        <div className="k-ambient">
          <span className="k-orb k-orb-violet k-orb-b" />
        </div>
        <div className="k-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: EASE }}
            className="mb-12 md:mb-16"
          >
            <span className="k-eyebrow text-cyan-400/70">
              How we work
            </span>
            <h2 className="k-heading">
              The build <span className="k-shimmer-text k-shimmer-cyan">sequence</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: EASE, delay: 0.2 }}
            className="klyven-card rounded-3xl px-8 py-10 md:px-14 md:py-14"
          >
            <div className="relative grid grid-cols-2 gap-8 sm:grid-cols-5">
              <div className="k-flow-line absolute left-[10%] right-[10%] top-[18px] hidden h-px sm:block" />
              <span className="k-flow-dot hidden sm:block" aria-hidden="true" />
              {steps.map((step, i) => (
                <div key={step} className="k-process-step relative text-center">
                  <span
                    className="k-step-node relative inline-flex h-10 w-10 items-center justify-center rounded-full text-xs text-cyan-400"
                    style={{
                      background: "#060914",
                      border: "1px solid rgba(0,212,255,0.3)",
                    }}
                  >
                    {i + 1}
                  </span>
                  <p className="mt-4 text-[11px] uppercase tracking-[0.2em] text-blue-100/70">
                    {step}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative w-full px-4 py-20 md:px-6 md:py-28">
        <div className="k-ambient">
          <span className="k-orb k-orb-cyan k-orb-a" />
        </div>
        <div className="k-container text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: EASE, delay: 0.2 }}
            className="klyven-card k-sheen rounded-3xl px-8 py-9 md:px-14 md:py-12"
          >
            <h2 className="text-2xl font-extralight leading-snug tracking-[-0.02em] text-white md:text-3xl">
              Let&apos;s build your{" "}
              <span className="k-shimmer-text k-shimmer-cyan">school&apos;s software</span>
            </h2>
            <p className="k-body mx-auto mt-5 max-w-xl">
              Tell us how your school works and what needs fixing — we&apos;ll
              design the right software around it.
            </p>
            <Link
              href="/contact"
              className="k-button mt-8 text-white"
              style={{
                background: "rgba(0,212,255,0.15)",
                border: "1px solid rgba(0,212,255,0.3)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(0,212,255,0.25)";
                e.currentTarget.style.borderColor = "rgba(0,212,255,0.5)";
                e.currentTarget.style.boxShadow = "0 0 30px rgba(0,212,255,0.15)";
                useStore.getState().setCursorVariant("hover");
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "rgba(0,212,255,0.15)";
                e.currentTarget.style.borderColor = "rgba(0,212,255,0.3)";
                e.currentTarget.style.boxShadow = "none";
                useStore.getState().setCursorVariant("default");
              }}
            >
              Get Started
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
