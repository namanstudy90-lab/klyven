import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { AboutContent } from "@/components/dom/AboutContent";

const siteUrl = "https://klyven.qzz.io";

const aboutTitle = "About KLYVEN — AI Software Company & Founders";
const aboutDescription =
  "KLYVEN builds and ships real products — and publishes the research behind them, in the open. Founded by Naman Sharma and Ayush Mishra in 2026.";

export const metadata: Metadata = {
  title: { absolute: aboutTitle },
  description: aboutDescription,
  keywords: [
    "About KLYVEN",
    "KLYVEN company",
    "KLYVEN founders",
    "Naman Sharma",
    "Ayush Mishra",
    "AI software company",
    "open-source tools",
  ],
  alternates: {
    canonical: `${siteUrl}/about/`,
  },
  openGraph: {
    title: aboutTitle,
    description: aboutDescription,
    url: `${siteUrl}/about/`,
    siteName: "KLYVEN",
    type: "website",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "KLYVEN — Engineering Tomorrow",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: aboutTitle,
    description: aboutDescription,
    images: ["/og.png"],
  },
};

const breadcrumbLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
    { "@type": "ListItem", position: 2, name: "About", item: `${siteUrl}/about/` },
  ],
};

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": `${siteUrl}/about/#faq`,
  mainEntity: [
    {
      "@type": "Question",
      name: "What is KLYVEN?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "KLYVEN is an AI software company founded in 2026 by Naman Sharma and Ayush Mishra. It builds ClassSync, Nexcarto, Pikoo OS, and open-source developer tools, and publishes its research in the open.",
      },
    },
    {
      "@type": "Question",
      name: "Who founded KLYVEN?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "KLYVEN was founded by Naman Sharma (Co-Founder · Vision & Systems) and Ayush Mishra (Co-Founder · Products & Experience). The wider KLYVEN team includes Vinayak Pandey (Marketing Leader), Alina Farooqui (HR), Kritarth Kesarwani (Marketing Advisor & Creative Head), and Raunak Kesarwani (Hardware & AI Creativity).",
      },
    },
    {
      "@type": "Question",
      name: "What products does KLYVEN build?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "KLYVEN builds ClassSync, AI lesson-continuity software for schools that keeps the lesson going when a teacher is absent; Nexcarto, a local delivery platform; Pikoo OS, a personal AI operating system; and Klyven Tools, a collection of free MIT-licensed open-source tools.",
      },
    },
    {
      "@type": "Question",
      name: "Is KLYVEN open source?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "KLYVEN balances open and commercial work. Klyven Tools, libraries, and frameworks are free and open source under MIT, while products such as Nexcarto and Pikoo OS are commercial — the revenue keeps the open-source work sustainable.",
      },
    },
    {
      "@type": "Question",
      name: "How can I contact KLYVEN?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Email KLYVEN at Klyven4UU@gmail.com, reach out on Instagram at @klyvenofficial, or use the contact page at https://klyven.qzz.io/contact/.",
      },
    },
  ],
};

export default function AboutPage() {
  return (
    <PageShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />
      <AboutContent />
    </PageShell>
  );
}
