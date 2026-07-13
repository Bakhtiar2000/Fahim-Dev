export const contact = {
  name: "Md Bakhtiar Fahim",
  role: "Full Stack Web Developer",
  location: "Dhaka, Bangladesh",
  email: "bakhtiarfahim360@gmail.com",
  phone: "+8801879379797",
  // TODO: replace placeholder hrefs with real profile URLs
  socials: [
    { label: "GitHub", href: "https://github.com/Bakhtiar2000" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/mdbakhtiarfahim" },
    { label: "CodeChef", href: "https://www.codechef.com/users/bakhtiar2000" },
    { label: "Codeforces", href: "https://codeforces.com/profile/bakhtiar2000" },
  ],
};

export type Project = {
  id: string;
  codename: string;
  title: string;
  period: string;
  role: string;
  problem: string;
  solution: string;
  result: string;
  stack: string[];
  liveHref: string;
  repoHref: string;
};

export const projects: Project[] = [
  {
    id: "legalmate",
    codename: "CASE FILE #001",
    title: "Legalmate",
    period: "Oct 2023 – Dec 2023",
    role: "Team Lead",
    problem:
      "Clients needed a direct, trustworthy channel to reach lawyers, and the platform had to handle cases, payments and moderation in one place.",
    solution:
      "Built a lawyer–client communication platform where clients post cases and pay to contact lawyers, lawyers browse cases and manage their profiles, and admins manage lawyers, clients, cases, reviews and transactions.",
    result:
      "A complete marketplace loop — case posting, paid contact via SSLCommerz, real-time messaging with Socket.io, and a full admin back office.",
    stack: [
      "React.js",
      "Mongoose",
      "Axios",
      "Firebase",
      "Socket.io",
      "SSLCommerz",
      "Bcrypt",
      "DaisyUI",
    ],
    liveHref: "#TODO-legalmate-live",
    repoHref: "#TODO-legalmate-repo",
  },
  {
    id: "westeros-university",
    codename: "CASE FILE #002",
    title: "Westeros University",
    period: "May 2024 – Sep 2024",
    role: "Full Stack",
    problem:
      "A university needed one system for enrollment, grading, scheduling and access control across students, faculty and administrators.",
    solution:
      "Built a university management system: students enroll and view grades and schedules, faculty manage grades, and admins oversee semesters, courses and access.",
    result:
      "Role-based academic workflows end to end, with typed validation via Zod, JWT-secured access, and email notifications through Nodemailer.",
    stack: [
      "React.js",
      "Mongoose",
      "TypeScript",
      "Zod",
      "Multer",
      "Nodemailer",
      "Redux",
      "JWT",
      "Ant Design",
    ],
    liveHref: "#TODO-westeros-live",
    repoHref: "#TODO-westeros-repo",
  },
  {
    id: "arkham-healthcare",
    codename: "CASE FILE #003",
    title: "Arkham Healthcare",
    period: "Sep 2024 – Oct 2024",
    role: "Full Stack",
    problem:
      "Patients, doctors and admins needed a single healthcare system covering appointments, payments, prescriptions and reviews.",
    solution:
      "Built a healthcare management system: patients book appointments, pay, view prescriptions and review doctors; doctors manage appointments and histories; admins manage doctor accounts and system metadata.",
    result:
      "A full clinical workflow with a Prisma/PostgreSQL data layer, Zod-validated APIs, JWT auth and Cloudinary media handling.",
    stack: [
      "Prisma",
      "Express.js",
      "TypeScript",
      "Zod",
      "Cloudinary",
      "ts-node-dev",
      "JWT",
    ],
    liveHref: "#TODO-arkham-live",
    repoHref: "#TODO-arkham-repo",
  },
];

export const experience = [
  {
    company: "Softvence Agency",
    role: "Full Stack Developer",
    period: "Jan 2025 – Present",
    points: [
      "Led the backend team across multiple client projects, focused on performance optimization.",
      "Collaborated with frontend developers on UI improvements and API integrations.",
    ],
  },
];

export const skills: { category: string; items: string[] }[] = [
  {
    category: "Core",
    items: ["JavaScript", "TypeScript", "C++", "HTML5", "CSS3"],
  },
  {
    category: "Frameworks & Libraries",
    items: [
      "Node.js",
      "Express.js",
      "NestJS",
      "Mongoose",
      "React",
      "Next.js",
      "Redux",
      "ShadCN",
      "Ant Design",
      "Prisma",
    ],
  },
  {
    category: "Databases",
    items: ["MongoDB", "SQL", "PostgreSQL"],
  },
  {
    category: "Tools",
    items: [
      "GitHub",
      "Trello",
      "Netlify",
      "Stripe",
      "SSLCommerz",
      "Vercel",
      "Render",
      "npm",
      "Postman",
      "Firebase",
      "PgAdmin4",
      "Chrome DevTools",
    ],
  },
];

export const education = {
  degree: "BSc in Computer Science and Engineering",
  institution:
    "International University of Business, Agriculture and Technology",
  period: "May 2021 – Present",
  cgpa: "3.86 / 4.00",
};

export const achievements = [
  "Finalist — Dhaka Divisional Hackathon 2024 (Technocrats V2)",
];

export const languages = [
  { name: "Bangla", level: "Native" },
  { name: "English", level: "Fluent" },
  { name: "Hindi/Urdu", level: "Intermediate" },
];
