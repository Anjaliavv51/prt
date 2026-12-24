import fs from "fs";
import path from "path";
import os from "os";
import { revalidatePath } from "next/cache";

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
const TMP_DATA_FILE_PATH = path.join(os.tmpdir(), "portfolio-content.json");

const isServerless = Boolean(
  process.env.VERCEL ||
  process.env.AWS_LAMBDA_FUNCTION_NAME ||
  process.env.LAMBDA_TASK_ROOT
);

// In-memory memory cache for fast access within same serverless process
let inMemoryContentCache: PortfolioContent | null = null;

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
      "des": "Research on motor imagery EEG classification using graph and attention-based deep learning for brain–computer interfaces.",
      "summary": "Research on motor imagery EEG classification using graph and attention-based deep learning for brain–computer interfaces.",
      "img": "/project-previews/cdhat-net.svg",
      "image": "/project-previews/cdhat-net.svg",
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
      "img": "/project-previews/transformer.webp",
      "image": "/project-previews/transformer.webp",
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
      "img": "/project-previews/heart-disease.svg",
      "image": "/project-previews/heart-disease.svg",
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
      "img": "/project-previews/retro.webp",
      "image": "/project-previews/retro.webp",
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
    {
      "id": 7,
      "title": "apex-data-processor",
      "des": "Concurrent Java Spring Boot profile service with REST lookup, a synchronized LRU cache, in-memory storage, and ordered profile indexing.",
      "summary": "Concurrent Java Spring Boot profile service with REST lookup, a synchronized LRU cache, in-memory storage, and ordered profile indexing.",
      "img": "/project-previews/apex.svg",
      "image": "/project-previews/apex.svg",
      "tags": [
        "Java",
        "Spring Boot",
        "Maven",
        "REST API",
        "Concurrency"
      ],
      "iconLists": [],
      "github": "https://github.com/Anjaliavv51/apex-data-processor",
      "link": "https://github.com/Anjaliavv51/apex-data-processor",
      "featured": false
    }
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
  updatedAt: "2026-10-19T22:00:00.000Z",
};

/**
 * Read portfolio content from persistent file or serverless /tmp cache, initializing with defaults if missing
 */
export function getPortfolioContent(): PortfolioContent {
  // 0. Return in-memory cache if active
  if (inMemoryContentCache) {
    return inMemoryContentCache;
  }

  // 1. Try reading from TMP_DATA_FILE_PATH first (in-memory/serverless cache updated via admin dashboard)
  try {
    if (fs.existsSync(TMP_DATA_FILE_PATH)) {
      const raw = fs.readFileSync(TMP_DATA_FILE_PATH, "utf-8");
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object") {
        const result: PortfolioContent = {
          ...DEFAULT_PORTFOLIO_CONTENT,
          ...parsed,
          profile: { ...DEFAULT_PORTFOLIO_CONTENT.profile, ...(parsed.profile || {}) },
          certificates: parsed.certificates || DEFAULT_PORTFOLIO_CONTENT.certificates,
          photography: parsed.photography || DEFAULT_PORTFOLIO_CONTENT.photography || [],
        };
        inMemoryContentCache = result;
        return result;
      }
    }
  } catch (err) {
    console.warn("Could not read from TMP_DATA_FILE_PATH:", err);
  }

  // 2. Try reading from primary project repository data file
  try {
    if (fs.existsSync(DATA_FILE_PATH)) {
      const raw = fs.readFileSync(DATA_FILE_PATH, "utf-8");
      const parsed = JSON.parse(raw);
      const result: PortfolioContent = {
        ...DEFAULT_PORTFOLIO_CONTENT,
        ...parsed,
        profile: { ...DEFAULT_PORTFOLIO_CONTENT.profile, ...(parsed.profile || {}) },
        certificates: parsed.certificates || DEFAULT_PORTFOLIO_CONTENT.certificates,
        photography: parsed.photography || DEFAULT_PORTFOLIO_CONTENT.photography || [],
      };
      inMemoryContentCache = result;
      return result;
    }
  } catch (err) {
    console.error("Error reading portfolio data file:", err);
  }

  // 3. Initialize data file on first run if writable and not in serverless
  if (!isServerless) {
    try {
      const dir = path.dirname(DATA_FILE_PATH);
      if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(DATA_FILE_PATH, JSON.stringify(DEFAULT_PORTFOLIO_CONTENT, null, 2), "utf-8");
    } catch {
      // Expected in read-only environments
    }
  }

  inMemoryContentCache = DEFAULT_PORTFOLIO_CONTENT;
  return DEFAULT_PORTFOLIO_CONTENT;
}

