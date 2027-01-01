"use client";

import { useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import Link from "next/link";
import { useStore } from "@/lib/store";
import { BELIEFS, type TeamMember } from "@/lib/team";

const EASE = [0.16, 1, 0.3, 1] as const;

const reveal = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" } as const,
};

const NAV = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/#products" },
  { label: "ClassSync", href: "/classsync/" },
  { label: "Contact", href: "/contact/" },
];

function portraitNumber(index: number) {
  return String(index + 1).padStart(2, "0");
}

function splitName(name: string) {
  const parts = name.split(" ");
  const last = parts.pop() ?? "";
  return { first: parts.join(" "), last };
}

function slugify(name: string) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function TeamPortrait({
  member,
  index,
  hidePill = false,
}: {
  member: TeamMember;
  index: number;
  hidePill?: boolean;
}) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const num = portraitNumber(index);

  return (
    <div className={`tm-media tm-media--${member.accent}${hidePill ? " tm2-media--clean" : ""}`}>
      <div className="tm-monogram" aria-hidden="true">
        <span className="tm-mono-ring" />
        <span className="tm-mono-ring tm-mono-ring--two" />
        <span className="tm-mono-initials">{member.initials}</span>
        <span className="tm-mono-corner tm-mono-corner--tl">+</span>
        <span className="tm-mono-corner tm-mono-corner--tr">+</span>
        <span className="tm-mono-corner tm-mono-corner--bl">+</span>
        <span className="tm-mono-corner tm-mono-corner--br">+</span>
        <span className="tm-mono-caption">KLYVEN — Portrait {num}</span>
      </div>

      {member.photo && !failed && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={member.photo}
          alt={`${member.name}, ${member.role} at KLYVEN`}
          className={`tm-photo${loaded ? " is-loaded" : ""}`}
          loading={index < 2 ? "eager" : "lazy"}
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
        />
      )}

      {!hidePill && (
        <span className="tm-media-pill">{member.role.split(" · ")[0]}</span>
      )}
    </div>
  );
}

