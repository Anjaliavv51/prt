import fs from "fs";
import path from "path";
import { revalidatePath } from "next/cache";
import { readContent, persistContent, storageReady, STORAGE_SETUP } from "./portfolio-storage";

export interface ProfileData {
  name: string;
  role: string;
  headline: string;
  bio: string;
  email: string;
  dpImage: string;
  resumeLink: string;
  ctaText: string;
}

export interface NavItem {
  name: string;
  link: string;
}

export interface ProjectItem {
  id: number;
  title: string;
  des: string;
  img: string;
  iconLists: string[];
  link: string;
  summary?: string;
  image?: string;
  github?: string;
  live?: string;
  sourceLabel?: string;
  showInResearch?: boolean;
  tags?: string[];
  featured?: boolean;
}

export interface ExperienceItem {
  id: number;
  title: string;
  desc: string;
  thumbnail: string;
  className?: string;
}

export interface SocialMediaItem {
  id: number;
  name?: string;
  img: string;
  href: string;
}

export interface GridItem {
  id: number;
  title: string;
  description: string;
  className: string;
  imgClassName: string;
  titleClassName: string;
  img: string;
  spareImg: string;
}

export interface CertificateItem {
  id: number;
  title: string;
  subtitle?: string;
  paperTitle?: string;
  category: "Research Conference" | "Open Source" | "Achievement" | "Other" | string;
  issuer: string;
  issueDate: string;
  credentialId?: string;
  image: string;
  pdfUrl?: string;
  additionalImages?: string[];
  description?: string;
}

export interface PhotographItem {
  id: number;
  title: string;
  category: "Structures" | "Macro" | "Nature" | "Creative" | "Portraits" | string;
  image: string;
  caption?: string;
  award?: string;
  location?: string;
  date?: string;
  featured?: boolean;
}

export interface PortfolioContent {
  profile: ProfileData;
  navItems: NavItem[];
  projects: ProjectItem[];
  workExperience: ExperienceItem[];
  socialMedia: SocialMediaItem[];
  gridItems: GridItem[];
  certificates: CertificateItem[];
  photography: PhotographItem[];
  updatedAt: string;
}

const DATA_FILE_PATH = path.join(process.cwd(), "data", "portfolio-content.json");
export const DEFAULT_PHOTOGRAPHY: PhotographItem[] = [
  {
    id: 1,
    title: "Structural Elegance & Geometric Symmetry",
    category: "Structures",
    image: "/certificates/drsya-photography-excellence.png",
    award: "🥈 2nd Place — Structures Photography Category",
    caption: "Award-winning capture celebrating architectural perspective, structural harmony, and geometric lines.",
    location: "Amrita Vishwa Vidyapeetham",
    featured: true,
  },
  {
    id: 2,
    title: "Macro Details & Optical Textures",
    category: "Macro",
    image: "/b1.svg",
    award: "🥈 2nd Place — Macro Photography Category",
    caption: "Award-winning extreme close-up capturing organic patterns and light refraction.",
    location: "Macro Studio",
    featured: true,
  },
  {
    id: 3,
    title: "Urban Luminescence & Symmetry",
    category: "Structures",
    image: "/b5.svg",
    caption: "Golden hour interplay of illumination, shadows, and architectural geometry.",
    location: "Urban Center",
    featured: false,
  },
  {
    id: 4,
    title: "Microscopic Petal Textures",
    category: "Macro",
    image: "/grid.svg",
    caption: "Macro focus on delicate natural pigments and organic structural textures.",
    location: "Botanical Garden",
    featured: false,
  },
];

