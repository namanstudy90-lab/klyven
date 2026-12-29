import type { Metadata } from "next";

const siteUrl = "https://klyven.qzz.io";

export const metadata: Metadata = {
  title: "Classsync by KLYVEN — Teacher absent. Lesson isn't.",
  description:
    "When a teacher can't make it, Classsync takes over the smartboard and continues the lesson from the exact point where they left off, in their own teaching style.",
  alternates: { canonical: `${siteUrl}/classsync/` },
  openGraph: {
    title: "Classsync by KLYVEN — Teacher absent. Lesson isn't.",
    description:
      "When a teacher can't make it, Classsync takes over the smartboard and continues the lesson from the exact point where they left off, in their own teaching style.",
    url: `${siteUrl}/classsync/`,
    type: "website",
  },
};

export default function ClassSyncPage() {
  return (
    <main
      style={{
        position: "fixed",
        inset: 0,
        width: "100%",
        height: "100%",
        background: "#F6F1E7",
      }}
    >
      <iframe
        src="/classsync-redesign.html"
        title="Classsync by KLYVEN — Teacher absent. Lesson isn't."
        style={{
          display: "block",
          width: "100%",
          height: "100%",
          border: 0,
        }}
      />
    </main>
  );
}
