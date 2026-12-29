"use client";

import { useRef } from "react";
import { useInView, motion } from "framer-motion";

const POSTS = [
  {
    title: "Team of Lions — The Mindset",
    date: "July 5, 2026",
    summary: "We don't follow trends. We forge them. A pack of relentless builders shaping tomorrow's technology — built in the open, impact undeniable.",
    tags: ["lions", "mindset"],
  },
  {
    title: "Pikoo OS — Your Personal AI Operating System",
    date: "July 4, 2026",
    summary: "A ground-up AI-integrated desktop OS that learns from you, adapts to your workflow, and thinks beside you — like having your own Jarvis.",
    tags: ["product", "pikoo"],
  },
  {
    title: "Built Different. Built to Dominate.",
    date: "July 3, 2026",
    summary: "KLYVEN exists to shape tomorrow's technology — from Nexcarto delivering everyday essentials locally to an ecosystem of tools that solve real problems.",
    tags: ["company", "vision"],
  },
];

export function BlogSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="blog" ref={ref} className="k-section">
      <div className="absolute inset-0 bg-gradient-to-b from-[#060914]/40 via-[#060914]/50 to-[#060914]/40" />
      <motion.div
        className="relative mb-12 text-center md:mb-16"
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <span className="k-eyebrow text-cyan-400/70">Latest Updates</span>
        <div className="mt-4 h-px w-14 mx-auto bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent" />
        <h2 className="k-heading">Blog &amp; News</h2>
      </motion.div>
      <div className="k-container grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
        {POSTS.map((post, i) => (
          <motion.article
            key={post.title}
            className="klyven-card flex flex-col rounded-3xl px-9 py-9 md:px-11 md:py-11"
            style={{
              transform: isInView ? "translateY(0)" : `translateY(${50 * (i + 1)}px)`,
              opacity: isInView ? 1 : 0,
              transition: `all 0.8s cubic-bezier(0.16,1,0.3,1) ${i * 0.15}s`,
            }}
          >
            <h3 className="mb-4 text-lg font-normal leading-snug text-white">
              {post.title}
            </h3>
            <p className="mb-5 text-xs uppercase tracking-[0.15em] text-blue-100/45">
              {post.date}
            </p>
            <p className="k-body flex-1">{post.summary}</p>
            <div className="mt-7 flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.15em]"
                  style={{
                    background: "rgba(0, 212, 255, 0.06)",
                    border: "1px solid rgba(0, 212, 255, 0.12)",
                    color: "rgba(0, 212, 255, 0.7)",
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
