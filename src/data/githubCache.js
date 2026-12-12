// Verified snapshot fetched directly from https://github.com/Abhishek4-ui
// Used as immediate initial state and reliable fallback when GitHub API rate limits apply.

export const GITHUB_PROFILE_FALLBACK = {
  login: "Abhishek4-ui",
  name: "Abhishek Kumar",
  avatar_url: "https://avatars.githubusercontent.com/u/211054329?v=4",
  html_url: "https://github.com/Abhishek4-ui",
  bio: "B.Tech CSE | Full Stack Developer | AI/ML Enthusiast | Building & Learning",
  public_repos: 12,
  followers: 0,
  following: 0,
  created_at: "2025-05-09T20:04:59Z",
  updated_at: "2026-12-11T11:59:22Z"
};

// Verified repository catalog enriched from each repository's README, structure, and live URL checks.
export const CURATED_REPOS = [
  {
    repoName: "KISHANMITRA",
    title: "KishanMitra",
    tagline: "AI-Powered Smart Agriculture Platform",
    featured: true,
    category: "Agriculture Technology",
    categories: ["Agriculture Technology", "Artificial Intelligence", "Full Stack Development", "Machine Learning"],
    status: "Live",
    description:
      "An integrated AI-powered smart agriculture platform combining crop health monitoring, soil and weather intelligence, satellite vegetation indices (NDVI, NDWI, EVI, SAVI), and ML-driven crop recommendation & yield analytics.",
    features: [
      "Crop disease, pest, and weed analysis powered by Python AI/ML and OpenCV services",
      "Satellite-based vegetation analysis supporting NDVI, NDWI, EVI, and SAVI indices",
      "Crop recommendation, yield prediction, soil analysis, and irrigation planning workflows",
      "Integrated farmer dashboard with agricultural assistance, market intelligence, and AI/ML Research Lab",
      "Full-stack architecture connecting React/Vite UI with Node.js, FastAPI, Streamlit, and MongoDB"
    ],
    tech: ["React.js", "Vite", "JavaScript", "Node.js", "Express.js", "Python", "FastAPI", "Streamlit", "Scikit-learn", "OpenCV", "MongoDB", "Docker"],
    language: "Python",
    languages: { Python: 1086857, JavaScript: 580803, Makefile: 1511, HTML: 1345, Dockerfile: 661, CSS: 583 },
    github: "https://github.com/Abhishek4-ui/KISHANMITRA",
    live: "https://kishanmitra-rosy.vercel.app",
    stars: 0,
    forks: 0,
    updatedAt: "2026-12-07T07:26:31Z",
    createdAt: "2026-12-07T06:13:34Z",
    accent: "#10b981",
    visualTheme: "agri"
  },
  {
    repoName: "HEALTHMATEAI",
    title: "HealthMate AI",
    tagline: "AI-Powered Patient Healthcare Platform",
    featured: true,
    category: "Healthcare Technology",
    categories: ["Healthcare Technology", "Artificial Intelligence", "Full Stack Development", "Machine Learning"],
    status: "Live",
    description:
      "A privacy-focused patient healthcare platform integrating symptom-based informational triage, medical report OCR, chest X-ray & MRI quality screening prototypes, ECG Lead-II signal processing, and telemedicine workflows.",
    features: [
      "Symptom-based informational triage and automated medical report OCR workflows",
      "Chest X-ray anatomical screening and MRI image-quality assessment prototypes",
      "ECG Lead-II signal processing for rhythm measurements and drug interaction safety alerts",
      "Patient dashboard, doctor discovery, appointment scheduling, telemedicine, and emergency SOS",
      "Secure REST APIs, authentication, and MongoDB patient data management with 26/26 backend & 15/15 AI microservice tests passing"
    ],
    tech: ["React.js", "Node.js", "Express.js", "Python", "FastAPI", "MongoDB", "OpenCV", "NumPy", "Pandas", "OCR", "REST APIs"],
    language: "JavaScript",
    languages: { JavaScript: 480000, Python: 290000, CSS: 12000, HTML: 4000 },
    github: "https://github.com/Abhishek4-ui/HEALTHMATEAI",
    live: "https://healthmate-ai-nine-mocha.vercel.app",
    stars: 0,
    forks: 0,
    updatedAt: "2026-11-12T08:13:35Z",
    createdAt: "2026-11-11T13:35:28Z",
    accent: "#06b6d4",
    visualTheme: "health"
  },
  {
    repoName: "PRIDICTIVE_AI",
    title: "PredictAI Pro",
    tagline: "Enterprise Predictive Analytics & MLOps Platform",
    featured: true,
    category: "Data Science",
    categories: ["Data Science", "Machine Learning", "Artificial Intelligence", "Full Stack Development"],
    status: "Live",
    description:
      "A production-grade predictive analytics and MLOps platform featuring 17+ trained ML algorithms, zero data-leakage pipelines, explainable AI attributions, and live covariate drift monitoring.",
    features: [
      "17+ real ML algorithms including XGBoost, Random Forest, Gradient Boosting, SVM, MLP, Ridge, Lasso, and KMeans",
      "Zero mock predictions: every inference runs on serialized, loaded ML model weights",
      "Zero data leakage: scalers, encoders, and outlier bounds fitted strictly on training splits",
      "Explainable AI (SHAP-inspired local attributions) with 95% confidence intervals",
      "Live MLOps drift detection using Kolmogorov-Smirnov (KS) tests and Population Stability Index (PSI)"
    ],
    tech: ["React.js", "Vite", "Tailwind CSS", "Python", "Scikit-learn", "XGBoost", "FastAPI", "Recharts", "Docker"],
    language: "JavaScript",
    languages: { JavaScript: 173652, Python: 122676, Shell: 2344, CSS: 1024, HTML: 843, Dockerfile: 426 },
    github: "https://github.com/Abhishek4-ui/PRIDICTIVE_AI",
    live: "https://predictai-pro.vercel.app",
    stars: 0,
    forks: 0,
    updatedAt: "2026-12-12T07:02:30Z",
    createdAt: "2026-11-09T05:43:35Z",
    accent: "#8b5cf6",
    visualTheme: "mlops"
  },
  {
    repoName: "IntellMeet",
    title: "IntellMeet AI",
    tagline: "AI-Powered Enterprise Meeting & Collaboration Platform",
    featured: true,
    category: "Full Stack Development",
    categories: ["Full Stack Development", "Artificial Intelligence", "Web Development"],
    status: "Live",
    description:
      "An AI-powered meeting and collaboration platform engineered in JavaScript (React 19 + Node.js Express ES Modules) with MongoDB Atlas, Redis caching support, and multi-provider AI integrations.",
    features: [
      "Full JavaScript monorepo architecture with React 19 JSX frontend and Node.js Express ES Modules backend",
      "Multi-provider AI integration supporting OpenAI, OpenRouter, and a built-in fallback engine",
      "MongoDB Atlas persistence with optional Redis ephemeral caching for low-latency collaboration",
      "Production cloud deployment with responsive enterprise workspace UI"
    ],
    tech: ["React.js", "JavaScript", "Node.js", "Express.js", "MongoDB", "Redis", "OpenAI API", "REST APIs"],
    language: "JavaScript",
    languages: { JavaScript: 158000, CSS: 6500, HTML: 1500 },
    github: "https://github.com/Abhishek4-ui/IntellMeet",
    live: "https://intell-meet-gamma-jet.vercel.app",
    stars: 0,
    forks: 0,
    updatedAt: "2026-10-24T09:24:25Z",
    createdAt: "2026-10-24T06:23:32Z",
    accent: "#3b82f6",
    visualTheme: "meeting"
  },
  {
    repoName: "AspirantAI",
    title: "AspirantAI",
    tagline: "AI-Powered Exam Preparation, Coding & Career Platform",
    featured: true,
    category: "Education Technology",
    categories: ["Education Technology", "Full Stack Development", "Artificial Intelligence"],
    status: "Completed",
    description:
      "A comprehensive MERN stack platform for competitive exam aspirants (UPSC, BPSC, GATE, SSC, Banking) and CS students, uniting CBT exam simulations, coding practice, AI mock interviews, and ATS resume building.",
    features: [
      "CBT examination simulator and structured preparation modules for UPSC, BPSC, GATE CSE/DA, and SSC",
      "OAuth 2.0 authentication supporting Google OAuth, GitHub OAuth, and direct email registration",
      "Sandboxed algorithmic coding environment and structured computer science learning paths",
      "AI mock interviews, verified tech internship/job discovery, and ATS-optimized resume & cover letter builder"
    ],
    tech: ["React.js", "JavaScript", "Node.js", "Express.js", "MongoDB", "OAuth 2.0", "Tailwind CSS", "REST APIs"],
    language: "JavaScript",
    languages: { JavaScript: 410000, CSS: 14000, HTML: 3200 },
    github: "https://github.com/Abhishek4-ui/AspirantAI",
    live: "",
    stars: 0,
    forks: 0,
    updatedAt: "2026-11-09T07:08:35Z",
    createdAt: "2026-11-01T09:08:51Z",
    accent: "#6366f1",
    visualTheme: "edtech"
  },
  {
    repoName: "AI_CHATBOT",
    title: "NeuroChat AI",
    tagline: "Real NLP & Machine Learning Chatbot Platform",
    featured: true,
    category: "Artificial Intelligence",
    categories: ["Artificial Intelligence", "Machine Learning", "Full Stack Development"],
    status: "Completed",
    description:
      "An enterprise-grade conversational AI platform combining a linguistic NLP engine (spaCy), real machine learning intent classification (Scikit-learn), Groq Cloud LLM augmentation, and a React + Flask stack.",
    features: [
      "Linguistic NLP pipeline built with spaCy 3.8 and Scikit-learn intent classification models",
      "Hybrid intelligence combining local ML models with Groq Cloud (Qwen) conversational generation",
      "Full-stack React 18 + Tailwind CSS frontend paired with Python Flask 3.1 backend and MongoDB Atlas",
      "Verified test suite with 11/11 Pytest automated tests passing and dedicated model evaluation scripts"
    ],
    tech: ["Python", "Flask", "React.js", "Tailwind CSS", "Scikit-learn", "spaCy", "MongoDB", "Groq API"],
    language: "JavaScript",
    languages: { JavaScript: 155814, Python: 114587, Shell: 2423, CSS: 1188, HTML: 926 },
    github: "https://github.com/Abhishek4-ui/AI_CHATBOT",
    live: "",
    stars: 0,
    forks: 0,
    updatedAt: "2026-12-12T07:03:04Z",
    createdAt: "2026-11-08T11:51:38Z",
    accent: "#a855f7",
    visualTheme: "nlp"
  },
  {
    repoName: "Movie_recommendationsystem",
    title: "CineAI",
    tagline: "100% JavaScript AI/ML Movie Recommendation System",
    featured: false,
    category: "Machine Learning",
    categories: ["Machine Learning", "Data Science", "Full Stack Development"],
    status: "Completed",
    description:
      "A full-stack AI/ML movie recommendation engine built natively in JavaScript with TensorFlow.js neural embeddings, TF-IDF content filtering, collaborative filtering, and real-time Socket.IO updates.",
    features: [
      "100% JavaScript ML engine executing natively in Node.js without Python microservice bridges",
      "Content-based filtering with TF-IDF vectorization and L2-normalized cosine similarity",
      "Collaborative filtering with Pearson correlation and TensorFlow.js neural matrix factorization",
      "Mathematical model evaluation suite measuring Precision@K, Recall@K, NDCG@K, RMSE, and MAE",
      "Containerized with Docker Compose alongside React, Vite, Tailwind CSS, Express, and MongoDB"
    ],
    tech: ["JavaScript", "TensorFlow.js", "React.js", "Vite", "Tailwind CSS", "Node.js", "Express.js", "Socket.IO", "MongoDB", "Docker"],
    language: "JavaScript",
    languages: { JavaScript: 373524, CSS: 917, HTML: 786, Dockerfile: 639 },
    github: "https://github.com/Abhishek4-ui/Movie_recommendationsystem",
    live: "",
    stars: 0,
    forks: 0,
    updatedAt: "2026-12-12T07:03:29Z",
    createdAt: "2026-11-08T08:41:24Z",
    accent: "#0ea5e9",
    visualTheme: "recsys"
  },
  {
    repoName: "amazon-clone",
    title: "Amazon Clone",
    tagline: "Responsive E-Commerce Web Application",
    featured: false,
    category: "Web Development",
    categories: ["Web Development"],
    status: "Live",
    description:
      "A responsive Amazon-inspired e-commerce storefront built with semantic HTML5, CSS3, and vanilla JavaScript featuring product search, cart workflows, and clean product browsing.",
    features: [
      "Amazon-inspired responsive homepage layout and category navigation",
      "Interactive product search, product listing grids, and detail presentation",
      "Client-side Add to Cart functionality with clean vanilla JavaScript"
    ],
    tech: ["HTML5", "CSS3", "JavaScript"],
    language: "HTML",
    languages: { HTML: 14000, CSS: 11000, JavaScript: 5000 },
    github: "https://github.com/Abhishek4-ui/amazon-clone",
    live: "https://amazon-clone-gamma-snowy.vercel.app",
    image: "/assets/amazon-clone.jpg",
    stars: 0,
    forks: 0,
    updatedAt: "2026-08-09T17:56:49Z",
    createdAt: "2025-05-09T20:44:00Z",
    accent: "#f59e0b",
    visualTheme: "web"
  },
  {
    repoName: "myntra-clone",
    title: "Myntra Clone",
    tagline: "Fashion E-Commerce Frontend Interface",
    featured: false,
    category: "Web Development",
    categories: ["Web Development"],
    status: "Completed",
    description:
      "A fashion e-commerce frontend interface inspired by Myntra, built with HTML, CSS, and JavaScript to practice responsive grid layouts, navigation bars, and merchandising UI.",
    features: [
      "Responsive multi-column fashion catalog and promotional banner layouts",
      "Structured header navigation and category presentation",
      "Clean CSS styling for desktop and mobile viewports"
    ],
    tech: ["HTML5", "CSS3", "JavaScript"],
    language: "HTML",
    languages: { HTML: 18000, CSS: 15000, JavaScript: 4000 },
    github: "https://github.com/Abhishek4-ui/myntra-clone",
    live: "",
    stars: 0,
    forks: 0,
    updatedAt: "2025-08-15T06:22:54Z",
    createdAt: "2025-08-15T06:20:29Z",
    accent: "#ec4899",
    visualTheme: "web"
  },
  {
    repoName: "QR-Generator",
    title: "QR Code Generator",
    tagline: "Instant Browser-Based QR Utility",
    featured: false,
    category: "Web Development",
    categories: ["Web Development"],
    status: "Completed",
    description:
      "A lightweight web utility for generating scannable QR codes from URLs or custom text directly in the browser with a clean, responsive UI.",
    features: [
      "Instant QR code generation from text or web links",
      "Minimalist, responsive interface built with HTML, CSS, and JavaScript",
      "Zero-dependency fast client-side execution"
    ],
    tech: ["HTML5", "CSS3", "JavaScript"],
    language: "CSS",
    languages: { CSS: 2200, HTML: 1500, JavaScript: 1200 },
    github: "https://github.com/Abhishek4-ui/QR-Generator",
    live: "",
    stars: 0,
    forks: 0,
    updatedAt: "2025-08-09T10:22:52Z",
    createdAt: "2025-08-09T10:21:53Z",
    accent: "#14b8a6",
    visualTheme: "utility"
  },
  {
    repoName: "Calculator",
    title: "Web Calculator",
    tagline: "Interactive Arithmetic Web Utility",
    featured: false,
    category: "Web Development",
    categories: ["Web Development"],
    status: "Completed",
    description:
      "A clean, responsive browser calculator built with HTML, CSS, and JavaScript for fundamental arithmetic operations and interactive keypad feedback.",
    features: [
      "Standard arithmetic operations with instant display updates",
      "Responsive button grid layout with tactile hover states",
      "Built using pure HTML5, CSS3, and vanilla JavaScript"
    ],
    tech: ["HTML5", "CSS3", "JavaScript"],
    language: "HTML",
    languages: { HTML: 1200, CSS: 900, JavaScript: 800 },
    github: "https://github.com/Abhishek4-ui/Calculator",
    live: "",
    stars: 0,
    forks: 0,
    updatedAt: "2025-05-11T06:17:06Z",
    createdAt: "2025-05-11T06:15:58Z",
    accent: "#64748b",
    visualTheme: "utility"
  },
  {
    repoName: "abhishek-portfolio",
    title: "Developer Portfolio",
    tagline: "GitHub-Integrated React & Framer Motion Portfolio",
    featured: false,
    category: "Web Development",
    categories: ["Web Development", "Full Stack Development"],
    status: "Live",
    description:
      "This personal developer portfolio engineered with React, Vite, and Framer Motion featuring live GitHub API synchronization, resilient cached fallback, interactive project filtering, and verified resume download.",
    features: [
      "Live GitHub API synchronization with automatic localStorage caching and fallback",
      "Interactive project search, category/tech/status filters, sorting, and detail modal",
      "Responsive dark-navy and light themes with prefers-reduced-motion accessibility",
      "Automated production deployment on Vercel"
    ],
    tech: ["React.js", "Vite", "JavaScript", "Framer Motion", "CSS3", "GitHub API", "Vercel"],
    language: "JavaScript",
    languages: { JavaScript: 58000, CSS: 26000, HTML: 2400 },
    github: "https://github.com/Abhishek4-ui/abhishek-portfolio",
    live: "https://abhishek-portfolio-phi-snowy.vercel.app",
    stars: 0,
    forks: 0,
    updatedAt: "2026-12-12T07:05:00Z",
    createdAt: "2026-08-12T13:48:28Z",
    accent: "#3b82f6",
    visualTheme: "portfolio"
  }
];
