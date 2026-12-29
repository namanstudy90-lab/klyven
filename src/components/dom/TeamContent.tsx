"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import { useStore } from "@/lib/store";

const founders = [
  {
    name: "Naman Sharma",
    role: "Founder",
    bio: "Naman Sharma founded KLYVEN with the conviction that software should be built to last — fast, intelligent, and open. He drives the vision for AI-native platforms and real-time systems.",
    instagram: "https://www.instagram.com/naman.infinity",
    instagramHandle: "@naman.infinity",
    accent: "#00d4ff",
  },
  {
    name: "Ayush Mishra",
    role: "Founder",
    bio: "Ayush Mishra founded KLYVEN to reshape how people and communities interact with technology. He focuses on products, operating systems, and experiences built for the future.",
    instagram: null,
    instagramHandle: null,
    accent: "#7b2ff7",
  },
];

export function TeamContent() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="k-section">
      <div className="k-ambient">
        <span className="k-orb k-orb-cyan k-orb-a" />
        <span className="k-orb k-orb-violet k-orb-b" />
      </div>
      <div className="k-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="k-eyebrow" style={{ color: "rgba(0, 212, 255, 0.7)" }}>
            Founders &amp; Team
          </span>
          <h1 className="k-heading">
            Built by <span className="k-shimmer-text k-shimmer-cyan">Founders</span>
          </h1>
          <div
            className="mt-6 h-px w-24"
            style={{
              background:
                "linear-gradient(to right, rgba(0,212,255,0.4), transparent)",
            }}
          />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{
            delay: 0.15,
            duration: 0.8,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="k-body mt-8 max-w-3xl"
        >
          KLYVEN was founded by{" "}
          <strong className="text-white">Naman Sharma</strong> and{" "}
          <strong className="text-white">Ayush Mishra</strong> with a mission to
          build and ship real products — and publish the research behind them, in the open.
          They are building the leadership team today — currently hiring a CEO
          and co-founders to scale what&apos;s next.
        </motion.p>

        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 md:gap-8">
          {founders.map((founder, i) => (
            <motion.div
              key={founder.name}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                delay: 0.3 + i * 0.2,
                duration: 0.9,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="klyven-card rounded-3xl p-9 md:p-12"
              style={{ borderColor: `${founder.accent}22` }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = `${founder.accent}55`;
                useStore.getState().setCursorVariant("hover");
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = `${founder.accent}22`;
                useStore.getState().setCursorVariant("default");
              }}
            >
              <div className="flex items-center gap-6">
                <div
                  className="k-avatar-orb flex h-16 w-16 shrink-0 items-center justify-center rounded-full text-xl font-extralight"
                  style={{
                    background: `linear-gradient(135deg, ${founder.accent}33, rgba(123,47,247,0.2))`,
                    border: `1px solid ${founder.accent}55`,
                    color: "#fff",
                    boxShadow: `0 0 30px ${founder.accent}22`,
                  }}
                >
                  {founder.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
                <div>
                  <h2 className="text-xl tracking-[0.05em] text-white md:text-2xl">
                    {founder.name}
                  </h2>
                  <span
                    className="text-[10px] tracking-[0.25em] uppercase"
                    style={{ color: founder.accent }}
                  >
                    {founder.role}
                  </span>
                </div>
              </div>
              <p className="k-body mt-6">{founder.bio}</p>
              {founder.instagram ? (
                <a
                  href={founder.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="k-button mt-8 text-[11px]"
                  style={{
                    background: `${founder.accent}15`,
                    border: `1px solid ${founder.accent}35`,
                    color: founder.accent,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = `${founder.accent}25`;
                    e.currentTarget.style.boxShadow = `0 0 20px ${founder.accent}22`;
                    useStore.getState().setCursorVariant("hover");
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = `${founder.accent}15`;
                    e.currentTarget.style.boxShadow = "none";
                    useStore.getState().setCursorVariant("default");
                  }}
                >
                  {founder.instagramHandle}
                  <span>→</span>
                </a>
              ) : (
                <span
                  className="k-button mt-8 text-[11px]"
                  style={{
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.12)",
                    color: "rgba(200,220,255,0.5)",
                  }}
                >
                  Coming soon
                </span>
              )}
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{
            delay: 0.8,
            duration: 0.8,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="klyven-card k-sheen mt-12 rounded-3xl p-9 md:p-12"
        >
          <p
            className="k-eyebrow"
            style={{ color: "rgba(0, 212, 255, 0.8)" }}
          >
            We&apos;re hiring
          </p>
          <p className="k-body mt-4">
            KLYVEN is growing its leadership. We&apos;re hiring a{" "}
            <strong className="text-white">CEO</strong> and additional{" "}
            <strong className="text-white">co-founders</strong> to help build the
            next generation of software. If that sounds like you,{" "}
            <Link
              href="/contact"
              className="text-cyan-400 hover:text-cyan-300 transition-colors duration-300"
            >
              get in touch
            </Link>{" "}
            — we&apos;d love to talk.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
