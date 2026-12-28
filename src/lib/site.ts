export const site = {
  name: "Orbit",
  origin: "https://www.skydocked.com",
  support: "vernondustin047@gmail.com",
  version: "1.0",
  title: "Orbit — Local agents, native desktop, zero Docker",
  description:
    "Orbit is a native desktop agent with a local agentd daemon. Multi-provider models, durable memory, reusable skills, routines, and an iPhone companion. Choose local or hosted AI models.",
  repo: "https://github.com/l0cky12/grok-bot-clone",
  releases: "https://github.com/l0cky12/grok-bot-clone/releases",
} as const;

export const nav = [
  { href: "/docs/install", label: "Install" },
  { href: "/docs/architecture", label: "Architecture" },
  { href: "/docs/skills", label: "Skills" },
  { href: "/docs/security", label: "Security" },
] as const;

export const docsNav = [
  {
    title: "Start",
    items: [
      { href: "/docs", label: "Overview" },
      { href: "/docs/install", label: "Install & Quickstart" },
    ],
  },
  {
    title: "Concepts",
    items: [
      { href: "/docs/architecture", label: "Architecture" },
      { href: "/docs/skills", label: "Skills & memory" },
      { href: "/docs/security", label: "Security" },
    ],
  },
] as const;
