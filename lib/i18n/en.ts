import type { Content } from "./types";

export const en: Content = {
  profile: {
    name: "Bryan Gersain Bonilla Nandayapa",
    shortName: "Bryan Bonilla",
    role: "Full-Stack Software Engineer",
    location: "Querétaro, México",
    tagline:
      "4+ years charting full-stack code across the Grand Line — from backend engine rooms to the crow's-nest of the frontend.",
    summary:
      "Full-stack software engineer with 4+ years of experience building production systems end to end, most recently with the Innovation & KLO Teams at Petco. Comfortable moving between backend services, cloud infrastructure, and polished React/Next.js interfaces — and increasingly working alongside AI pair-programming tools like Claude Code to move faster without cutting corners.",
    email: "bryanbona0406@gmail.com",
    linkedin: "https://linkedin.com/in/BryanBN",
    github: "https://github.com/BryanBonilla",
    linkedinLabel: "linkedin.com/in/BryanBN",
    githubLabel: "github.com/BryanBonilla",
  },

  nav: {
    logBook: "Log Book",
    arsenal: "Arsenal",
    treasures: "Treasures",
    honors: "Honors",
    contact: "Contact",
  },

  hero: {
    kicker: "Log Pose stamped",
    ctaPrimary: "Read the Log",
    ctaSecondary: "Send word",
    stat1: "4+ Years at Sea",
    stat2: "Full-Stack Engineer",
    stat3: "Currently: Petco \u2014 Innovation & KLO",
  },

  waypoints: {
    logBook: {
      bearing: "Waypoint 01",
      title: "The Log Book",
      subtitle: "About & experience",
    },
    arsenal: {
      bearing: "Waypoint 02",
      title: "The Arsenal",
      subtitle: "Tools & technologies",
    },
    treasures: {
      bearing: "Waypoint 03",
      title: "Treasures Charted",
      subtitle: "Selected projects \u2014 tap a fruit to taste its power",
    },
    honors: {
      bearing: "Waypoint 04",
      title: "Marks of the Voyage",
      subtitle: "Education & honors",
    },
    contact: {
      bearing: "Waypoint 05",
      title: "Den Den Mushi",
      subtitle: "Get in touch",
    },
  },

  logBook: [
    {
      id: "petco",
      bearing: "LAT 20\u00b035'N \u2014 PRESENT DAY",
      role: "Software Engineer",
      org: "Petco \u2014 Innovation & KLO Teams",
      period: "Mar 2025 \u2013 Apr 2026",
      points: [
        "Built and shipped full-stack features end to end across internal tools and customer-facing systems.",
        "Triaged and resolved production incidents tracked through ServiceNow, keeping response times tight under pressure.",
        "Wrote and maintained end-to-end test coverage with Playwright to catch regressions before they shipped.",
        "Optimized data-heavy views with pagination and query tuning to keep large datasets fast and responsive.",
        "Worked across AWS services for infrastructure, and adopted Claude Code as a daily pair-programming tool in the dev workflow.",
      ],
      stack: ["React", "Next.js", "Node.js", "AWS", "Playwright", "Claude Code"],
    },
    {
      id: "fif",
      bearing: "LAT 20\u00b035'N \u2014 EARLIER VOYAGE",
      role: "Backend Developer",
      org: "Centro de Desarrollo FIF / NutriSmartTR",
      period: "Nov 2021 \u2013 Aug 2024",
      points: [
        "Designed and built backend services and data models using Prisma over MongoDB.",
        "Worked across the stack on a nutrition-focused product, from data modeling to API design.",
        "Spent nearly three years on one crew \u2014 the kind of tenure that teaches you a codebase's every current.",
      ],
      stack: ["Node.js", "Prisma", "MongoDB"],
    },
  ],

  arsenal: [
    { id: "languages", label: "Languages", items: ["JavaScript", "TypeScript", "Python", "SQL"] },
    { id: "frontend", label: "Frontend", items: ["React", "Next.js", "Tailwind CSS"] },
    { id: "backend", label: "Backend", items: ["Node.js", "NestJS", "Microservices", "SOLID"] },
    { id: "data", label: "Data & Storage", items: ["PostgreSQL", "MongoDB", "Prisma"] },
    {
      id: "cloud",
      label: "Cloud & DevOps",
      items: [
        "AWS S3",
        "AWS Lambda",
        "DynamoDB",
        "CloudWatch",
        "IAM",
        "Secrets Manager",
        "Docker",
        "CI/CD",
        "Git / GitHub",
      ],
    },
    {
      id: "practice",
      label: "Practice & Tooling",
      items: ["Playwright", "AI-Assisted Development (Claude Code)"],
    },
  ],

  treasures: [
    {
      id: "catalogo-ia",
      name: "Cat\u00e1logo + IA",
      role: "Creator & Developer",
      statusKey: "in-progress",
      summary:
        "A catalog management panel for nested sub-products, paired with a natural-language AI assistant that lets a non-technical operator manage inventory and pricing by simply describing what they want changed.",
      points: [
        "Nested sub-product catalog structure with full CRUD, built for real merchandising complexity rather than a flat product list.",
        "A natural-language assistant layer that interprets plain requests and turns them into safe, structured catalog operations.",
        "Stripe integration for pricing and checkout flows tied directly to the catalog data model.",
      ],
      stack: ["Next.js", "TypeScript", "PostgreSQL", "Stripe", "AI Assistant"],
      epithet: "Power unknown \u2014 Logia, catalog & commerce",
    },
    {
      id: "petmatch",
      name: "PetMatch",
      role: "Tech Lead",
      statusKey: "shipped",
      summary:
        "An adoption platform connecting adopters directly with veterinary clinics and shelters \u2014 combining adoption matching with a commission-based marketplace for pet products.",
      points: [
        "Led a five-developer team through architecture decisions, code review, and delivery.",
        "Designed the matching flow connecting adopters with veterinary clinics and shelters, plus a commission model for product sales.",
        "Built the interface in Next.js with NextUI, backed by MongoDB and AWS (S3, Lambda, IAM) for storage, media, and access control.",
      ],
      stack: ["Next.js", "NextUI", "MongoDB", "AWS S3", "AWS Lambda", "IAM"],
      crew: "Team of 5 developers",
      honors: ["Selected for DetonaFest 2024 (UAQ investment fair)"],
      epithet: "Power unknown \u2014 Paramecia, bonds adopters & shelters",
    },
    {
      id: "petco-ai",
      name: "Internal AI Assistant",
      role: "Contributor",
      statusKey: "confidential",
      summary:
        "An internal AI assistant built during my time on Petco's Innovation team. Under an NDA, so the code stays sealed in the ship's hold \u2014 but the short version: it helped the team move faster on internal workflows.",
      points: [],
      stack: [],
      locked: true,
      epithet: "Power unknown \u2014 sealed under NDA",
    },
  ],

  education: {
    degree: "B.S. in Software Engineering",
    school: "Universidad Aut\u00f3noma de Quer\u00e9taro",
    period: "Jul 2021 \u2013 Dec 2025",
    honors: [
      "Hackathon Troyano UAQ \u2014 2023 & 2024",
      "Winner, Proy\u00e9ctate 5th Edition",
      "Participant, DetonaFest 2024",
    ],
  },

  ui: {
    wantedLabel: "WANTED",
    tapShip: "Tap the ship to see the log",
    voyageShipLabel: "Voyage ship",
    lineIsOpen: "Line's open",
    tapToAnswer: "Tap to answer",
    ringTone: "Purururu\u2026 purururu\u2026\ncha-lin~",
    contactIntro:
      "Open to full-stack roles and interesting problems. The line is open \u2014 leave word and I'll ring back.",
    sealedNote:
      "This fruit's power stays sealed under NDA \u2014 no code, no details, just the fact that it exists and helped the team move faster.",
    tapFruit: "Tap to taste its power",
    sealedTapAnyway: "Sealed \u2014 tap anyway",
    statusShipped: "Shipped",
    statusInProgress: "In the works",
    statusConfidential: "Confidential",
    footerTagline: "Still charting the Grand Line of code",
    themeToLight: "Switch to light theme",
    themeToDark: "Switch to dark theme",
    copy: "Copy",
    copied: "Copied",
    closeModal: "Close",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    notFoundTitle: "Off the Charts",
    notFoundMessage:
      "This page sailed past the edge of the map. Even the Log Pose can't find a bearing for it.",
    notFoundCta: "Back to safe waters",
    githubLive: "Live from GitHub",
    githubRepos: "public repos",
    githubFollowers: "followers",
    githubUnavailable:
      "GitHub stats are napping right now \u2014 the profile link above still works.",
    contactFormOr: "Or leave a written message",
    contactFormName: "Name",
    contactFormEmail: "Email",
    contactFormMessage: "Message",
    contactFormSubmit: "Send message",
    contactFormSending: "Sending\u2026",
    contactFormSuccess: "Message sent \u2014 I'll get back to you soon.",
    contactFormError: "Something went wrong. Try again, or email me directly.",
  },
};
