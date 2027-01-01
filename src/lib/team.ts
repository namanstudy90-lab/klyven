export type TeamAccent = "lime" | "cobalt" | "coral";

export type TeamMember = {
  name: string;
  role: string;
  initials: string;
  /** Drop a photo into /public/team/ and point this at it, e.g. "/team/naman-sharma.jpg". Missing files fall back to the monogram. */
  photo?: string;
  bio: string;
  tags: string[];
  accent: TeamAccent;
  featured?: boolean;
  coreTeam?: boolean;
  instagram?: string;
  instagramHandle?: string;
};

export const TEAM: TeamMember[] = [
  {
    name: "Naman Sharma",
    role: "Co-Founder · Vision & Systems",
    initials: "NS",
    photo: "/team/naman-sharma.jpg",
    bio: "Naman founded KLYVEN with the conviction that software should be built to last — fast, intelligent, and open. He drives the vision for AI-native platforms and real-time systems, and leads the engineering culture behind everything we ship.",
    tags: ["AI-native platforms", "Real-time systems", "Open source"],
    accent: "lime",
    featured: true,
    instagram: "https://www.instagram.com/naman.infinity",
    instagramHandle: "@naman.infinity",
  },
  {
    name: "Ayush Mishra",
    role: "Co-Founder · Products & Experience",
    initials: "AM",
    photo: "/team/ayush-mishra.jpg",
    bio: "Ayush founded KLYVEN to reshape how people and communities interact with technology. He focuses on products, operating systems, and experiences built for the future — turning ambitious ideas into things people can actually use.",
    tags: ["Product strategy", "Operating systems", "Experience design"],
    accent: "cobalt",
    featured: true,
    instagram: "https://www.instagram.com/ayush.mishra7532",
    instagramHandle: "@ayush.mishra7532",
  },
  {
    name: "Vinayak Pandey",
    role: "Marketing Leader",
    initials: "VP",
    photo: "/team/vinayak-pandey.jpg",
    bio: "Vinayak leads marketing at KLYVEN, shaping how the company tells its story and connects its products with the people who need them.",
    tags: ["Marketing strategy", "Growth", "Brand storytelling"],
    accent: "cobalt",
    coreTeam: true,
  },
  {
    name: "Alina Farooqui",
    role: "HR",
    initials: "AF",
    photo: "/team/alina-farooqui.jpg",
    bio: "Alina handles human resources at KLYVEN, supporting the people and culture behind the team.",
    tags: ["Human resources", "People operations"],
    accent: "coral",
    coreTeam: true,
  },
  {
    name: "Kritarth Kesarwani",
    role: "Marketing Advisor & Creative Head",
    initials: "KK",
    photo: "/team/kritarth-kesarwani.jpg",
    bio: "Kritarth advises on marketing and leads creative direction at KLYVEN, bringing ideas and campaigns to life across every touchpoint.",
    tags: ["Creative direction", "Marketing advisory", "Campaigns"],
    accent: "coral",
    coreTeam: true,
  },
  {
    name: "Raunak Kesarwani",
    role: "Hardware & AI Creativity",
    initials: "RK",
    photo: "/team/raunak-kesarwani.jpg",
    bio: "Raunak works at the intersection of hardware and AI creativity at KLYVEN, exploring how intelligent software meets physical devices.",
    tags: ["Hardware", "AI creativity", "Prototyping"],
    accent: "lime",
  },
];

export const BELIEFS = [
  {
    index: "01",
    title: "Build in the open.",
    body: "Tools and libraries should be shared freely. Our open-source work is MIT-licensed and community-driven — because great software belongs to everyone.",
  },
  {
    index: "02",
    title: "Engineer for scale.",
    body: "From real-time systems to AI-native platforms, we design software that is fast, reliable, and secure by default — built to last, not to demo.",
  },
  {
    index: "03",
    title: "Think beyond the horizon.",
    body: "We don't follow trends. We shape them — operating systems, AI products, and digital platforms that redefine what software can do.",
  },
];
