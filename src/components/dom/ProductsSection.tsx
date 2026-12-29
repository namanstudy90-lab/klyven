"use client";

import { useRef } from "react";
import { useInView, motion } from "framer-motion";
import Link from "next/link";
import { PRODUCTS } from "@/lib/constants";
import { useStore } from "@/lib/store";

export function ProductsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="products" ref={ref} className="k-section">
      <div className="absolute inset-0 bg-gradient-to-b from-[#060914]/40 via-[#060914]/50 to-[#060914]/40" />
      <motion.div
        className="relative mb-12 text-center md:mb-16"
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <span className="k-eyebrow text-violet-400/70">Our Products</span>
        <div className="mt-4 h-px w-14 mx-auto bg-gradient-to-r from-transparent via-violet-400/50 to-transparent" />
        <h2 className="k-heading">What We&apos;re Building</h2>
      </motion.div>
      <div className="k-container">
        <div className="space-y-6 md:space-y-8">
          {PRODUCTS.map((product, i) => (
            <div
              key={product.name}
              className="klyven-card flex flex-col gap-6 rounded-3xl px-9 py-9 md:flex-row md:items-center md:justify-between md:gap-12 md:px-14 md:py-12"
              style={{
                transform: isInView ? "translateY(0)" : `translateY(${40 * (i + 1)}px)`,
                opacity: isInView ? 1 : 0,
                transition: `all 0.8s cubic-bezier(0.16,1,0.3,1) ${i * 0.12}s`,
              }}
              onMouseEnter={() => useStore.getState().setCursorVariant("hover")}
              onMouseLeave={() => useStore.getState().setCursorVariant("default")}
            >
              <div className="min-w-0 flex-1">
                <div className="mb-4 flex flex-wrap items-center gap-3">
                  <h3 className="text-xl font-normal uppercase tracking-[0.08em] text-white md:text-2xl">
                    {product.name}
                  </h3>
                  <span
                    className="rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.18em]"
                    style={{
                      background: `${product.color}18`,
                      border: `1px solid ${product.color}33`,
                      color: product.color,
                    }}
                  >
                    {product.status}
                  </span>
                  <span
                    className="rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.18em]"
                    style={{
                      background: product.price === "Free" ? "rgba(255,45,120,0.1)" : "rgba(0,212,255,0.08)",
                      border: `1px solid ${product.price === "Free" ? "rgba(255,45,120,0.22)" : "rgba(0,212,255,0.18)"}`,
                      color: product.price === "Free" ? "#ff2d78" : "#00d4ff",
                    }}
                  >
                    {product.price === "Free" ? "Open Source" : "Paid"}
                  </span>
                </div>
                <p className="mb-3 text-xs uppercase tracking-[0.2em] text-blue-100/50">
                  {product.tagline}
                </p>
                <p className="k-body max-w-2xl">{product.description}</p>
              </div>
              {product.name === "ClassSync" ? (
                <Link
                  href="/classsync/"
                  className="k-button shrink-0 text-center"
                  style={{
                    background: `${product.color}12`,
                    border: `1px solid ${product.color}28`,
                    color: product.color,
                  }}
                >
                  Explore ClassSync
                </Link>
              ) : product.status === "free" ? (
                <a
                  href="https://github.com/klyven"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="k-button shrink-0 text-center"
                  style={{
                    background: `${product.color}12`,
                    border: `1px solid ${product.color}28`,
                    color: product.color,
                  }}
                >
                  View Tools
                </a>
              ) : (
                <Link
                  href="/contact"
                  className="k-button shrink-0 text-center"
                  style={{
                    background: `${product.color}12`,
                    border: `1px solid ${product.color}28`,
                    color: product.color,
                  }}
                  onMouseEnter={() => useStore.getState().setCursorVariant("hover")}
                  onMouseLeave={() => useStore.getState().setCursorVariant("default")}
                >
                  {product.status === "live" ? "Explore" : "Notify Me"}
                </Link>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