/**
 * Save updated portfolio content atomically and revalidate public route
 * Gracefully handles read-only serverless environments (Vercel) without triggering EROFS
 */
export function savePortfolioContent(newContent: Partial<PortfolioContent>): { success: boolean; content?: PortfolioContent; error?: string } {
  try {
    const current = getPortfolioContent();
    const updated: PortfolioContent = {
      ...current,
      ...newContent,
      profile: {
        ...current.profile,
        ...(newContent.profile || {}),
      },
      gridItems: newContent.gridItems !== undefined ? newContent.gridItems : (current.gridItems || DEFAULT_PORTFOLIO_CONTENT.gridItems),
      projects: newContent.projects !== undefined ? newContent.projects : (current.projects || DEFAULT_PORTFOLIO_CONTENT.projects),
      workExperience: newContent.workExperience !== undefined ? newContent.workExperience : (current.workExperience || DEFAULT_PORTFOLIO_CONTENT.workExperience),
      certificates: newContent.certificates !== undefined ? newContent.certificates : (current.certificates || DEFAULT_PORTFOLIO_CONTENT.certificates),
      photography: newContent.photography !== undefined ? newContent.photography : (current.photography || DEFAULT_PHOTOGRAPHY),
      socialMedia: newContent.socialMedia !== undefined ? newContent.socialMedia : (current.socialMedia || DEFAULT_PORTFOLIO_CONTENT.socialMedia),
      navItems: newContent.navItems !== undefined ? newContent.navItems : (current.navItems || DEFAULT_PORTFOLIO_CONTENT.navItems),
      updatedAt: new Date().toISOString(),
    };

    // Keep navItems resume link in sync with profile resume link
    if (updated.profile.resumeLink) {
      updated.navItems = updated.navItems.map((item) =>
        item.name.toLowerCase() === "resume" ? { ...item, link: updated.profile.resumeLink } : item
      );
    }

    inMemoryContentCache = updated;
    const jsonStr = JSON.stringify(updated, null, 2);

    // 1. Always write to serverless TMP_DATA_FILE_PATH (always writable in AWS Lambda / Vercel Serverless)
    try {
      const tmpTemp = `${TMP_DATA_FILE_PATH}.tmp.${Date.now()}`;
      fs.writeFileSync(tmpTemp, jsonStr, "utf-8");
      fs.renameSync(tmpTemp, TMP_DATA_FILE_PATH);
    } catch (err) {
      console.warn("Could not write to TMP_DATA_FILE_PATH:", err);
    }

    // 2. Only write to local repository DATA_FILE_PATH if NOT running in serverless (avoids EROFS completely)
    if (!isServerless) {
      try {
        const dir = path.dirname(DATA_FILE_PATH);
        if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
        const tempPath = `${DATA_FILE_PATH}.tmp.${Date.now()}`;
        fs.writeFileSync(tempPath, jsonStr, "utf-8");
        fs.renameSync(tempPath, DATA_FILE_PATH);
      } catch (err: unknown) {
        console.warn("Could not write to local DATA_FILE_PATH:", err);
      }
    }

    // Revalidate public portfolio cache
    try {
      revalidatePath("/");
      revalidatePath("/admin");
      revalidatePath("/certificates");
      revalidatePath("/photography");
    } catch {
      // ignore outside request context
    }

    return { success: true, content: updated };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to save portfolio content";
    console.error("Failed to save portfolio content:", err);
    return { success: false, error: message };
  }
}
