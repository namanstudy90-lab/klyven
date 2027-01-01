"use client";

import { useRef, useState, type ReactNode } from "react";
import dynamic from "next/dynamic";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import Link from "next/link";
import { useStore } from "@/lib/store";
import { BELIEFS, type TeamMember } from "@/lib/team";

const TeamScene = dynamic(
  () => import("@/components/three/TeamScene").then((m) => m.TeamScene),
  { ssr: false }
);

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

const WORD_LAYERS = 6;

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

function PortraitCard({
  member,
  index,
  variant = "founder",
}: {
  member: TeamMember;
  index: number;
  variant?: "founder" | "roster";
}) {
  const [failed, setFailed] = useState(false);
  const num = portraitNumber(index);

  return (
    <div
      className={`tp-portrait tp-portrait--${member.accent} tp-portrait--${variant}`}
    >
      <span className="tp-portrait-glow" aria-hidden="true" />
      <div className="tp-portrait-frame">
        <div className="tp-portrait-fallback" aria-hidden="true">
          <span className="tp-mono-ring" />
          <span className="tp-mono-ring tp-mono-ring--two" />
          <span className="tp-mono-initials">{member.initials}</span>
          <span className="tp-mono-corner tp-mono-corner--tl">+</span>
          <span className="tp-mono-corner tp-mono-corner--tr">+</span>
          <span className="tp-mono-corner tp-mono-corner--bl">+</span>
          <span className="tp-mono-corner tp-mono-corner--br">+</span>
          <span className="tp-mono-caption">KLYVEN — Portrait {num}</span>
        </div>

        {member.photo && !failed && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={member.photo}
            alt={`${member.name}, ${member.role} at KLYVEN`}
            className="tp-photo"
            width={800}
            height={1000}
            loading="eager"
            decoding="async"
            onError={() => setFailed(true)}
          />
        )}

        <span className="tp-portrait-sheen" aria-hidden="true" />
        <span className="tp-portrait-chip">
          <i aria-hidden="true" />
          <span className="tp-portrait-chip-text">
            {member.role.split(" · ")[0]}
          </span>
          <b>/ {num}</b>
        </span>
      </div>
    </div>
  );
}

