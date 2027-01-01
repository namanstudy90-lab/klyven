import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { ContactContent } from "@/components/dom/ContactContent";

const siteUrl = "https://klyven.qzz.io";

const contactTitle = "Contact KLYVEN — Get in Touch";
const contactDescription =
  "Get in touch with KLYVEN. Email Klyven4UU@gmail.com or reach us on Instagram at @klyvenofficial and @naman.infinity.";

export const metadata: Metadata = {
  title: { absolute: contactTitle },
  description: contactDescription,
  keywords: [
    "Contact KLYVEN",
    "KLYVEN email",
    "KLYVEN Instagram",
    "KLYVEN support",
    "work with KLYVEN",
  ],
  alternates: {
    canonical: `${siteUrl}/contact/`,
  },
  openGraph: {
    title: contactTitle,
    description: contactDescription,
    url: `${siteUrl}/contact/`,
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
    title: contactTitle,
    description: contactDescription,
    images: ["/og.png"],
  },
};

const breadcrumbLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
    { "@type": "ListItem", position: 2, name: "Contact", item: `${siteUrl}/contact/` },
  ],
};

export default function ContactPage() {
  return (
    <PageShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <ContactContent />
    </PageShell>
  );
}
