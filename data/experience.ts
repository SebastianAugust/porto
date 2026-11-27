import type { LucideIcon } from "lucide-react";
import {
  Briefcase,
  Users,
  CalendarCheck,
  Heart,
  Network,
  Sprout,
  GraduationCap,
  BookOpen,
} from "lucide-react";

export interface OrganizationEntry {
  period: string;
  role: string;
  org: string;
  bullets: string[];
  icon: LucideIcon;
}

/** Same shape as an organization role: internships and committees. */
export type ExperienceEntry = OrganizationEntry;

export interface EducationEntry {
  period: string;
  degree: string;
  org: string;
  bullets: string[];
  icon: LucideIcon;
}

/**
 * Internship and committee roles (fixed-term), shown under the "experience"
 * tab. Ongoing student-organization roles live in `organizations` below.
 */
export const experience: ExperienceEntry[] = [
  {
    period: "Oct 2026 — Present",
    role: "Project Manager & Frontend Developer Intern",
    org: "INAPR (Indonesian Association for Pattern Recognition)",
    icon: Briefcase,
    bullets: [
      "Leading a team of 3 rebuilding the Indonesian Association for Pattern Recognition website from scratch",
      "Wrote the BRD, set the scope, and coordinate with the mentor and the admin dashboard team",
      "Hands-on in the public frontend with Vite and the UI design in Figma",
    ],
  },
  {
    period: "May 2026 — Oct 2026",
    role: "Head of Executor",
    org: "Character Building Season",
    icon: Network,
    bullets: [
      "Led a cross-functional team of 44 staff across 4 divisions to execute direct participant-facing operations throughout the program",
      "Orchestrated real-time coordination between divisions to translate event concepts and plans into on-ground execution, ensuring consistent participant experience and safety",
      "Kept all four divisions in sync so planned activities ran on schedule and aligned with program objectives",
    ],
  },
  {
    period: "Sept 2025 — Nov 2025",
    role: "Project Officer",
    org: "Pekan Penghayatan Dharma, KMB Dharmavira",
    icon: CalendarCheck,
    bullets: [
      "Led and coordinated the execution of the event program",
      "Managed team coordination and event planning activities",
      "Oversaw communication between divisions during event preparation and implementation",
    ],
  },
  {
    period: "Jun 2025 — Oct 2025",
    role: "Head of Medical Division",
    org: "Character Building Season",
    icon: Heart,
    bullets: [
      "Led and coordinated the medical division during the event",
      "Managed team responsibilities and medical preparation",
      "Ensured participant health support and event safety procedures",
    ],
  },
];

export const organizations: OrganizationEntry[] = [
  {
    period: "Aug 2026 — Present",
    role: "Deputy Head of Internal Development Department",
    org: "KMB Dharmavira",
    icon: Sprout,
    bullets: [
      "Co-leading the Internal Development Department alongside the Department Head, coordinating a team of staff to design and run member development programs, internal evaluation systems, and community-building activities",
      "Overseeing execution of training, mentoring, and bonding initiatives to strengthen member engagement and organizational cohesion throughout the term",
      "Supporting internal evaluation processes to track member growth and inform department strategy alongside leadership",
    ],
  },
  {
    period: "Feb 2026 — Present",
    role: "Head of Human Resources",
    org: "Himatif FMIPA Unpad",
    icon: Users,
    bullets: [
      "Led human resource management and internal organizational development",
      "Coordinated member development and evaluation programs",
      "Managed internal communication and team coordination within the organization",
    ],
  },
];

export const education: EducationEntry[] = [
  {
    period: "Aug 2024 — Aug 2028",
    degree: "Bachelor's Degree, Computer Science (Informatics Engineering)",
    org: "Universitas Padjadjaran",
    icon: BookOpen,
    bullets: [
      "Currently pursuing a Bachelor's degree in Computer Science",
      "Studying software development, databases, algorithms, operating systems, and web development",
      "Actively involved in organizational and committee activities alongside academic studies",
    ],
  },
  {
    period: "Jul 2021 — May 2024",
    degree: "High School Diploma",
    org: "SMA Sutomo 1",
    icon: GraduationCap,
    bullets: [
      "Completed high school education with involvement in academic and extracurricular activities",
    ],
  },
];
