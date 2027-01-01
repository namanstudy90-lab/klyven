"use client";

import { useState } from "react";
import { motion } from "framer-motion";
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
  { label: "For Schools", href: "/schools/" },
  { label: "ClassSync", href: "/classsync/" },
  { label: "Contact", href: "/contact/" },
];

const MARQUEE = [
  "Engineers",
  "Designers",
  "Researchers",
  "Product thinkers",
  "Open-source builders",
];

const openRoles = ["CEO", "Co-founders", "AI Engineers", "Product Designers"];

function portraitNumber(index: number) {
  return String(index + 1).padStart(2, "0");
}

function TeamPortrait({
  member,
  index,
}: {
  member: TeamMember;
  index: number;
}) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const num = portraitNumber(index);

  return (
    <div className={`tm-media tm-media--${member.accent}`}>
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
          loading="lazy"
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
        />
      )}

      <span className="tm-media-pill">{member.role.split(" · ")[0]}</span>
    </div>
  );
}

function TeamCard({ member, index }: { member: TeamMember; index: number }) {
  const parts = member.name.split(" ");
  const last = parts.pop() ?? "";
  const first = parts.join(" ");
  const compact = !member.featured;
  const offset = member.featured && index % 2 === 1;

  return (
    <motion.article
      className={`tm-card${compact ? " tm-card--compact" : ""}${
        offset ? " tm-card--offset" : ""
      }`}
      initial={{ opacity: 0, y: 42 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.9, ease: EASE, delay: (index % 2) * 0.12 }}
      onMouseEnter={() => useStore.getState().setCursorVariant("hover")}
      onMouseLeave={() => useStore.getState().setCursorVariant("default")}
    >
      <div className="tm-card-meta">
        <span>
          ({portraitNumber(index)}) — {member.role.split(" · ")[0]}
        </span>
        <span>KLYVEN / TEAM</span>
      </div>

      <TeamPortrait member={member} index={index} />

      <div className="tm-card-body">
        <div className="tm-card-heading">
          <h3>
            {first} <em>{last}</em>
          </h3>
          <span className="tm-card-arrow" aria-hidden="true">
            ↗
          </span>
        </div>
        <p className="tm-card-role">{member.role}</p>
        <p className="tm-card-bio">{member.bio}</p>

        <div className="tm-card-foot">
          <div className="tm-card-tags">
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
      </div>
    </motion.article>
  );
}

