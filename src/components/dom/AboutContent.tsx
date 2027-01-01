"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import { useStore } from "@/lib/store";

const values = [
  {
    title: "Build in the Open",
    body: "Tools and libraries should be shared freely. Our open-source work is MIT-licensed and community-driven — because great software belongs to everyone.",
    icon: "&lt;/&gt;",
  },
  {
    title: "Engineer for Scale",
    body: "From real-time systems to AI-native platforms, we design software that is fast, reliable, and secure by default — built to last, not to demo.",
    icon: "◇",
  },
  {
    title: "Balance Open & Commercial",
    body: "Our commercial products fund the work. Open source stays free where it should be; premium platforms carry their own value — a sustainable mix.",
    icon: "◈",
  },
  {
    title: "Think Beyond the Horizon",
    body: "We don't follow trends. We shape them — operating systems, AI products, and digital platforms that redefine what software can do.",
    icon: "◆",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.12,
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  }),
};

export function AboutContent() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="k-section">
      <div className="k-ambient">
        <span className="k-orb k-orb-violet k-orb-a" />
        <span className="k-orb k-orb-cyan k-orb-b" />
      </div>
      <div className="k-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="k-eyebrow" style={{ color: "rgba(0, 212, 255, 0.7)" }}>
            Our Mission
          </span>
          <h1 className="k-heading">
            Engineering the <span className="k-shimmer-text k-shimmer-violet">Future</span>
          </h1>
          <div
            className="mt-6 h-px w-24"
            style={{
              background:
                "linear-gradient(to right, rgba(123,47,247,0.4), transparent)",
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
          <Link href="/team/" className="text-cyan-400 hover:text-cyan-300 transition-colors duration-300">
            Naman Sharma
          </Link>{" "}
          and{" "}
          <Link href="/team/" className="text-cyan-400 hover:text-cyan-300 transition-colors duration-300">
            Ayush Mishra
          </Link>{" "}
          in 2026 with a simple conviction: that the next generation of software
          shouldn&apos;t be held back by yesterday&apos;s architecture. We work at every
          level of the stack — from custom software and AI-native platforms to
          operating systems and digital products that connect communities.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{
            delay: 0.3,
            duration: 0.8,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="klyven-card k-sheen mt-12 rounded-3xl p-9 md:p-12"
        >
          <h2 className="text-xl font-extralight tracking-[-0.02em] text-white md:text-2xl">
            Open Source <span style={{ color: "#00d4ff" }}>&amp;</span>{" "}
            Commercial
          </h2>
          <p className="k-body mt-4">
            We&apos;re not purely non-profit, and not purely closed. KLYVEN
            strikes a deliberate balance: our{" "}
            <strong className="text-white">tools, libraries, and frameworks</strong> are
            free and open source for the community, while our{" "}
            <strong className="text-white">platforms and products</strong> like
            Nexcarto and Pikoo OS are commercial — revenue that keeps the open
            work sustainable and the whole ecosystem thriving.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 md:gap-8">
          {values.map((value, i) => (
            <motion.div
              key={value.title}
              custom={i + 3}
              variants={fadeUp}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              className="klyven-card rounded-3xl p-9 md:p-12"
              style={{ borderColor: "rgba(123, 47, 247, 0.18)" }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "rgba(123, 47, 247, 0.4)";
                useStore.getState().setCursorVariant("hover");
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "rgba(123, 47, 247, 0.18)";
                useStore.getState().setCursorVariant("default");
              }}
            >
              <span
                className="k-icon-float mb-4 block text-2xl text-violet-400/70"
                style={{ animationDelay: `${i * 0.5}s` }}
              >
                {value.icon}
              </span>
              <h3 className="text-base uppercase tracking-[0.08em] text-white md:text-lg">
                {value.title}
              </h3>
              <p className="k-body mt-4">{value.body}</p>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{
            delay: 0.8,
            duration: 0.8,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="k-body mt-12 max-w-3xl"
        >
          As a parent company, KLYVEN builds and ships real products — and
          publishes the research behind them, in the open. We&apos;re always glad
          to connect with people who share that ambition.{" "}
          <Link href="/contact/" className="text-cyan-400 hover:text-cyan-300 transition-colors duration-300">
            Get in touch
          </Link>{" "}
          to be part of what&apos;s next.
        </motion.p>

        <div className="mt-20" id="faq">
          <span className="k-eyebrow" style={{ color: "rgba(0, 212, 255, 0.7)" }}>
            FAQ
          </span>
          <h2 className="k-heading mt-4">
            Questions, <span className="k-shimmer-text k-shimmer-violet">answered.</span>
          </h2>

          <div className="mt-10 space-y-4">
            {[
              {
                q: "What is KLYVEN?",
                a: "KLYVEN is an AI software company founded in 2026 by Naman Sharma and Ayush Mishra. It builds ClassSync, Nexcarto, Pikoo OS, and open-source developer tools, and publishes its research in the open.",
              },
              {
                q: "Who founded KLYVEN?",
                a: "KLYVEN was founded by Naman Sharma (Co-Founder · Vision & Systems) and Ayush Mishra (Co-Founder · Products & Experience). The wider team includes Vinayak Pandey, Alina Farooqui, Kritarth Kesarwani, and Raunak Kesarwani.",
              },
              {
                q: "What products does KLYVEN build?",
                a: "ClassSync — AI lesson-continuity software for schools; Nexcarto — a local delivery platform; Pikoo OS — a personal AI operating system; and Klyven Tools — free, MIT-licensed open-source tools.",
              },
              {
                q: "Is KLYVEN open source?",
                a: "KLYVEN balances open and commercial work. Klyven Tools, libraries, and frameworks are free and open source under MIT, while Nexcarto and Pikoo OS are commercial — the revenue keeps the open-source work sustainable.",
              },
              {
                q: "How can I contact KLYVEN?",
                a: "Email Klyven4UU@gmail.com, message @klyvenofficial on Instagram, or use the contact page.",
              },
            ].map((item) => (
              <details
                key={item.q}
                className="klyven-card group rounded-2xl px-6 py-5 md:px-8"
                style={{ borderColor: "rgba(0, 212, 255, 0.14)" }}
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-light text-white md:text-lg [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <span
                    aria-hidden="true"
                    className="shrink-0 text-cyan-300/70 transition-transform duration-300 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="k-body mt-3">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
