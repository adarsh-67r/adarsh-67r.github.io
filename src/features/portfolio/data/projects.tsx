import {
  BotIcon,
  FlaskConicalIcon,
  GlobeIcon,
  ScanSearchIcon,
  SirenIcon,
  TerminalIcon,
} from "lucide-react"

import type { Project } from "../types/projects"

export const PROJECTS: Project[] = [
  {
    id: "roguelens",
    title: "RogueLens",
    period: {
      start: "12.2026",
      end: "12.2026",
    },
    link: "https://roguelens.vercel.app",
    skills: ["TypeScript", "Next.js", "Fastify", "PostgreSQL", "MCP"],
    description: `- AI incident-response platform that finds out why an AI agent failed, freezes the risky tool once a human approves, and tests the fix.
- [GitHub](https://github.com/adarsh-67r/RogueLens)`,
    icon: <ScanSearchIcon />,
    isExpanded: true,
  },
  {
    id: "avantra-2026",
    title: "AVANTRA 2026",
    period: {
      start: "10.2026",
      end: "12.2026",
    },
    link: "https://avantra.arithi.in",
    skills: ["Next.js", "Supabase", "PostgreSQL", "Tailwind CSS"],
    description: `- Website and event platform for a two-day inter-school science fest: registration, QR check-in and scoring. Co-developed in a team of two.
- Used for 160 exhibition participants and 300 event entries on 19 and 20 December 2026.
- [GitHub](https://github.com/Avantra-verse/avantra-1.0)`,
    icon: <FlaskConicalIcon />,
  },
  {
    id: "aapdamitra",
    title: "AapdaMitra",
    period: {
      start: "08.2026",
      end: "08.2026",
    },
    link: "https://aapda-mitra-sih.vercel.app",
    skills: ["FastAPI", "Python", "Next.js", "React Native", "PostgreSQL"],
    description: `- Disaster response platform that puts official alerts, citizen reports and rescue units on one map. Co-developed for Smart India Hackathon.
- Offline reporting in 14 languages, duplicate grouping and rescue unit matching.
- [GitHub](https://github.com/adarsh-67r/AapdaMitra)`,
    icon: <SirenIcon />,
  },
  {
    id: "cpx",
    title: "CPX",
    period: {
      start: "10.2026",
    },
    link: "https://github.com/adarsh-67r/cpx",
    skills: ["Rust", "SQLite"],
    description:
      "Competitive programming without leaving the terminal. Browse, test and stress-test Codeforces, CSES and AtCoder problems, with topic analytics.",
    icon: <TerminalIcon />,
  },
  {
    id: "routemind",
    title: "RouteMind",
    period: {
      start: "06.2026",
    },
    link: "https://routemind-ai-app.vercel.app",
    skills: ["React", "FastAPI", "SQLite"],
    description: `- AI model routing platform that sends each request to the best-suited model for quality, speed and cost, and explains the choice. Co-developed. Routes across Gemini, Groq, NVIDIA NIM and OpenRouter.
- [GitHub](https://github.com/pritesh-4/RouteMind)`,
    icon: <BotIcon />,
  },
  {
    id: "adarsh-portfolio",
    title: "adarsh-67.is-a.dev",
    period: {
      start: "01.2025",
    },
    link: "https://adarsh-67.is-a.dev",
    skills: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    description: "Personal portfolio and blog. Built with Next.js (this site).",
    icon: <GlobeIcon />,
  },
]