export const DEFAULT_PORTFOLIO_CONTENT: PortfolioContent = {
  profile: {
    name: "PAMIDI LAKSHMI PAVANANJALI",
    role: "AI/ML Researcher & Full-Stack Developer",
    headline: "Building intelligent systems and the interfaces around them.",
    bio: "Hi, I'm Pavananjali: AI/ML researcher, full-stack developer, open-source contributor and photographer.",
    email: "plpanjali05@gmail.com",
    dpImage: "/dp.jpg",
    resumeLink: "https://drive.google.com/file/d/1zY5hGuvC-44b8hQJEn3KXADNNnXyZtI2/view?usp=sharing",
    ctaText: "Show my work",
  },
  navItems: [
    { name: "About", link: "#about" },
    { name: "Projects", link: "#projects" },
    { name: "Research", link: "#research" },
    { name: "Certificates", link: "/certificates" },
    { name: "Photography", link: "/photography" },
    { name: "Blogs", link: "https://medium.com/@plpanjali05" },
    { name: "Contact", link: "#contact" },
  ],
  gridItems: [
    {
      id: 1,
      title: "I thrive on open-source collaboration, research-driven development, and knowledge sharing.",
      description: "",
      className: "lg:col-span-3 md:col-span-6 md:row-span-4 lg:min-h-[60vh]",
      imgClassName: "w-full h-full",
      titleClassName: "justify-end",
      img: "/b1.svg",
      spareImg: "",
    },
    {
      id: 2,
      title: "Based in India (IST), interested in research collaborations and engineering opportunities.",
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
  ],
  projects: [
    {
      "id": 1,
      "title": "CDHAT-Net: Motor Imagery EEG Classification",
    "showInResearch": true,
      "des": "Research on motor imagery EEG classification using graph and attention-based deep learning for brain–computer interfaces.",
      "summary": "Research on motor imagery EEG classification using graph and attention-based deep learning for brain–computer interfaces.",
      "img": "/project-previews/cdhat-brain-eeg.webp",
      "image": "/project-previews/cdhat-brain-eeg.webp",
      "tags": [
        "Python",
        "PyTorch",
        "EEG",
        "Deep Learning",
        "Graph Attention"
      ],
      "iconLists": [],
      "github": "",
      "link": "",
      "featured": true,
      "sourceLabel": "Research project"
    },
    {
      "id": 2,
      "title": "Visualizing Transformer",
      "des": "Interactive Transformer explainer with animated encoder–decoder flow, guided matrix calculations, an attention lab, and parameter visualization.",
      "summary": "Interactive Transformer explainer with animated encoder–decoder flow, guided matrix calculations, an attention lab, and parameter visualization.",
      "img": "/project-previews/transformer-live.webp",
      "image": "/project-previews/transformer-live.webp",
      "tags": [
        "HTML",
        "CSS",
        "JavaScript",
        "KaTeX",
        "Transformers"
      ],
      "iconLists": [],
      "github": "https://github.com/Anjaliavv51/visualizing-transformer",
      "link": "https://github.com/Anjaliavv51/visualizing-transformer",
      "live": "https://visualizing-transformer.vercel.app/",
      "featured": true
    },
    {
      "id": 3,
      "title": "Heart Disease Prediction System",
      "des": "Compared machine learning classifiers for heart disease prediction using data preprocessing, train/test splits, confusion matrices, and ROC-AUC evaluation.",
      "summary": "Compared machine learning classifiers for heart disease prediction using data preprocessing, train/test splits, confusion matrices, and ROC-AUC evaluation.",
      "img": "/project-previews/heart-illustration.webp",
      "image": "/project-previews/heart-illustration.webp",
      "tags": [
        "Python",
        "Scikit-learn",
        "XGBoost",
        "Pandas",
        "Machine Learning"
      ],
      "iconLists": [],
      "github": "https://github.com/Anjaliavv51/HeartDisease",
      "link": "https://github.com/Anjaliavv51/HeartDisease",
      "featured": true,
      "sourceLabel": "Private repository"
    },
    {
      "id": 4,
      "title": "Retro",
      "des": "Vintage e-commerce storefront with an interactive cart and natural-language product search using hybrid RAG retrieval.",
      "summary": "Vintage e-commerce storefront with an interactive cart and natural-language product search using hybrid RAG retrieval.",
      "img": "/project-previews/retro-live.webp",
      "image": "/project-previews/retro-live.webp",
      "tags": [
        "JavaScript",
        "Node.js",
        "Python",
        "HTML",
        "CSS",
        "Express",
        "Scikit-learn",
        "MongoDB",
        "Vercel"
      ],
      "iconLists": [],
      "github": "https://github.com/Anjaliavv51/Retro",
      "link": "https://github.com/Anjaliavv51/Retro",
      "featured": true,
      "live": "https://retro-vintage-two.vercel.app/"
    },
    {
      "id": 5,
      "title": "Touch-No-Fire-Game",
      "des": "Keyboard-controlled browser game: collect food to score points, dodge moving fire hazards that multiply at even scores, and replay after game over.",
      "summary": "Keyboard-controlled browser game: collect food to score points, dodge moving fire hazards that multiply at even scores, and replay after game over.",
      "img": "/touch-no-fire-preview.webp",
      "image": "/touch-no-fire-preview.webp",
      "tags": [
        "HTML",
        "CSS",
        "JavaScript"
      ],
      "iconLists": [],
      "github": "https://github.com/Anjaliavv51/Touch-No-Fire-Game",
      "live": "https://touch-no-fire-game.vercel.app/",
      "link": "https://github.com/Anjaliavv51/Touch-No-Fire-Game",
      "featured": false
    },
  ],
  workExperience: [
    {
      id: 1,
      title: "AI/ML Researcher & Developer · Research Projects",
      desc: "Developed CDHAT-Net for motor imagery EEG classification; evaluated machine learning models for cardiovascular risk prediction; presented research at MICA 2025 (ICFAI University Tripura) and ICDMB 2026 (MANIT Bhopal).",
      className: "md:col-span-2",
      thumbnail: "/exp3.svg",
    },
    {
      id: 2,
      title: "Open Source Contributor & Maintainer · GSSoC '24",
      desc: "Ranked 18 as Top Contributor at GirlScript Summer of Code 2024 with 93 merged PRs across open-source codebases; reviewed community PRs and maintained UI repositories.",
      className: "md:col-span-2",
      thumbnail: "/exp2.svg",
    },
    {
      id: 3,
      title: "Full-Stack Web & AI Developer · Open Source",
      desc: "Built interactive web projects including Visualizing Transformer and Retro; developed accessible user interfaces and worked with RESTful APIs.",
      className: "md:col-span-2",
      thumbnail: "/exp4.svg",
    },
    {
      id: 4,
      title: "Video Editor & Creative Producer · Freelance / Drśya",
      desc: "Created video edits, motion graphics, and visual stories; awarded 2nd Place in Structures and Macro Photography categories by Drśya Multimedia Club.",
      className: "md:col-span-2",
      thumbnail: "/exp1.svg",
    },
  ],
  socialMedia: [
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
  ],
  certificates: [
    {
      id: 5,
      title: "Fueling Data Intelligence in Modern DataOps",
      subtitle: "Gold Certification · 94% Assessment Score",
      category: "Professional Certification",
      issuer: "FutureSkills Prime · nasscom",
      issueDate: "12 December 2026",
      credentialId: "FSP/2026/12/10579769",
      image: "/certificates/futureskills-dataops-2026-p1.webp",
      additionalImages: ["/certificates/futureskills-dataops-2026-p2.webp"],
      description: "Successfully cleared the Fueling Data Intelligence in Modern DataOps assessment with a Gold result and a score of 94 out of 100, aligned to IT-ITeS Sector Skills Council nasscom competency standards.",
    },
    {
      id: 1,
      title: "4th International Conference on Advanced Communications and Machine Intelligence (MICA 2025)",
      paperTitle: "A Comprehensive Analysis of Heart Disease Prediction Using Machine Learning Approaches",
      subtitle: "Conference Presentation Certificate",
      category: "Research Conference",
      issuer: "ICFAI University Tripura · MICA 2025",
      issueDate: "22–24 December 2025",
      credentialId: "Paper ID: 56",
      image: "/certificates/mica-2025-springer.png",
      pdfUrl: "/api/admin/documents/mica-2025-springer.pdf",
      description: "Presented “A Comprehensive Analysis of Heart Disease Prediction Using Machine Learning Approaches” at MICA 2025, organized by ICFAI University Tripura.",
    },
    {
      id: 2,
      title: "International Conference on Advanced Design, Materials, and Biomedical Engineering (ICDMB 2026)",
      paperTitle: "DCFG-Net: A Dynamic Cross-Frequency Graph Network for Interpretable EEG Motor Imagery Classification",
      subtitle: "MANIT Bhopal & ANRF Sponsored Conference Presentation",
      category: "Research Conference",
      issuer: "MANIT Bhopal & Anusandhan National Research Foundation (ANRF)",
      issueDate: "8–9 October 2026",
      credentialId: "Paper ID: 150",
      image: "/certificates/icdmb-2026-manit.png",
      pdfUrl: "/api/admin/documents/icdmb-2026-manit.pdf",
      description: "Presented “DCFG-Net: A Dynamic Cross-Frequency Graph Network for Interpretable EEG Motor Imagery Classification” at the ANRF-sponsored ICDMB 2026 conference at MANIT Bhopal.",
    },
    {
      id: 3,
      title: "GirlScript Summer of Code 2024 - Top Contributor & Top Performer",
      subtitle: "Certificate of Appreciation & GSSoC'24 Top Performer Achievements",
      category: "Open Source",
      issuer: "GirlScript Foundation India",
      issueDate: "August 2024",
      credentialId: "GSSoC2024_OST100C_6A152B3C",
      image: "/certificates/gssoc-2024-open-source-p1.png",
      additionalImages: [
        "/certificates/gssoc-2024-open-source-p2.png",
        "/certificates/gssoc-2024-open-source-p3.png",
      ],
      pdfUrl: "/api/admin/documents/gssoc-2024-open-source.pdf",
      description: "Designated as Top Performer / Top Contributor at GirlScript Summer of Code 2024 with 93 Pull Requests merged, Rank 18, and 8 achievement badges across multiple open-source repositories.",
    },
    {
      id: 4,
      title: "The Best Photograph Challenge - Certificate of Excellence",
      subtitle: "Secured 2nd Place in both Structures and Macro Photography Categories",
      category: "Creative & Arts",
      issuer: "Drśya, the Multimedia Club of Amrita Vishwa Vidyapeetham",
      issueDate: "Certificate of Excellence",
      image: "/certificates/drsya-photography-excellence.png",
      pdfUrl: "/api/admin/documents/drsya-photography-excellence.pdf",
      description: "Secured 2nd Place in both Structures and Macro Photography categories in The Best Photograph Challenge organized by Drśya, the Multimedia Club of Amrita Vishwa Vidyapeetham. 'Keep capturing. Keep creating.'",
    },
  ],
  photography: DEFAULT_PHOTOGRAPHY,
  updatedAt: "2026-12-24T16:47:35.000Z",
};

/**
 * Read portfolio content from persistent file or serverless /tmp cache, initializing with defaults if missing
 */
function baselineContent(): PortfolioContent {
  try {
    const data = JSON.parse(fs.readFileSync(DATA_FILE_PATH, "utf8"));
    return { ...DEFAULT_PORTFOLIO_CONTENT, ...data, profile: { ...DEFAULT_PORTFOLIO_CONTENT.profile, ...data.profile } };
  } catch { return DEFAULT_PORTFOLIO_CONTENT; }
}

function mergeContent(base: PortfolioContent, incoming: Partial<PortfolioContent>): PortfolioContent {
  const updated = { ...base, ...incoming, profile: { ...base.profile, ...(incoming.profile || {}) } };
  return updated;
}

export async function getPortfolioContent(strict = false): Promise<PortfolioContent> {
  const base = baselineContent();
  try {
    const saved = await readContent();
    if (saved && saved.content && typeof saved.content === "object") {
      return mergeContent(base, saved.content as Partial<PortfolioContent>);
    }
  } catch (err) {
    if (strict) throw err;
    console.warn("Persistent content could not be loaded; serving bundled content.");
  }
  return base;
}

/** Store only explicit owner-edited sections; reject unsafe URLs and raw PDFs in publicly served JSON. */
function validContent(data: Partial<PortfolioContent>): boolean {
  if (!data || typeof data !== "object" || Array.isArray(data)) return false;
  const allowed = new Set(["profile","navItems","projects","workExperience","socialMedia","gridItems","certificates","photography","updatedAt"]);
  if (Object.keys(data).some(key => !allowed.has(key))) return false;
  for (const key of ["navItems","projects","workExperience","socialMedia","gridItems","certificates","photography"] as const) {
    const list = data[key]; if (list !== undefined && (!Array.isArray(list) || list.length > 250 || list.some(x => !x || typeof x !== "object" || Array.isArray(x)))) return false;
  }
  const keys = new Set(["image","img","link","live","github","href","thumbnail","dpImage","resumeLink","spareImg"]);
  function validate(value: unknown, key = ""): boolean {
    if (typeof value === "string") {
      if (value.length > 10000) return false;
      if (key === "pdfUrl") return !value || /^\/api\/admin\/documents\/[A-Za-z0-9_.-]+\.pdf$/.test(value);
      if (keys.has(key)) return !value || /^#[-\w]+$/.test(value) || /^\/(?!\/|\\)/.test(value) || /^https?:\/\//i.test(value) || (key === "href" && /^mailto:/i.test(value));
      return true;
    }
    if (Array.isArray(value)) return value.length <= 250 && value.every(x => validate(x,key === "additionalImages" || key === "iconLists" ? "image" : ""));
    if (value && typeof value === "object") return Object.entries(value).every(([k,v]) => validate(v,k));
    return value === null || ["number","boolean","undefined"].includes(typeof value);
  }
  return validate(data);
}

export async function savePortfolioContent(newContent: Partial<PortfolioContent>): Promise<{success:boolean;content?:PortfolioContent;error?:string;conflict?:boolean;unavailable?:boolean}> {
  if (!storageReady()) return {success:false,error:STORAGE_SETUP,unavailable:true};
  if (!validContent(newContent)) return {success:false,error:"The content contains an invalid field or unsafe link. Check the form and try again."};
  try {
    const base = baselineContent();
    const saved = await readContent();
    const current = saved?.content && typeof saved.content === "object"
      ? mergeContent(base,saved.content as Partial<PortfolioContent>) : base;
    if (newContent.updatedAt !== current.updatedAt) {
      return {success:false,conflict:true,error:"The portfolio changed in another tab. Refresh the dashboard before publishing."};
    }
    const updated = { ...mergeContent(current,newContent), updatedAt: new Date().toISOString() };
    await persistContent(updated,saved?.etag);
    for (const route of ["/","/admin","/certificates","/photography"]) {
      try { revalidatePath(route); } catch { /* local test */ }
    }
    return {success:true,content:updated};
  } catch (err) {
    console.error("Portfolio persistence failed", err instanceof Error ? err.name : "unknown");
    return {success:false,error:"Could not save permanently. Your draft is still available; check storage and try again.",unavailable:true};
  }
}
