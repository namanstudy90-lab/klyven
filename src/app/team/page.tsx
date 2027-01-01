import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";
import { TeamContent } from "@/components/dom/TeamContent";
import { TEAM } from "@/lib/team";

const siteUrl = "https://klyven.qzz.io";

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

const teamNames = teamWithPhotos.map((member) => member.name);
const titleNames =
  teamNames.length > 1
    ? `${teamNames.slice(0, -1).join(", ")} & ${teamNames[teamNames.length - 1]}`
    : teamNames[0];
const founders = teamWithPhotos.filter((member) => member.featured);
const otherMembers = teamWithPhotos.filter((member) => !member.featured);
const founderNames = founders.map((member) => member.name);
const founderLabel = founderNames.length > 1 ? "co-founders" : "founder";
const pageTitle = `KLYVEN Team — ${titleNames}`;
const pageDescription = `Meet the KLYVEN team — ${founderLabel} ${founderNames.join(" & ")}, plus ${otherMembers.map((member) => member.name).join(", ").replace(/, ([^,]*)$/, " and $1")}.`;

export const metadata: Metadata = {
  title: { absolute: pageTitle },
  description: pageDescription,
  keywords: [
    "KLYVEN team",
    "KLYVEN team page",
    "KLYVEN founders",
    "KLYVEN co-founders",
    "KLYVEN core team",
    ...teamNames,
    ...teamNames.map((name) => `${name} KLYVEN`),
    ...otherMembers.map((member) => `${member.name} ${member.role}`),
  ],
  alternates: {
    canonical: `${siteUrl}/team/`,
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: `${siteUrl}/team/`,
    siteName: "KLYVEN",
    type: "profile",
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
    title: pageTitle,
    description: pageDescription,
    images: ["/og.png"],
  },
};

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
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${siteUrl}/team/#page`,
      url: `${siteUrl}/team/`,
      name: pageTitle,
      description: pageDescription,
      isPartOf: {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        name: "KLYVEN",
        url: siteUrl,
      },
      about: {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        name: "KLYVEN",
        url: siteUrl,
      },
      mainEntity: {
        "@type": "ItemList",
        name: "KLYVEN Team",
        numberOfItems: teamWithPhotos.length,
        itemListElement: teamWithPhotos.map((member, index) => {
          const parts = member.name.split(" ");
          const familyName = parts.pop() ?? "";
          const givenName = parts.join(" ");
          const slug = member.name
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/(^-|-$)/g, "");
          return {
            "@type": "ListItem",
            position: index + 1,
            item: {
              "@type": "Person",
              "@id": `${siteUrl}/team/#${slug}`,
              name: member.name,
              givenName,
              familyName,
              jobTitle: member.role,
              description: member.bio,
              url: `${siteUrl}/team/#${slug}`,
              ...(member.photo
                ? { image: `${siteUrl}${member.photo}` }
                : {}),
              knowsAbout: member.tags,
              ...(member.instagram ? { sameAs: [member.instagram] } : {}),
              worksFor: {
                "@type": "Organization",
                "@id": `${siteUrl}/#organization`,
                name: "KLYVEN",
                url: siteUrl,
              },
            },
          };
        }),
      },
    },
  ],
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
