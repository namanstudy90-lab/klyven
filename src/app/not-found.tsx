import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: { absolute: "Page not found — KLYVEN" },
  description: "The page you were looking for could not be found on KLYVEN.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#060914] px-6 text-center text-white">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(700px 400px at 50% 20%, rgba(0,212,255,0.14), transparent 60%), radial-gradient(600px 350px at 80% 70%, rgba(123,47,247,0.12), transparent 60%)",
        }}
      />
      <div className="relative">
        <span className="text-[10px] font-medium tracking-[0.4em] text-cyan-300/70 uppercase">
          404
        </span>
        <h1 className="mt-4 text-4xl font-extralight tracking-[-0.04em] md:text-6xl">
          This page went{" "}
          <span className="bg-gradient-to-r from-cyan-300 to-violet-400 bg-clip-text text-transparent">
            off the grid.
          </span>
        </h1>
        <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-blue-100/60">
          The page you were looking for doesn&apos;t exist or has moved. Head
          back to KLYVEN or explore what we build.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-full border border-cyan-400/40 bg-cyan-400/10 px-8 py-3 text-[11px] tracking-[0.25em] text-white uppercase transition-colors hover:bg-cyan-400/20"
          >
            Back to home
          </Link>
          <Link
            href="/team/"
            className="inline-flex items-center justify-center rounded-full border border-white/15 px-8 py-3 text-[11px] tracking-[0.25em] text-white/70 uppercase transition-colors hover:text-white"
          >
            Meet the team
          </Link>
        </div>
      </div>
    </main>
  );
}
