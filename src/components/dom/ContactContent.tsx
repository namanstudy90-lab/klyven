"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useStore } from "@/lib/store";

const CONTACT_EMAIL = "Klyven4UU@gmail.com";

const channels = [
  {
    label: "Official Brand",
    handle: "@klyvenofficial",
    body: "Follow KLYVEN's official Instagram for updates.",
    href: "https://www.instagram.com/klyvenofficial",
    accent: "#00d4ff",
    icon: "◈",
  },
  {
    label: "Founder",
    handle: "@naman.infinity",
    body: "Reach Naman Sharma, founder of KLYVEN.",
    href: "https://www.instagram.com/naman.infinity",
    accent: "#ff2d78",
    icon: "◆",
  },
  {
    label: "Founder",
    handle: "@ayush.mishra7532",
    body: "Reach Ayush Mishra, founder of KLYVEN.",
    href: "https://www.instagram.com/ayush.mishra7532",
    accent: "#7b2ff7",
    icon: "◆",
  },
];

export function ContactContent() {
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
            Get in Touch
          </span>
          <h1 className="k-heading">
            Let&apos;s <span className="k-shimmer-text k-shimmer-cyan">Connect</span>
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
          className="k-body mt-8 max-w-2xl"
        >
          Whether you&apos;re a founder, developer, or dreamer with the next big
          idea, we&apos;d love to hear from you. Reach us by email or on
          Instagram.
        </motion.p>

        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 md:gap-8">
          {channels.map((channel, i) => (
            <motion.a
              key={channel.handle}
              href={channel.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                delay: 0.3 + i * 0.2,
                duration: 0.9,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="klyven-card block rounded-3xl p-9 md:p-12"
              style={{ borderColor: `${channel.accent}22` }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = `${channel.accent}55`;
                useStore.getState().setCursorVariant("hover");
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = `${channel.accent}22`;
                useStore.getState().setCursorVariant("default");
              }}
            >
              <span
                className="k-icon-float mb-5 block text-3xl"
                style={{ color: `${channel.accent}88`, animationDelay: `${i * 0.5}s` }}
              >
                {channel.icon}
              </span>
              <span
                className="text-[10px] tracking-[0.25em] uppercase"
                style={{ color: `${channel.accent}`, opacity: 0.8 }}
              >
                {channel.label}
              </span>
              <h2 className="mt-3 text-xl text-white md:text-2xl">{channel.handle}</h2>
              <p className="k-body mt-3">{channel.body}</p>
            </motion.a>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{
            delay: 0.7,
            duration: 0.8,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="klyven-card k-sheen mt-12 rounded-3xl p-9 md:p-12"
        >
          <span
            className="k-eyebrow"
            style={{ color: "rgba(0, 212, 255, 0.8)" }}
          >
            Official Email
          </span>
          <p className="k-body mt-4">
            Prefer email? Reach us directly at{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="font-medium text-cyan-400 hover:text-cyan-300 transition-colors duration-300"
            >
              {CONTACT_EMAIL}
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
