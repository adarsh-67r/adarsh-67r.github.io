import {
  Atom01Icon,
  Briefcase08Icon,
  CodeXmlIcon,
} from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"

import type { Experience } from "@/features/portfolio/types/experiences"

export const EXPERIENCES: Experience[] = [
  {
    id: "arithi",
    companyName: "ARITHI",
    companyLogo: "",
    companyWebsite: "https://arithi.in",
    location: "Rourkela, Odisha, India",
    locationType: "Hybrid",
    positions: [
      {
        id: "arithi-cofounder",
        title: "Co-Founder & CEO",
        employmentPeriod: {
          start: "01.2026",
        },
        employmentType: "Full-time",
        icon: <HugeiconsIcon icon={Briefcase08Icon} strokeWidth={1.75} />,
        description: `- Manage product, strategy and operations at an EdTech startup pre-incubated at NIT Rourkela. CEO since November 2026, COO before that.
- Led the technical team in building the web platform.
- Developed the public pages of the company website in Next.js, and REST APIs for event scoring and leaderboards.
- Chief Advisor for AVANTRA 2026, a two-day inter-school science fest.`,
        skills: ["Next.js", "REST APIs", "Product", "Strategy", "Operations"],
        isExpanded: true,
      },
    ],
    isCurrentEmployer: true,
  },
  {
    id: "ecell-nitr",
    companyName: "Entrepreneurship Cell, NIT Rourkela",
    companyLogo: "",
    location: "Rourkela, Odisha, India",
    locationType: "On-site",
    positions: [
      {
        id: "ecell-tech",
        title: "Technical Team Member",
        employmentPeriod: {
          start: "08.2026",
        },
        icon: <HugeiconsIcon icon={CodeXmlIcon} strokeWidth={1.75} />,
        description: "Technical team member at E-Cell, NIT Rourkela.",
      },
    ],
  },
  {
    id: "axiom-nitr",
    companyName: "Axiom, Mathematics Club of NIT Rourkela",
    companyLogo: "",
    location: "Rourkela, Odisha, India",
    locationType: "On-site",
    positions: [
      {
        id: "axiom-member",
        title: "Content, Design & Technical Team Member",
        employmentPeriod: {
          start: "02.2026",
        },
        icon: <HugeiconsIcon icon={Briefcase08Icon} strokeWidth={1.75} />,
        description:
          "Maths enthusiast, content writer, and design and technical team member at NIT Rourkela's maths club.",
      },
    ],
  },
  {
    id: "quantum-nitr",
    companyName: "Quantum Club, NIT Rourkela",
    companyLogo: "",
    location: "Rourkela, Odisha, India",
    locationType: "On-site",
    positions: [
      {
        id: "quantum-member",
        title: "Quantum Computing Team Member",
        employmentPeriod: {
          start: "11.2026",
        },
        icon: <HugeiconsIcon icon={Atom01Icon} strokeWidth={1.75} />,
        description: "Member of the quantum computing team.",
      },
    ],
  },
  {
    id: "girlscript",
    companyName: "GirlScript Summer of Code 2026",
    companyLogo: "",
    location: "Rourkela, Odisha, India",
    locationType: "Remote",
    positions: [
      {
        id: "girlscript-contributor",
        title: "Open Source Contributor",
        employmentPeriod: {
          start: "05.2026",
          end: "08.2026",
        },
        icon: <HugeiconsIcon icon={CodeXmlIcon} strokeWidth={1.75} />,
        description:
          "Built a [GitHub Actions CI pipeline for UniEvent](https://github.com/roshankumar0036singh/Uni-Event/pull/52) and fixed physics and scoring bugs in web games.",
      },
    ],
  },
  {
    id: "axyl-os",
    companyName: "Axyl OS (Arch-based Linux distribution)",
    companyLogo: "",
    location: "Remote",
    locationType: "Remote",
    positions: [
      {
        id: "axyl-specialist",
        title: "Linux Specialist",
        employmentPeriod: {
          start: "05.2021",
          end: "05.2022",
        },
        employmentType: "Part-time",
        icon: <HugeiconsIcon icon={CodeXmlIcon} strokeWidth={1.75} />,
        description: `- Automated ISO builds and releases with GitHub Actions, and wrote the first build workflow for the EndeavourOS ISO.
- Developed and maintained packages, and supported new users.`,
      },
    ],
  },
]
