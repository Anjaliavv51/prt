export interface Project {
  id: number;
  title: string;
  summary: string;
  tags: string[];
  github: string;
  live?: string;
  sourceLabel?: string;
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
    "id": 1,
    "title": "CDHAT-Net: Motor Imagery EEG Classification",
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
];
