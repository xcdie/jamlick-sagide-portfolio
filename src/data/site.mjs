// Single source of truth for URLs and facts used across the site (SEO tags, JSON-LD, links, footer).
// Plain .mjs so astro.config.mjs can import it too. Nothing here reads environment variables.

/** Production domain. Used when the SITE_URL environment variable is not set. */
export const DEFAULT_SITE_URL = "https://jamlick-sagide-portfolio.vercel.app";

export const PERSON = {
  name: "Jamlick Sagide",
  jobTitle: "Software Developer",
  countryCode: "KE",
  description:
    "Software developer in Kenya working on backend systems, APIs and web applications, with a focus on cybersecurity and AI security.",
  knowsAbout: [
    "Software development",
    "Backend development",
    "API design",
    "Web development",
    "Cybersecurity",
    "AI security",
    "Website security assessment",
  ],
  // Add a path such as "/images/profile.jpg" ONLY once a real photo is published there.
  // It is then included in the Person structured data automatically.
  image: undefined,
};

/** Public profiles. Used for Person "sameAs", the footer and the contact page. */
export const PROFILES = [
  { key: "github", label: "GitHub", url: "https://github.com/xcdie" },
  { key: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/in/jamlick-sagide-b6075434a/" },
  { key: "tryhackme", label: "TryHackMe", url: "https://tryhackme.com/p/jamlickmarsh400" },
  { key: "instagram", label: "Instagram", url: "https://www.instagram.com/_.wun.a/" }
];

export const PROJECTS = {
  kollektiv: {
    name: "Kollektiv",
    path: "/projects/kollektiv/",
    live: "https://kollektiv-1.onrender.com/",
    repo: "https://github.com/xcdie/kollektiv",
    summary:
      "A professional community platform designed around collaboration, learning, project showcases and career opportunities.",
  },
  webguard: {
    name: "KE WEBGUARD",
    path: "/projects/ke-webguard/",
    live: "https://ke-webguard.onrender.com/",
    repo: "https://github.com/xcdie/KE-WEBGUARD",
    summary:
      "A website security assessment platform focused on helping website owners understand and improve their security posture.",
  },
};
