export const SITE = {
  name: "Too Much Tools",
  tagline: "Developer utilities without the data leak.",
  description:
    "A privacy-first collection of developer utilities that run locally in your browser. JSON, Base64, JWT, regex, cron, C#, and more, your data never leaves your device.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://toomuch.tools",
  repo: "https://github.com/Milvasoft/too-much-tools",
} as const;