export function TeamContent({ members }: { members: TeamMember[] }) {
  return (
    <div id="top" className="tm-page">
      <header className="tm-header">
        <div className="tm-wrap tm-header-inner">
          <Link
            href="/"
            className="tm-brand"
            aria-label="KLYVEN home"
            onMouseEnter={() => useStore.getState().setCursorVariant("hover")}
            onMouseLeave={() => useStore.getState().setCursorVariant("default")}
          >
            KLYVEN<span>®</span>
          </Link>

          <nav className="tm-nav" aria-label="Team page navigation">
            {NAV.map((item) => (
              <Link key={item.label} href={item.href}>
                {item.label}
              </Link>
            ))}
          </nav>

          <Link href="/contact/" className="tm-header-cta">
            Start a project <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </header>

      <main>
        {/* Editorial hero */}
        <section className="tm-hero">
          <div className="tm-hero-grid-lines" aria-hidden="true" />
          <div className="tm-wrap tm-hero-inner">
            <div className="tm-hero-top">
              <motion.span
                className="tm-kicker"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: EASE }}
              >
                <i aria-hidden="true" /> The people · Est. 2026
              </motion.span>

              <motion.div
                className="tm-badge"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.9, ease: EASE, delay: 0.15 }}
                aria-hidden="true"
              >
                <svg viewBox="0 0 120 120" className="tm-badge-svg">
                  <defs>
                    <path
                      id="tm-badge-circle"
                      d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0"
                    />
                  </defs>
                  <text>
                    <textPath href="#tm-badge-circle" startOffset="0%">
                      KLYVEN • PEOPLE • BUILDERS • 2026 •
                    </textPath>
                  </text>
                </svg>
                <span className="tm-badge-core">✳</span>
              </motion.div>
            </div>

            <h1 className="tm-hero-title">
              <motion.span
                className="tm-hero-line"
                initial={{ opacity: 0, y: 70 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.95, ease: EASE, delay: 0.1 }}
              >
                The people
              </motion.span>
              <motion.span
                className="tm-hero-line tm-hero-line--serif"
                initial={{ opacity: 0, y: 70 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.95, ease: EASE, delay: 0.22 }}
              >
                behind
              </motion.span>
              <motion.span
                className="tm-hero-line"
                initial={{ opacity: 0, y: 70 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.95, ease: EASE, delay: 0.34 }}
              >
                KLYVEN<span className="tm-hero-dot">.</span>
              </motion.span>
            </h1>

            <div className="tm-hero-bottom">
              <motion.div
                className="tm-hero-copy"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: EASE, delay: 0.5 }}
              >
                <p>
                  We&apos;re a small, independent software company building
                  AI-native products, open-source tools, and software for
                  schools. No layers, no theatre — just people who like making
                  things work beautifully.
                </p>
                <a href="#team" className="tm-scroll-link">
                  Meet the team <span aria-hidden="true">↓</span>
                </a>
              </motion.div>

              <motion.div
                className="tm-hero-facts"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: EASE, delay: 0.6 }}
              >
                <div>
                  <span>Founded</span>
                  <strong>2026</strong>
                </div>
                <div>
                  <span>Team</span>
                  <strong>Small &amp; growing</strong>
                </div>
                <div>
                  <span>Mode</span>
                  <strong>Build in the open</strong>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Marquee strip */}
        <div className="tm-marquee" aria-hidden="true">
          <div className="tm-marquee-track">
            {[0, 1].map((copy) => (
              <div className="tm-marquee-group" key={copy}>
                {MARQUEE.map((item) => (
                  <span key={`${copy}-${item}`}>
                    {item} <i>✦</i>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Team roster */}
        <section id="team" className="tm-team">
          <div className="tm-wrap">
            <div className="tm-section-head">
              <motion.span className="tm-kicker" {...reveal}>
                <i aria-hidden="true" /> (01) — The team
              </motion.span>
              <div className="tm-section-head-row">
                <motion.h2
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.85, ease: EASE }}
                >
                  The people <em>building it.</em>
                </motion.h2>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.85, ease: EASE, delay: 0.1 }}
                >
                  The founders behind KLYVEN — and the team growing around
                  them. Every name, face, and story lives right here.
                </motion.p>
              </div>
            </div>

            <div className="tm-grid">
              {members.map((member, index) => (
                <TeamCard key={member.name} member={member} index={index} />
              ))}
            </div>

            <motion.div className="tm-growing" {...reveal}>
              <div>
                <span className="tm-kicker">
                  <i aria-hidden="true" /> Growing the team
                </span>
                <h3>
                  The next face on this page <em>could be yours.</em>
                </h3>
              </div>
              <div className="tm-growing-right">
                <p>
                  We&apos;re building the leadership team now — hiring a CEO,
                  co-founders, and people who care about craft.
                </p>
                <ul>
                  {openRoles.map((role) => (
                    <li key={role}>{role}</li>
                  ))}
                </ul>
                <Link href="/contact/" className="tm-text-link">
                  Introduce yourself <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Beliefs */}
        <section className="tm-beliefs">
          <div className="tm-wrap">
            <div className="tm-section-head tm-section-head--light">
              <motion.span className="tm-kicker tm-kicker--light" {...reveal}>
                <i aria-hidden="true" /> (02) — How we think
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

        {/* Join CTA */}
        <section className="tm-cta">
          <span className="tm-cta-asterisk" aria-hidden="true">
            ✳
          </span>
          <div className="tm-wrap tm-cta-inner">
            <motion.span className="tm-kicker" {...reveal}>
              <i aria-hidden="true" /> (03) — Join KLYVEN
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.9, ease: EASE }}
            >
              Good people <em>wanted.</em>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.85, ease: EASE, delay: 0.1 }}
            >
              If you like hard problems, small teams, and software with taste,
              we should talk. We&apos;re hiring across leadership, engineering,
              and design.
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
              <Link href="/#join" className="tm-btn tm-btn--ghost">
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
              open-source tools, and software for schools.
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
