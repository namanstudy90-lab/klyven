import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";
import { TeamContent } from "@/components/dom/TeamContent";
import { TEAM } from "@/lib/team";

const siteUrl = "https://klyven.qzz.io";

export const metadata: Metadata = {
  title: "The Team Behind KLYVEN",
  description:
    "Meet the people behind KLYVEN — co-founders Naman Sharma and Ayush Mishra, and the growing team building AI-native products, open-source tools, and software that matters.",
  alternates: {
    canonical: `${siteUrl}/team/`,
  },
  openGraph: {
    title: "The Team Behind KLYVEN",
    description:
      "Meet the people behind KLYVEN — co-founders Naman Sharma and Ayush Mishra, and the team building AI-native products, open-source tools, and software that matters.",
    url: `${siteUrl}/team/`,
    type: "website",
  },
};

const teamWithPhotos = TEAM.map((member) => {
  if (!member.photo) return member;
  const filePath = path.join(
    process.cwd(),
    "public",
    member.photo.replace(/^\//, "")
  );
  return {
    ...member,
    photo: fs.existsSync(filePath) ? member.photo : undefined,
  };
});

const breadcrumbLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
    { "@type": "ListItem", position: 2, name: "Team", item: `${siteUrl}/team/` },
  ],
};

const teamLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "KLYVEN Team",
  url: `${siteUrl}/team/`,
  itemListElement: teamWithPhotos.map((member, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "Person",
      name: member.name,
      jobTitle: member.role,
      description: member.bio,
      url: `${siteUrl}/team/`,
      ...(member.photo ? { image: `${siteUrl}${member.photo}` } : {}),
      worksFor: {
        "@type": "Organization",
        name: "KLYVEN",
        url: siteUrl,
      },
      ...(member.instagram ? { sameAs: [member.instagram] } : {}),
    },
  })),
};

export default function TeamPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(teamLd) }}
      />
      <TeamContent members={teamWithPhotos} />
    </>
  );
}
