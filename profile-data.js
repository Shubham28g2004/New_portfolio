/**
 * ============================================================================
 *  SHUBHAM GANDHI — PORTFOLIO DATA
 *  Populated from resume. Edit any fields here and refresh index.html.
 * ============================================================================
 */
window.PORTFOLIO_DATA = {
  profile: {
    name: "Shubham Gandhi",
    handle: "@Shubham28g2004",
    role: "AI / ML Engineer · B.Tech CSE (2027)",
    availability: "Open to AI/ML Internships & Research Roles",
    location: "Amritsar, India",
    email: "shubhamgandhi242@gmail.com",
    tagline:
      "Building, evaluating, and deploying ML classification pipelines & RAG-based LLM systems in Python — turning applied AI ideas into production.",
    aboutStory:
      "Computer Science undergraduate (B.Tech, graduating 2027) with hands-on experience building, evaluating, and deploying machine learning models in Python. I've built end-to-end classification pipelines (Air Quality Index, cardiac disease, and placement prediction) with rigorous model evaluation, and developed Contexta, a RAG-based system using embeddings, vector search, and LLM reasoning to grade student answers. Actively deepening expertise in deep learning and neural networks, with a strong interest in applied AI research.",
    highlights: [
      { label: "AI/ML Projects", value: "4+" },
      { label: "Best Accuracy", value: "95%" },
      { label: "Certifications", value: "5" },
      { label: "Graduation", value: "2027" }
    ],
    currentlyExploring: [
      "Deep Learning & Neural Networks",
      "Retrieval-Augmented Generation (RAG)",
      "LLM-Based Evaluation",
      "Applied AI Research & Deployment"
    ],
    socials: {
      github: "https://github.com/Shubham28g2004",
      linkedin: "https://www.linkedin.com/in/shubham-gandhi-a38320296",
      kaggle: "",
      huggingface: ""
    }
  },

  educationAndExperience: [
    {
      period: "Aug 2023 – Jun 2027 (expected)",
      title: "B.Tech in Computer Science Engineering",
      org: "Amritsar Group of Colleges (affiliated to I.K. Gujral Punjab Technical University)",
      badge: "Undergraduate",
      color: "#4D96FF",
      details:
        "Focusing on Machine Learning, Deep Learning, Neural Networks, Generative AI & NLP, and full-stack Python development."
    },
    {
      period: "2024",
      title: "Python & Django Web Development Training (45 Days)",
      org: "Udemy",
      badge: "Training",
      color: "#FF6B6B",
      details:
        "Developed full-stack web applications with Django and integrated backend logic; built real-world projects strengthening problem-solving skills."
    },
    {
      period: "2026",
      title: "TenzorX National AI Hackathon 2026",
      org: "Poonawalla Fincorp via Unstop",
      badge: "Hackathon",
      color: "#6BCB77",
      details:
        "Participated and tackled real-world AI/ML problem statements in a national hackathon setting."
    }
  ],

  projects: [
    {
      id: "contexta-rag",
      title: "Contexta: RAG-Based Answer Evaluation & Document Search",
      category: "Generative AI & RAG",
      color: "#FF6B6B",
      emoji: "🧠",
      metric: "2026 · RAG + LLM Grading",
      summary:
        "End-to-end Retrieval-Augmented Generation system where students upload study PDFs as the source of truth (unlike a generic chatbot) for semantic search and automated answer grading.",
      architecture:
        "PDF text extraction & cleaning, chunking, pre-trained embedding generation, ChromaDB cosine-similarity retrieval, hybrid similarity + LLM reasoning grading, FastAPI backend & Streamlit UI.",
      tags: ["Python", "FastAPI", "Streamlit", "ChromaDB", "Embeddings", "LLMs"],
      github: "https://github.com/Shubham28g2004",
      demo: ""
    },
    {
      id: "skill-gap-placement",
      title: "Skill Gap Analyzer & Placement Predictor",
      category: "ML Classification",
      color: "#4D96FF",
      emoji: "🎯",
      metric: "2026 · 95% Accuracy",
      summary:
        "Machine learning classification model predicting student placement outcomes from internships completed, certifications, and CGPA, paired with personalized skill gap analysis.",
      architecture:
        "Supervised ML classification pipeline in Scikit-learn with Pandas & NumPy feature preprocessing, linking academic & skill profiles to placement readiness.",
      tags: ["Python", "Scikit-learn", "Pandas", "NumPy"],
      github: "https://github.com/Shubham28g2004",
      demo: ""
    },
    {
      id: "cardiac-disease",
      title: "Cardiac Disease Prediction Model",
      category: "ML Classification",
      color: "#9B5DE5",
      emoji: "❤️",
      metric: "2026 · Precision / Recall / F1",
      summary:
        "Supervised classification model predicting cardiac disease risk on structured patient health data with clean preprocessing and rigorous evaluation.",
      architecture:
        "End-to-end Scikit-learn preprocessing pipeline and classification models evaluated systematically using Precision, Recall, and F1-score.",
      tags: ["Python", "Scikit-learn", "Pandas", "NumPy"],
      github: "https://github.com/Shubham28g2004",
      demo: ""
    },
    {
      id: "aqi-prediction",
      title: "AQI Prediction Model",
      category: "ML Classification",
      color: "#6BCB77",
      emoji: "🌫️",
      metric: "2026 · Multi-Class AQI",
      summary:
        "Deployed multi-class machine learning model predicting Air Quality Index categories (Good to Very Poor) from atmospheric gas concentrations.",
      architecture:
        "Processed CO, NO2, SO2, PM2.5, and O3 readings with feature engineering, preprocessing pipelines, and systematic model evaluation to iterate on quality.",
      tags: ["Python", "Scikit-learn", "Pandas", "NumPy"],
      github: "https://github.com/Shubham28g2004",
      demo: ""
    }
  ],

  skills: {
    "Machine Learning": [
      { name: "Supervised Learning", color: "#FF6B6B" },
      { name: "Classification & Regression", color: "#4D96FF" },
      { name: "Deep Learning & Neural Networks", color: "#9B5DE5" },
      { name: "Feature Engineering", color: "#FFD93D" },
      { name: "Data Preprocessing", color: "#6BCB77" },
      { name: "Model Evaluation (Precision, Recall, F1-Score)", color: "#F15BB5" }
    ],
    "Generative AI & NLP": [
      { name: "Retrieval-Augmented Generation (RAG)", color: "#FF6B6B" },
      { name: "LLM-based Evaluation", color: "#9B5DE5" },
      { name: "Embeddings", color: "#4D96FF" },
      { name: "Vector Search", color: "#00BBF9" },
      { name: "Semantic Search", color: "#6BCB77" }
    ],
    "Languages": [
      { name: "Python (Primary)", color: "#4D96FF" },
      { name: "SQL", color: "#6BCB77" },
      { name: "JavaScript", color: "#FFD93D" },
      { name: "Java", color: "#FF6B6B" },
      { name: "C++", color: "#9B5DE5" }
    ],
    "Libraries & Tools": [
      { name: "Scikit-learn", color: "#FF6B6B" },
      { name: "Pandas & NumPy", color: "#4D96FF" },
      { name: "ChromaDB", color: "#9B5DE5" },
      { name: "FastAPI", color: "#6BCB77" },
      { name: "Streamlit", color: "#F15BB5" },
      { name: "Django", color: "#FFD93D" },
      { name: "Git & GitHub", color: "#00BBF9" }
    ]
  },

  achievements: [
    {
      title: "Machine Learning",
      issuer: "NPTEL",
      year: "2026",
      color: "#4D96FF",
      icon: "🎓",
      note: "Completed NPTEL certification covering supervised & unsupervised machine learning foundations."
    },
    {
      title: "AI-Machine Learning Engineer Certificate Course",
      issuer: "Reliance Foundation Skilling Academy (Skill India)",
      year: "2026",
      color: "#FF6B6B",
      icon: "🤖",
      note: "Industry-aligned AI & Machine Learning Engineer training certification."
    },
    {
      title: "TenzorX National AI Hackathon 2026",
      issuer: "Poonawalla Fincorp via Unstop",
      year: "2026",
      color: "#FFD93D",
      icon: "🏆",
      note: "Participated in national AI hackathon solving applied AI/ML problem statements."
    },
    {
      title: "Google Developers Program Badge & Data Analytics",
      issuer: "Google · 2024 – 2026",
      year: "2024",
      color: "#6BCB77",
      icon: "🏅",
      note: "Earned Google Developers Program badge via hands-on cloud/dev modules & completed Google Data Analytics (2024)."
    },
    {
      title: "Data Science & Python Programming",
      issuer: "TuteDude (2026) · NPTEL (2025)",
      year: "2025–2026",
      color: "#9B5DE5",
      icon: "📘",
      note: "Certified in Data Science (TuteDude, 2026) and Python Programming (NPTEL, 2025)."
    }
  ]
};
