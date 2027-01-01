"use client";

import { useStore } from "@/lib/store";
import { useState } from "react";
import Link from "next/link";

export function CTASection() {
  const [email, setEmail] = useState("");

  return (
    <section id="get-started" className="k-section">
      <div className="absolute inset-0 bg-gradient-to-b from-[#060914]/50 via-[#060914]/40 to-[#060914]/60" />
      <div className="k-container text-center">
        <div className="klyven-card rounded-3xl px-9 py-10 md:px-16 md:py-14">
          <h2 className="k-heading mt-0">
            Start Building With{" "}
            <span className="text-cyan-400">KLYVEN</span>
          </h2>
          <div className="mt-6 h-px w-20 mx-auto bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent" />
          <p className="k-body mx-auto mt-6 max-w-2xl">
            Whether you&apos;re a developer exploring open-source tools, a founder looking for
            a technology partner, or a dreamer with the next big idea — there&apos;s a place
            for you here.
          </p>
          <div className="mx-auto mt-10 flex max-w-md flex-col gap-4 sm:flex-row">
            <Link
              href="/contact/"
              className="k-button flex-1 text-white"
              style={{
                background: "linear-gradient(135deg, rgba(0,212,255,0.2), rgba(123,47,247,0.2))",
                border: "1px solid rgba(0,212,255,0.3)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "linear-gradient(135deg, rgba(0,212,255,0.35), rgba(123,47,247,0.35))";
                e.currentTarget.style.borderColor = "rgba(0,212,255,0.5)";
                e.currentTarget.style.boxShadow = "0 0 30px rgba(0,212,255,0.15)";
                useStore.getState().setCursorVariant("hover");
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "linear-gradient(135deg, rgba(0,212,255,0.2), rgba(123,47,247,0.2))";
                e.currentTarget.style.borderColor = "rgba(0,212,255,0.3)";
                e.currentTarget.style.boxShadow = "none";
                useStore.getState().setCursorVariant("default");
              }}
            >
              Get Started Free
            </Link>
            <Link
              href="/contact/"
              className="k-button flex-1 text-blue-100/75"
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.14)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(255,255,255,0.08)";
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.25)";
                useStore.getState().setCursorVariant("hover");
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "rgba(255,255,255,0.04)";
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.14)";
                useStore.getState().setCursorVariant("default");
              }}
            >
              Partner With Us
            </Link>
          </div>
          <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <input
              type="email"
              placeholder="Join the newsletter"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="min-w-0 flex-1 rounded-full px-5 py-3 text-sm tracking-[0.05em] outline-none transition-all duration-300 sm:max-w-xs"
              style={{
                background: "rgba(0,0,0,0.45)",
                border: "1px solid rgba(0,212,255,0.16)",
                color: "#eef4ff",
              }}
              onFocus={() => useStore.getState().setCursorVariant("hover")}
              onBlur={() => useStore.getState().setCursorVariant("default")}
            />
            <button
              className="k-button whitespace-nowrap text-blue-100/80"
              style={{
                background: "rgba(0,212,255,0.08)",
                border: "1px solid rgba(0,212,255,0.18)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(0,212,255,0.15)";
                useStore.getState().setCursorVariant("hover");
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "rgba(0,212,255,0.08)";
                useStore.getState().setCursorVariant("default");
              }}
            >
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