function TimelineMember({
  member,
  index,
  side,
}: {
  member: TeamMember;
  index: number;
  side: "left" | "right";
}) {
  const { first, last } = splitName(member.name);

  return (
    <article
      id={slugify(member.name)}
      className={`tm2-member tm2-member--${side}`}
    >
      <motion.div
        className="tm2-member-photo"
        initial={{ opacity: 0, clipPath: "inset(100% 0% 0% 0%)" }}
        whileInView={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.95, ease: EASE }}
        onMouseEnter={() => useStore.getState().setCursorVariant("hover")}
        onMouseLeave={() => useStore.getState().setCursorVariant("default")}
      >
        <TeamPortrait member={member} index={index} />
      </motion.div>

      <motion.div
        className="tm2-member-copy"
        initial={{ opacity: 0, x: side === "left" ? -28 : 28 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.85, ease: EASE, delay: 0.12 }}
      >
        <span className="tm2-member-index">
          ({portraitNumber(index)}) — {member.role.split(" · ")[0]}
        </span>
        <h3>
          {first} <em>{last}</em>
        </h3>
        <span className="tm2-member-role">{member.role}</span>
        <p>{member.bio}</p>
        <div className="tm2-member-foot">
          <div className="tm2-member-tags">
            {member.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
          {member.instagram && (
            <a
              href={member.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="tm-card-link"
            >
              {member.instagramHandle} <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
      </motion.div>

      <motion.span
        className="tm2-member-node"
        aria-hidden="true"
        initial={{ scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5, ease: EASE }}
      >
        <i />
      </motion.span>
    </article>
  );
}

export function TeamContent({ members }: { members: TeamMember[] }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const featured = members.filter((member) => member.featured);
  const founders = (featured.length ? featured : members).slice(0, 2);
  const founderNames = new Set(founders.map((member) => member.name));
  const others = members.filter((member) => !founderNames.has(member.name));

  const { scrollY, scrollYProgress } = useScroll();
  const { scrollYProgress: stageProgress } = useScroll({
    target: stageRef,
    offset: ["start start", "end end"],
  });
  // Re-wrap so Framer Motion drives this via JS instead of native ViewTimeline
  // WAAPI animations, which clip opacity keyframes outside the mapped range.
  const stage = useTransform(stageProgress, (value) => value);
  const { scrollYProgress: timelineProgress } = useScroll({
    target: timelineRef,
    offset: ["start 72%", "end 82%"],
  });

  // Header wordmark: KLYVEN slides out and TEAM slides in as the page scrolls.
  const wordProgress = useTransform(scrollY, [40, 360], [0, 1]);
  const klyvenY = useTransform(wordProgress, [0, 1], [0, -36]);
  const klyvenOpacity = useTransform(wordProgress, [0, 0.55], [1, 0]);
  const klyvenScale = useTransform(wordProgress, [0, 1], [1, 0.88]);
  const teamY = useTransform(wordProgress, [0, 1], [36, 0]);
  const teamOpacity = useTransform(wordProgress, [0.35, 1], [0, 1]);
  const teamScale = useTransform(wordProgress, [0, 1], [0.88, 1]);

  // Founder scroll stage.
  const leftX = useTransform(stage, [0, 0.5], ["2.5%", "0%"]);
  const rightX = useTransform(stage, [0, 0.5], ["-2.5%", "0%"]);
  const leftRotate = useTransform(stage, [0, 0.5], [2.6, -1.6]);
  const rightRotate = useTransform(stage, [0, 0.5], [-2.6, 1.6]);
  const photoScale = useTransform(stage, [0, 0.5], [1.03, 1]);
  const ghostX = useTransform(stage, [0, 1], [60, -60]);
  const lineScale = useTransform(stage, [0.3, 0.62], [0, 1]);
  const stemScale = useTransform(stage, [0.68, 0.96], [0, 1]);
  const pinScale = useTransform(stage, [0.54, 0.66], [0, 1]);
  const infoOpacity = useTransform(stage, [0.5, 0.7], [0, 1]);
  const infoY = useTransform(stage, [0.5, 0.7], [18, 0]);
  const cueOpacity = useTransform(stage, [0, 0.14], [1, 0]);

  const lineStyle = reduceMotion ? { scaleX: 1 } : { scaleX: lineScale };
  const stemStyle = reduceMotion ? { scaleY: 1 } : { scaleY: stemScale };
  const dotStyle = reduceMotion
    ? { opacity: 1, scale: 1 }
    : { opacity: pinScale, scale: pinScale };
  const infoStyle = reduceMotion
    ? { opacity: 1, y: 0 }
    : { opacity: infoOpacity, y: infoY };

  return (
    <div id="top" className="tm-page tm2-page">
      <header className="tm2-header">
        <div className="tm2-header-inner">
          <Link
            href="/"
            className="tm2-head-link tm2-head-home"
            aria-label="Back to KLYVEN home"
          >
            <span aria-hidden="true">←</span> Home
          </Link>

          <div className="tm2-wordmark" aria-label="KLYVEN — Team">
            <motion.span
              className="tm2-word tm2-word--klyven"
              style={
                reduceMotion
                  ? undefined
                  : {
                      y: klyvenY,
                      opacity: klyvenOpacity,
                      scale: klyvenScale,
                    }
              }
            >
              KLYVEN
            </motion.span>
            <motion.span
              className="tm2-word tm2-word--team"
              style={
                reduceMotion
                  ? undefined
                  : { y: teamY, opacity: teamOpacity, scale: teamScale }
              }
            >
              TEAM
            </motion.span>
          </div>

          <Link href="/contact/" className="tm2-head-cta">
            Let&apos;s talk <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <motion.span
          className="tm2-progress"
          style={reduceMotion ? undefined : { scaleX: scrollYProgress }}
          aria-hidden="true"
        />
      </header>

      <main>
        <h1 className="tm2-sr-only">
          KLYVEN Team —{" "}
          {members.map((member) => `${member.name}, ${member.role}`).join("; ")}
        </h1>

        {/* Pinned founder stage */}
        <section ref={stageRef} className="tm2-stage">
          <div className="tm2-stage-sticky">
            <div className="tm2-ghost-wrap" aria-hidden="true">
              <motion.div
                className="tm2-ghost"
                style={reduceMotion ? undefined : { x: ghostX }}
              >
                People
              </motion.div>
            </div>

            <motion.div
              className="tm2-stage-top"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: EASE }}
            >
              <span className="tm-kicker">
                <i aria-hidden="true" /> The people behind KLYVEN — Est.
                2026
              </span>
            </motion.div>

            <div className="tm2-duo-grid">
              {founders.map((member, i) => (
                <motion.div
                  key={member.name}
                  className={`tm2-photo-cell tm2-photo-cell--${
                    i === 0 ? "left" : "right"
                  }`}
                  initial={{ opacity: 0, y: 44 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.95,
                    ease: EASE,
                    delay: 0.15 + i * 0.12,
                  }}
                >
                  <motion.div
                    className="tm2-photo-inner"
                    style={
                      reduceMotion
                        ? { rotate: i === 0 ? -1.6 : 1.6 }
                        : {
                            x: i === 0 ? leftX : rightX,
                            rotate: i === 0 ? leftRotate : rightRotate,
                            scale: photoScale,
                          }
                    }
                    onMouseEnter={() =>
                      useStore.getState().setCursorVariant("hover")
                    }
                    onMouseLeave={() =>
                      useStore.getState().setCursorVariant("default")
                    }
                  >
                    <TeamPortrait member={member} index={i} hidePill />
                  </motion.div>
                </motion.div>
              ))}

              <div className="tm2-line-row" aria-hidden="true">
                <motion.span className="tm2-hline" style={lineStyle} />
                <motion.span
                  className="tm2-dot tm2-dot--left"
                  style={dotStyle}
                />
                <motion.span
                  className="tm2-dot tm2-dot--right"
                  style={dotStyle}
                />
                <motion.span
                  className="tm2-dot tm2-dot--center"
                  style={dotStyle}
                />
                <motion.span className="tm2-line-label" style={dotStyle}>
                  Founders
                </motion.span>
                <motion.span className="tm2-vline" style={stemStyle} />
              </div>

              {founders.map((member, i) => {
                const { first, last } = splitName(member.name);
                return (
                  <motion.div
                    key={`${member.name}-info`}
                    id={slugify(member.name)}
                    className={`tm2-info-cell tm2-info-cell--${
                      i === 0 ? "left" : "right"
                    }`}
                    style={infoStyle}
                  >
                    <span className="tm2-role-tag">
                      <i aria-hidden="true" />{" "}
                      {member.role.split(" · ")[0]}
                    </span>
                    <h2>
                      {first} <em>{last}</em>
                    </h2>
                    <p className="tm2-founder-role">{member.role}</p>
                    <p className="tm2-founder-bio">{member.bio}</p>
                    {member.instagram && (
                      <a
                        href={member.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="tm-card-link"
                      >
                        {member.instagramHandle}{" "}
                        <span aria-hidden="true">↗</span>
                      </a>
                    )}
                  </motion.div>
                );
              })}
            </div>

            <motion.div
              className="tm2-scroll-cue"
              style={reduceMotion ? undefined : { opacity: cueOpacity }}
              aria-hidden="true"
            >
              Scroll to meet the team <span>↓</span>
            </motion.div>
          </div>
        </section>

        {/* Roster timeline */}
        <section className="tm2-roster-sec">
          <div className="tm-wrap">
            <div className="tm2-roster-head">
              <motion.span className="tm-kicker" {...reveal}>
                <i aria-hidden="true" /> (02) — The roster
              </motion.span>
              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.85, ease: EASE }}
              >
                More of the <em>people.</em>
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.85, ease: EASE, delay: 0.1 }}
              >
                Every name, face, and story lives here. As the line continues,
                so does the team.
              </motion.p>
            </div>

            <div className="tm2-timeline" ref={timelineRef}>
              <span className="tm2-timeline-rail" aria-hidden="true">
                <motion.span
                  className="tm2-timeline-fill"
                  style={
                    reduceMotion ? { scaleY: 1 } : { scaleY: timelineProgress }
                  }
                />
              </span>

              {others.map((member, i) => (
                <TimelineMember
                  key={member.name}
                  member={member}
                  index={i + founders.length}
                  side={i % 2 === 0 ? "left" : "right"}
                />
              ))}

              <motion.div
                className="tm2-timeline-end"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.8, ease: EASE }}
              >
                <span className="tm2-end-node" aria-hidden="true">
                  +
                </span>
                <p>
                  <span>Next up</span> More faces joining soon.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Beliefs */}
        <section className="tm-beliefs">
          <div className="tm-wrap">
            <div className="tm-section-head tm-section-head--light">
              <motion.span className="tm-kicker tm-kicker--light" {...reveal}>
                <i aria-hidden="true" /> (03) — How we think
              </motion.span>
              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.85, ease: EASE }}
              >
                A few things <em>we believe.</em>
              </motion.h2>
            </div>

            <div className="tm-belief-list">
              {BELIEFS.map((belief, i) => (
                <motion.div
                  className="tm-belief-row"
                  key={belief.index}
                  initial={{ opacity: 0, y: 26 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.8, ease: EASE, delay: i * 0.08 }}
                >
                  <span className="tm-belief-index">{belief.index}</span>
                  <h3>{belief.title}</h3>
                  <p>{belief.body}</p>
                  <span className="tm-belief-arrow" aria-hidden="true">
                    ↗
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="tm-cta">
          <span className="tm-cta-asterisk" aria-hidden="true">
            ✳
          </span>
          <div className="tm-wrap tm-cta-inner">
            <motion.span className="tm-kicker" {...reveal}>
              <i aria-hidden="true" /> (04) — Get in touch
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.9, ease: EASE }}
            >
              Good people, <em>good work.</em>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.85, ease: EASE, delay: 0.1 }}
            >
              If you like hard problems, small teams, and software with taste,
              we should talk. Whether it&apos;s a product idea, a collaboration,
              or just a hello — our inbox is open.
            </motion.p>
            <motion.div
              className="tm-cta-actions"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.85, ease: EASE, delay: 0.2 }}
            >
              <Link href="/contact/" className="tm-btn tm-btn--ink">
                Start the conversation <span aria-hidden="true">↗</span>
              </Link>
              <Link href="/#products" className="tm-btn tm-btn--ghost">
                See what we&apos;re building
              </Link>
            </motion.div>
          </div>
        </section>
      </main>

      <footer className="tm-footer">
        <div className="tm-wrap">
          <div className="tm-footer-top">
            <Link href="/" className="tm-footer-brand">
              KLYVEN<span>®</span>
            </Link>
            <p>
              An independent software company building AI-native products,
              open-source tools, and software people actually use.
            </p>
          </div>

          <div className="tm-footer-links">
            {NAV.map((item) => (
              <Link key={item.label} href={item.href}>
                {item.label}
              </Link>
            ))}
            <a href="#top">Back to top ↑</a>
          </div>

          <div className="tm-footer-bottom">
            <span>© {new Date().getFullYear()} KLYVEN</span>
            <span>Built in the open.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