function TiltCard({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();
  const rotateX = useSpring(0, { stiffness: 190, damping: 18, mass: 0.5 });
  const rotateY = useSpring(0, { stiffness: 190, damping: 18, mass: 0.5 });

  return (
    <motion.div
      className={className}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 1100,
        transformStyle: "preserve-3d",
      }}
      onMouseMove={
        reduceMotion
          ? undefined
          : (event) => {
              const rect = event.currentTarget.getBoundingClientRect();
              const px = (event.clientX - rect.left) / rect.width - 0.5;
              const py = (event.clientY - rect.top) / rect.height - 0.5;
              rotateY.set(px * 16);
              rotateX.set(-py * 14);
            }
      }
      onMouseLeave={
        reduceMotion
          ? undefined
          : () => {
              rotateX.set(0);
              rotateY.set(0);
            }
      }
    >
      {children}
    </motion.div>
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
      className={`tp-member tp-member--${side} tp-member--${member.accent}`}
    >
      <span className="tp-member-watermark" aria-hidden="true">
        {portraitNumber(index)}
      </span>

      <motion.div
        className="tp-member-media"
        style={{ transformPerspective: 1200 }}
        initial={{
          opacity: 0,
          x: side === "left" ? 70 : -70,
          rotateY: side === "left" ? -18 : 18,
        }}
        whileInView={{ opacity: 1, x: 0, rotateY: side === "left" ? -7 : 7 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.95, ease: EASE }}
        onMouseEnter={() => useStore.getState().setCursorVariant("hover")}
        onMouseLeave={() => useStore.getState().setCursorVariant("default")}
      >
        <TiltCard className="tp-member-tilt">
          <span className="tp-member-ring tp-member-ring--one" aria-hidden="true" />
          <span className="tp-member-ring tp-member-ring--two" aria-hidden="true" />
          <div className="tp-member-float">
            <PortraitCard member={member} index={index} variant="roster" />
          </div>
        </TiltCard>
      </motion.div>

      <motion.div
        className="tp-member-copy"
        initial={{ opacity: 0, x: side === "left" ? 36 : -36 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.85, ease: EASE, delay: 0.12 }}
      >
        <span className="tp-member-index">
          ({portraitNumber(index)}) — {member.role.split(" · ")[0]}
        </span>
        <h3>
          {first} <em>{last}</em>
        </h3>
        <span className="tp-member-role">{member.role}</span>
        {member.coreTeam && (
          <span className="tp-core-badge">
            <i aria-hidden="true" /> Core team member
          </span>
        )}
        <p>{member.bio}</p>
        <div className="tp-member-foot">
          <div className="tp-tags">
            {member.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
          {member.instagram && (
            <a
              href={member.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="tp-link"
            >
              {member.instagramHandle} <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
      </motion.div>

      <span className="tp-member-node" aria-hidden="true">
        <i />
      </span>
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

  const { scrollYProgress } = useScroll();
  const { scrollYProgress: stageProgress } = useScroll({
    target: stageRef,
    offset: ["start start", "end end"],
  });
  // Keep this on JS-driven interpolation so opacity keyframes clamp correctly.
  const stage = useTransform(stageProgress, (value) => value);
  const { scrollYProgress: timelineProgress } = useScroll({
    target: timelineRef,
    offset: ["start 72%", "end 82%"],
  });

  // Giant wordmark / 3D stage transforms.
  const wordScale = useTransform(stage, [0, 1], [1.03, 1.14]);
  const wordRotateX = useTransform(stage, [0, 1], [15, 3]);
  const wordRotateZ = useTransform(stage, [0, 1], [-2, 0]);
  const wordY = useTransform(stage, [0, 1], ["0%", "-4%"]);
  const wordOpacity = useTransform(stage, [0, 0.34], [1, 0.24]);

  const leftRotateY = useTransform(stage, [0, 0.55], [22, 9]);
  const rightRotateY = useTransform(stage, [0, 0.55], [-22, -9]);
  const leftRotateZ = useTransform(stage, [0, 0.55], [-4, -2]);
  const rightRotateZ = useTransform(stage, [0, 0.55], [4, 2]);
  const leftY = useTransform(stage, [0, 0.55], [0, -14]);
  const rightY = useTransform(stage, [0, 0.55], [0, -26]);
  const cardScale = useTransform(stage, [0, 0.55], [1, 1.03]);

  const lineScale = useTransform(stage, [0.18, 0.44], [0, 1]);
  const nodeScale = useTransform(stage, [0.32, 0.46], [0, 1]);
  const stemScale = useTransform(stage, [0.56, 0.94], [0, 1]);
  const bioOpacity = useTransform(stage, [0.36, 0.56], [0, 1]);
  const bioY = useTransform(stage, [0.36, 0.56], [18, 0]);
  const cueOpacity = useTransform(stage, [0, 0.12], [1, 0]);

  const lineStyle = reduceMotion ? { scaleX: 1 } : { scaleX: lineScale };
  const nodeStyle = reduceMotion
    ? { opacity: 1, scale: 1 }
    : { opacity: nodeScale, scale: nodeScale };
  const stemStyle = reduceMotion ? { scaleY: 1 } : { scaleY: stemScale };
  const bioStyle = reduceMotion ? { opacity: 1, y: 0 } : { opacity: bioOpacity, y: bioY };

  return (
    <div id="top" className="tp-page">
      <header className="tp-header">
        <div className="tp-header-inner">
          <Link
            href="/"
            className="tp-back"
            aria-label="Back to KLYVEN home"
          >
            <span aria-hidden="true">←</span> Home
          </Link>

          <Link href="/" className="tp-brand" aria-label="KLYVEN home">
            KLYVEN <span>Team</span>
          </Link>

          <Link href="/contact/" className="tp-header-cta">
            Let&apos;s talk <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <motion.span
          className="tp-progress"
          style={reduceMotion ? undefined : { scaleX: scrollYProgress }}
          aria-hidden="true"
        />
      </header>

      <main>
        <h1 className="tp-sr-only">
          KLYVEN Team —{" "}
          {members.map((member) => `${member.name}, ${member.role}`).join("; ")}
        </h1>

        {/* Cinematic founder stage */}
        <section ref={stageRef} className="tp-stage">
          <div className="tp-stage-sticky">
            <div className="tp-bg" aria-hidden="true">
              <span className="tp-orb tp-orb--lime" />
              <span className="tp-orb tp-orb--cobalt" />
              <span className="tp-orb tp-orb--coral" />
              <span className="tp-grid" />
              <span className="tp-vignette" />
            </div>

            {!reduceMotion && <TeamScene />}

            <motion.div
              className="tp-stage-kicker"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: EASE }}
            >
              <span className="tp-kicker">
                <i aria-hidden="true" /> The people behind the name — Est. 2026
              </span>
            </motion.div>

            {/* Giant KLYVEN backdrop */}
            <div className="tp-wordmark" aria-hidden="true">
              <motion.div
                className="tp-wordmark-inner"
                style={
                  reduceMotion
                    ? undefined
                    : {
                        scale: wordScale,
                        rotateX: wordRotateX,
                        rotateZ: wordRotateZ,
                        y: wordY,
                        opacity: wordOpacity,
                      }
                }
              >
                {Array.from({ length: WORD_LAYERS }, (_, i) => (
                  <span
                    key={i}
                    className={`tp-word-layer tp-word-layer--${i}`}
                  >
                    KLYVEN
                  </span>
                ))}
              </motion.div>
            </div>

            <div className="tp-duo">
              <div className="tp-duo-cards">
                {founders.map((member, i) => (
                  <motion.div
                    key={member.name}
                    className={`tp-card-col tp-card-col--${
                      i === 0 ? "left" : "right"
                    }`}
                    initial={{ opacity: 0, y: 56 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 1,
                      ease: EASE,
                      delay: 0.18 + i * 0.12,
                    }}
                  >
                    <motion.div
                      className="tp-card-float"
                      style={
                        reduceMotion
                          ? undefined
                          : {
                              rotateY: i === 0 ? leftRotateY : rightRotateY,
                              rotateZ: i === 0 ? leftRotateZ : rightRotateZ,
                              y: i === 0 ? leftY : rightY,
                              scale: cardScale,
                            }
                      }
                      onMouseEnter={() =>
                        useStore.getState().setCursorVariant("hover")
                      }
                      onMouseLeave={() =>
                        useStore.getState().setCursorVariant("default")
                      }
                    >
                      <div className="tp-card-bob">
                        <PortraitCard member={member} index={i} />
                      </div>
                    </motion.div>
                  </motion.div>
                ))}
              </div>

              <div className="tp-connector" aria-hidden="true">
                <motion.span className="tp-connector-line" style={lineStyle} />
                <motion.span className="tp-connector-node" style={nodeStyle}>
                  <i />
                </motion.span>
                <motion.span className="tp-connector-label" style={nodeStyle}>
                  Founders
                </motion.span>
                <motion.span className="tp-connector-stem" style={stemStyle} />
              </div>

              <div className="tp-founder-row">
                {founders.map((member, i) => {
                  const { first, last } = splitName(member.name);
                  return (
                    <motion.div
                      key={`${member.name}-info`}
                      id={slugify(member.name)}
                      className={`tp-founder-info tp-founder-info--${
                        i === 0 ? "left" : "right"
                      }`}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.85,
                        ease: EASE,
                        delay: 0.32 + i * 0.1,
                      }}
                    >
                      <span className="tp-founder-index">
                        ({portraitNumber(i)}) —{" "}
                        {member.role.split(" · ")[0]}
                      </span>
                      <h2>
                        {first} <em>{last}</em>
                      </h2>
                      <span className="tp-founder-role">{member.role}</span>
                    </motion.div>
                  );
                })}
              </div>

              <motion.div className="tp-bio-row" style={bioStyle}>
                {founders.map((member) => (
                  <div className="tp-bio-col" key={member.name}>
                    <p>{member.bio}</p>
                    <div className="tp-bio-foot">
                      <div className="tp-tags">
                        {member.tags.map((tag) => (
                          <span key={tag}>{tag}</span>
                        ))}
                      </div>
                      {member.instagram && (
                        <a
                          href={member.instagram}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="tp-link"
                        >
                          {member.instagramHandle}{" "}
                          <span aria-hidden="true">↗</span>
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </motion.div>

              <motion.div
                className="tp-scroll-cue"
                style={reduceMotion ? undefined : { opacity: cueOpacity }}
                aria-hidden="true"
              >
                Scroll to meet the team <span>↓</span>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Marquee */}
        <div className="tp-marquee" aria-hidden="true">
          <div className="tp-marquee-track">
            {[0, 1].map((group) => (
              <div className="tp-marquee-group" key={group}>
                <span>KLYVEN</span>
                <i>✦</i>
                <span>FOUNDERS</span>
                <i>✦</i>
                <span>BUILDERS</span>
                <i>✦</i>
                <span>EST. 2026</span>
                <i>✦</i>
                <span>THE PEOPLE</span>
                <i>✦</i>
              </div>
            ))}
          </div>
        </div>

        {/* Roster timeline */}
        <section className="tp-roster">
          <div className="tp-roster-glow" aria-hidden="true" />
          <div className="tp-wrap">
            <div className="tp-section-head">
              <motion.span className="tp-kicker" {...reveal}>
                <i aria-hidden="true" /> (02) — The roster
              </motion.span>
              <motion.h2
                initial={{ opacity: 0, y: 34 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.85, ease: EASE }}
              >
                More faces. <em>Same obsession.</em>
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

            <div className="tp-timeline" ref={timelineRef}>
              <span className="tp-timeline-rail" aria-hidden="true">
                <motion.span
                  className="tp-timeline-fill"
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
                className="tp-roster-empty"
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.8, ease: EASE }}
              >
                <span className="tp-empty-node" aria-hidden="true">
                  <i>+</i>
                </span>
                <div className="tp-empty-copy">
                  <span>Next up</span>
                  <p>
                    {others.length
                      ? "More faces joining soon."
                      : "More faces joining soon."}
                  </p>
                </div>
                <Link href="/contact/" className="tp-link">
                  Want to build with us? Say hello{" "}
                  <span aria-hidden="true">↗</span>
                </Link>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Beliefs */}
        <section className="tp-beliefs">
          <div className="tp-wrap">
            <div className="tp-section-head tp-section-head--left">
              <motion.span className="tp-kicker" {...reveal}>
                <i aria-hidden="true" /> (03) — How we think
              </motion.span>
              <motion.h2
                initial={{ opacity: 0, y: 34 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.85, ease: EASE }}
              >
                Built on <em>conviction.</em>
              </motion.h2>
            </div>

            <div className="tp-belief-grid">
              {BELIEFS.map((belief, i) => {
                const words = belief.title.split(" ");
                const last = words.pop() ?? "";
                return (
                  <motion.article
                    className="tp-belief-card"
                    key={belief.index}
                    initial={{ opacity: 0, y: 42 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{
                      duration: 0.85,
                      ease: EASE,
                      delay: i * 0.1,
                    }}
                  >
                    <span className="tp-belief-glow" aria-hidden="true" />
                    <div className="tp-belief-top">
                      <span className="tp-belief-num">{belief.index}</span>
                      <span className="tp-belief-plus" aria-hidden="true">
                        +
                      </span>
                    </div>
                    <h3>
                      {words.join(" ")} <em>{last}</em>
                    </h3>
                    <p>{belief.body}</p>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="tp-cta">
          <div className="tp-cta-word" aria-hidden="true">
            KLYVEN
          </div>
          <div className="tp-cta-orb tp-cta-orb--one" aria-hidden="true" />
          <div className="tp-cta-orb tp-cta-orb--two" aria-hidden="true" />
          <div className="tp-wrap tp-cta-inner">
            <motion.span className="tp-kicker" {...reveal}>
              <i aria-hidden="true" /> (04) — Get in touch
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 38 }}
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
              className="tp-cta-actions"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.85, ease: EASE, delay: 0.2 }}
            >
              <Link href="/contact/" className="tp-btn tp-btn--lime">
                Start the conversation <span aria-hidden="true">↗</span>
              </Link>
              <Link href="/#products" className="tp-btn tp-btn--ghost">
                See what we&apos;re building
              </Link>
            </motion.div>
          </div>
        </section>
      </main>

      <footer className="tp-footer">
        <div className="tp-wrap">
          <div className="tp-footer-top">
            <Link href="/" className="tp-footer-brand">
              KLYVEN<span>®</span>
            </Link>
            <p>
              An independent software company building AI-native products,
              open-source tools, and software people actually use.
            </p>
          </div>

          <div className="tp-footer-links">
            {NAV.map((item) => (
              <a key={item.label} href={item.href}>
                {item.label}
              </a>
            ))}
            <a href="#top">Back to top ↑</a>
          </div>

          <div className="tp-footer-bottom">
            <span>© {new Date().getFullYear()} KLYVEN</span>
            <span>Built in the open.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
