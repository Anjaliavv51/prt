import { projects as typedProjects } from "./projects";

export const navItems = [
  { name: "About", link: "#about" },
  { name: "Projects", link: "#projects" },
  { name: "Research", link: "#research" },
  { name: "Certificates", link: "/certificates" },
  { name: "Photography", link: "/photography" },
  { name: "Blogs", link: "https://medium.com/@plpanjali05" },
  { name: "Contact", link: "#contact" },
];

export const gridItems = [
  {
    id: 1,
    title:
      "I thrive on open-source collaboration, research-driven development, and knowledge sharing. TODO(owner) approve",
    description: "",
    className: "lg:col-span-3 md:col-span-6 md:row-span-4 lg:min-h-[60vh]",
    imgClassName: "w-full h-full",
    titleClassName: "justify-end",
    img: "/b1.svg",
    spareImg: "",
  },
  {
    id: 2,
    title:
      "Based in India (IST), open to global research collaborations and remote opportunities. TODO(owner) confirm",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "",
    spareImg: "",
  },
  {
    id: 3,
    title: "My tech stack",
    description: "Languages, AI/ML, Web & Tools",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-center",
    img: "",
    spareImg: "",
  },
  {
    id: 4,
    title: "Tech enthusiast with a passion for development and scientific computing.",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "/grid.svg",
    spareImg: "/b4.svg",
  },
  {
    id: 5,
    title: "Currently building a project on MI Classification",
    description: "CDHAT-Net",
    className: "md:col-span-3 md:row-span-2",
    imgClassName: "absolute right-0 bottom-0 md:w-96 w-60",
    titleClassName: "justify-center md:justify-start lg:justify-center",
    img: "/b5.svg",
    spareImg: "/grid.svg",
  },
  {
    id: 6,
    title: "Interested in starting a project or research collaboration?",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-center md:max-w-full max-w-60 text-center",
    img: "",
    spareImg: "",
  },
];

export const projects = typedProjects;

export const testimonials = [
  {
    quote:
      "Recognized as Top Performer / Top Contributor at GirlScript Summer of Code 2024 with 93 Pull Requests merged across open-source repositories.",
    name: "GirlScript Foundation India",
    title: "GSSoC 2024 Top Contributor · Rank 18",
  },
  {
    quote:
      "Awarded Certificate of Presentation for research on Machine Intelligence and Connected Autonomous Systems at MICA 2025.",
    name: "Springer & MICA 2025",
    title: "International Research Conference",
  },
];

export const companies = [
  {
    id: 1,
    name: "Springer",
    img: "/cloud.svg",
    nameImg: "/cloudName.svg",
  },
  {
    id: 2,
    name: "GSSoC",
    img: "/app.svg",
    nameImg: "/appName.svg",
  },
  {
    id: 3,
    name: "MANIT Bhopal",
    img: "/host.svg",
    nameImg: "/hostName.svg",
  },
  {
    id: 4,
    name: "GitHub",
    img: "/git.svg",
    nameImg: "/streamName.svg",
  },
];

export const workExperience = [
  {
    id: 1,
    title: "AI/ML Researcher & Developer · Research Projects",
    desc: "Developed CDHAT-Net for Motor Imagery EEG classification; designed ML cardiovascular risk prediction architectures; presented oral research at MICA 2025 (Springer) and ICDMB 2026 (MANIT Bhopal). Dates: 2024 – Present. TODO(owner): confirm lab & dates.",
    className: "md:col-span-2",
    thumbnail: "/exp3.svg",
  },
  {
    id: 2,
    title: "Open Source Contributor & Maintainer · GSSoC '24",
    desc: "Ranked 18 as Top Contributor at GirlScript Summer of Code 2024 with 93 merged PRs across open-source codebases; reviewed community PRs and maintained UI repositories. Dates: May 2024 – Aug 2024.",
    className: "md:col-span-2",
    thumbnail: "/exp2.svg",
  },
  {
    id: 3,
    title: "Full-Stack Web & AI Developer · Open Source",
    desc: "Engineered performant Next.js, TypeScript, and Three.js applications including Visualizing Transformer and Retro; created accessible UI systems and RESTful API endpoints. Dates: 2023 – Present. TODO(owner): specify organizations.",
    className: "md:col-span-2",
    thumbnail: "/exp4.svg",
  },
  {
    id: 4,
    title: "Video Editor & Creative Producer · Freelance / Drśya",
    desc: "Created high-retention video edits, motion graphics, and visual stories; awarded 2nd Place in Structures and Macro Photography categories by Drśya Multimedia Club. Dates: 2023 – Present. TODO(owner): confirm dates.",
    className: "md:col-span-2",
    thumbnail: "/exp1.svg",
  },
];

export const socialMedia = [
  {
    id: 1,
    name: "GitHub",
    img: "/git.svg",
    href: "https://github.com/Anjaliavv51",
  },
  {
    id: 2,
    name: "Twitter/X",
    img: "/twit.svg",
    href: "https://x.com/Pavananjal75042",
  },
  {
    id: 3,
    name: "LinkedIn",
    img: "/link.svg",
    href: "https://www.linkedin.com/in/lakshmi-pavananjali-pamidi-766760296",
  },
  {
    id: 4,
    name: "Discord",
    img: "/discord.svg",
    href: "https://discordapp.com/users/1179655863926013972",
  },
  {
    id: 5,
    name: "Instagram",
    img: "/insta.svg",
    href: "https://www.instagram.com/nameits.any",
  },
];
