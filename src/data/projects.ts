import { IProjectItem, ProjectType, RepoType } from "@/types";

const projects: IProjectItem[] = [
  {
    id: "rentably",
    title: "Rentably",
    description:
      "Peer-to-peer rental marketplace featuring Stripe/Stripe Connect split payments (50/50 pickup/return), automated payouts, availability checks, promo codes, and S3/CloudFront media delivery.",
    icon: "/skills/nextjs.png",
    repoType: RepoType.Private,
    projectType: ProjectType.Personal,
    tags: [
      "Next.js 15",
      "React 19",
      "TypeScript",
      "Drizzle ORM",
      "MySQL",
      "Stripe Connect",
      "AWS S3/CloudFront",
    ],
  },
  {
    id: "percentologist",
    title: "Percentologist",
    description:
      "Healthcare financial analytics and reporting platform with QuickBooks integration, role-based dashboards, and multi-library data visualizations.",
    icon: "/skills/react.svg",
    repoType: RepoType.Private,
    projectType: ProjectType.Personal,
    tags: ["React 17", "Redux", "React Query", "styled-components"],
  },
  {
    id: "inventory-payment-management",
    title: "Inventory & Payment Management System",
    description:
      "Enterprise multi-company/branch platform covering stock variants, ledgers, account reconciliation, Excel import/export, and real-time WebSocket notifications.",
    icon: "/skills/react.svg",
    repoType: RepoType.Private,
    projectType: ProjectType.Personal,
    tags: ["React 18", "TypeScript", "Vite", "Flowbite"],
  },
  {
    id: "nextlogin",
    title: "NextLogin",
    description:
      "Enterprise HRMS, CRM, and project management suite featuring payroll, leave/attendance tracking, calendars, drag-and-drop workflows, and reporting.",
    icon: "/skills/react.svg",
    repoType: RepoType.Private,
    projectType: ProjectType.Personal,
    tags: ["React", "Redux Toolkit", "MUI"],
  },
  {
    id: "biz-transact",
    title: "Biz Transact Support Frontend",
    description:
      "B2B admin dashboard for managing transactions, user and inventory operations, support tickets, refunds, and business analytics.",
    icon: "/skills/react.svg",
    repoType: RepoType.Private,
    projectType: ProjectType.Personal,
    tags: ["React 18", "TypeScript", "Vite", "Tailwind CSS", "Flowbite"],
  },
  {
    id: "klink",
    title: "Klink",
    description:
      "Firebase-backed mobile-oriented lead, customer, and employee tracking application designed for streamlined daily operations.",
    icon: "/skills/firebase.svg",
    repoType: RepoType.Private,
    projectType: ProjectType.Personal,
    tags: ["React.js", "SCSS", "Firebase"],
  },
];

export default projects;
