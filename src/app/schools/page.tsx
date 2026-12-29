import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { SchoolsContent } from "@/components/dom/SchoolsContent";

const siteUrl = "https://klyven.qzz.io";

export const metadata: Metadata = {
  title: "For Schools",
  description:
    "KLYVEN builds custom software for schools and institutions — management systems, learning platforms, portals, and tools tailored to how your school actually works.",
  alternates: {
    canonical: `${siteUrl}/schools/`,
  },
  openGraph: {
    title: "For Schools | KLYVEN",
    description:
      "KLYVEN custom-builds software for schools — from the systems that run your campus to the tools your teachers and students use every day.",
    url: `${siteUrl}/schools/`,
    type: "website",
  },
};

const breadcrumbLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
    { "@type": "ListItem", position: 2, name: "For Schools", item: `${siteUrl}/schools/` },
  ],
};

const serviceLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Custom Software for Schools",
  serviceType: "Software Development",
  description:
    "KLYVEN custom-builds software for schools and institutions — school management systems, learning and classroom platforms, student, parent and admin portals, and custom tools and integrations.",
  provider: {
    "@type": "Organization",
    name: "KLYVEN",
    url: siteUrl,
  },
  areaServed: "Global",
  url: `${siteUrl}/schools/`,
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function SchoolsPage() {
  return (
    <PageShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceLd) }}
      />
      <SchoolsContent />
    </PageShell>
  );
}