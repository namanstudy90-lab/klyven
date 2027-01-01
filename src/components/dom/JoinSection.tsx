"use client";

import { useRef } from "react";
import { useInView, motion } from "framer-motion";
import Link from "next/link";
import { JOIN_ROLES } from "@/lib/constants";
import { useStore } from "@/lib/store";

export function JoinSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="join" ref={ref} className="k-section">
      <div className="absolute inset-0 bg-gradient-to-b from-[#060914]/40 via-[#060914]/50 to-[#060914]/40" />
      <div className="k-container">
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-14">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="k-eyebrow text-cyan-400/70">Join the Team</span>
            <div className="mt-4 h-px w-14 bg-gradient-to-r from-cyan-400/50 to-transparent" />
            <h2 className="k-heading">
              Build the <span className="text-cyan-400">Future</span>
              <br />
              With Us
            </h2>
            <p className="k-body mt-6 max-w-lg">
              We&apos;re looking for brilliant minds to shape the next generation of
              software, operating systems, and digital products. If you dream in
              code and think beyond the horizon, come build with us.
            </p>
            <Link
              href="/contact/"
              className="k-button mt-8 text-blue-100/80"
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
              View Open Roles
            </Link>
          </motion.div>
          <motion.div
            className="space-y-4"
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          >
            {JOIN_ROLES.map((role, i) => (
              <Link
                key={role}
                href="/contact/"
                className="klyven-card block rounded-2xl px-8 py-6 md:px-10 md:py-7"
                style={{
                  transform: isInView ? "translateX(0)" : "translateX(20px)",
                  opacity: isInView ? 1 : 0,
                  transition: `all 0.6s cubic-bezier(0.16,1,0.3,1) ${i * 0.1 + 0.3}s`,
                }}
                onMouseEnter={() => useStore.getState().setCursorVariant("hover")}
                onMouseLeave={() => useStore.getState().setCursorVariant("default")}
              >
                <span className="text-sm uppercase tracking-[0.12em] text-blue-100/80 md:text-base">
                  {role}
                </span>
                <span className="float-right text-cyan-400/50">→</span>
              </Link>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
