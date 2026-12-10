import { IExperienceItem } from "@/types";

const experiences: IExperienceItem[] = [
  {
    designation: "Jr. ReactJs + NextJs Developer",
    company: "TechCompose Solutions Pvt. Ltd.",
    startDate: "Jul 2024",
    isCurrentJob: true,
    location: "Ahmedabad, Gujarat, India (On-site)",
    description: [
      "Built scalable web applications and reusable UI components using React.js, Next.js, and Redux.",
      "Integrated RESTful APIs and managed complex application state with modern frontend tooling.",
      "Optimized application performance with Chrome DevTools and collaborated in Agile workflows using Git.",
    ],
  },
  {
    designation: "ReactJs Intern",
    company: "TechCompose Solutions Pvt. Ltd.",
    startDate: "Jan 2024",
    endDate: "Jun 2024",
    isCurrentJob: false,
    location: "Ahmedabad, Gujarat, India (On-site)",
    description: [
      "Developed and tested responsive React.js user interfaces.",
      "Assisted with debugging, deployment, and UI performance improvements.",
    ],
  },
];

export default experiences;
