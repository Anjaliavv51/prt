export interface Project {
  id: number;
  title: string;
  summary: string;
  tags: string[];
  github: string;
  live?: string;
  image: string;
  featured: boolean;
  // Legacy compatibility fields
  des?: string;
  img?: string;
  link?: string;
  iconLists?: string[];
}

export const projects: Project[] = [
  {
    id: 1,
    title: "CDHAT-Net: Motor Imagery EEG Classification",
    summary:
      "Deep learning research on motor imagery EEG classification using attention-based graph modeling for brain–computer interfaces.",
    tags: ["Deep Learning", "PyTorch", "BCI", "EEG", "Attention", "Research"],
    github: "https://github.com/Anjaliavv51",
    image: "/b5.svg",
    featured: true,
    des: "Deep learning research on motor imagery EEG classification using attention-based graph modeling for brain–computer interfaces.",
    img: "/b5.svg",
    link: "https://github.com/Anjaliavv51",
    iconLists: ["/re.svg", "/ts.svg", "/dock.svg"],
  },
  {
    id: 2,
    title: "Visualizing Transformer",
    summary:
      "Interactive educational web application visualizing multi-head self-attention and encoder-decoder Transformer architectures.",
    tags: ["HTML", "CSS", "JavaScript", "Transformers", "NLP"],
    github: "https://github.com/Anjaliavv51/visualizing-transformer",
    live: "https://visualizing-transformer.vercel.app/",
    image: "/p4.svg",
    featured: true,
    des: "Interactive educational web application visualizing multi-head self-attention and encoder-decoder Transformer architectures.",
    img: "/p4.svg",
    link: "https://github.com/Anjaliavv51/visualizing-transformer",
    iconLists: ["/next.svg", "/tail.svg", "/ts.svg", "/three.svg"],
  },
  {
    id: 3,
    title: "Heart Disease Prediction System",
    summary:
      "An ML-driven cardiovascular risk assessment tool utilizing ensemble algorithms to predict heart disease likelihood accurately.",
    tags: ["Machine Learning", "Python", "Scikit-Learn", "Ensemble Models", "Streamlit"],
    github: "https://github.com/Anjaliavv51/Heart_disease",
    image: "/p3.svg",
    featured: true,
    des: "An ML-driven cardiovascular risk assessment tool utilizing ensemble algorithms to predict heart disease likelihood accurately.",
    img: "/p3.svg",
    link: "https://github.com/Anjaliavv51/Heart_disease",
    iconLists: ["/c.svg", "/cloud.svg", "/host.svg"],
  },
  {
    id: 4,
    title: "Retro",
    summary:
      "An open-source vintage-themed web application and collaborative platform.",
    tags: ["React", "TypeScript", "Tailwind CSS", "Three.js", "Open Source"],
    github: "https://github.com/Anjaliavv51/Retro",
    image: "/p1.svg",
    featured: true,
    des: "An open-source vintage-themed web application and collaborative platform.",
    img: "/p1.svg",
    link: "https://github.com/Anjaliavv51/Retro",
    iconLists: ["/re.svg", "/tail.svg", "/ts.svg", "/three.svg", "/fm.svg"],
  },
  {
    id: 5,
    title: "Touch-No-Fire-Game",
    summary:
      "Keyboard-controlled browser game: collect food to score points, dodge moving fire hazards that multiply at even scores, and replay after game over.",
    tags: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/Anjaliavv51/Touch-No-Fire-Game",
    live: "https://touch-no-fire-game.vercel.app/",
    image: "/touch-no-fire-preview.webp",
    featured: false,
    des: "Keyboard-controlled browser game: collect food to score points, dodge moving fire hazards that multiply at even scores, and replay after game over.",
    img: "/touch-no-fire-preview.webp",
    link: "https://github.com/Anjaliavv51/Touch-No-Fire-Game",
    iconLists: [],
  },
  {
    id: 6,
    title: "Animated Apple iPhone 3D Website",
    summary:
      "Recreation of the Apple iPhone 15 Pro website, combining GSAP animations and Three.js 3D effects for immersive product presentation.",
    tags: ["Next.js", "Three.js", "GSAP", "Tailwind CSS"],
    github: "https://github.com/Anjaliavv51/3d-portfolio",
    image: "/p4.svg",
    featured: false,
    des: "Recreated the Apple iPhone 15 Pro website, combining GSAP animations and Three.js 3D effects.",
    img: "/p4.svg",
    link: "https://github.com/Anjaliavv51/3d-portfolio",
    iconLists: ["/next.svg", "/tail.svg", "/ts.svg", "/three.svg", "/gsap.svg"],
  },
  {
    id: 7,
    title: "apex-data-processor",
    summary:
      "High-performance concurrent data processing service built with Java and Spring Boot with custom thread-safe LRU caching and timeline indexing.",
    tags: ["Java", "Spring Boot", "Concurrency", "Docker", "Data Processing"],
    github: "https://github.com/Anjaliavv51/apex-data-processor",
    image: "/p3.svg",
    featured: false,
    des: "High-performance concurrent data processing service built with Java and Spring Boot with custom thread-safe LRU caching and timeline indexing.",
    img: "/p3.svg",
    link: "https://github.com/Anjaliavv51/apex-data-processor",
    iconLists: ["/dock.svg", "/cloud.svg", "/host.svg", "/c.svg"],
  },
];
