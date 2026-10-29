import { FaWhatsapp } from "react-icons/fa";
import {
  RxGithubLogo,
  RxInstagramLogo,
  RxLinkedinLogo,
} from "react-icons/rx";

export const SKILL_DATA = [
  {
    skill_name: "Python",
    image: "python.svg",
    width: 80,
    height: 80,
  },
  {
    skill_name: "TensorFlow",
    image: "tensorflow.svg",
    width: 80,
    height: 80,
  },
  {
    skill_name: "PyTorch",
    image: "pytorch.svg",
    width: 80,
    height: 80,
  },
  {
    skill_name: "Scikit-learn",
    image: "scikitlearn.svg",
    width: 80,
    height: 80,
  },
  {
    skill_name: "Pandas",
    image: "pandas.svg",
    width: 80,
    height: 80,
  },
  {
    skill_name: "NumPy",
    image: "numpy.svg",
    width: 80,
    height: 80,
  },
  {
    skill_name: "Jupyter",
    image: "jupyter.svg",
    width: 80,
    height: 80,
  },
  {
    skill_name: "Hugging Face",
    image: "huggingface.svg",
    width: 80,
    height: 80,
  },
] as const;

export const SOCIALS = [
  {
    name: "Instagram",
    icon: RxInstagramLogo,
    link: "https://www.instagram.com/ayush_xo._/",
  },
  {
    name: "WhatsApp",
    icon: FaWhatsapp,
    link: "https://wa.me/919589981849?text=Hi%20Ayush%2C%20I%20visited%20your%20portfolio%20and%20want%20to%20connect.",
  },
  {
    name: "Linkedin",
    icon: RxLinkedinLogo,
    link: "https://www.linkedin.com/in/ayush-singh-0915ap",
  },
  {
    name: "GitHub",
    icon: RxGithubLogo,
    link: "https://github.com/Ayush-0915",
  },
] as const;

export const FRONTEND_SKILL = [
  {
    skill_name: "Matplotlib",
    image: "matplotlib.svg",
    width: 80,
    height: 80,
  },
  {
    skill_name: "Seaborn",
    image: "seaborn.svg",
    width: 80,
    height: 80,
  },
  {
    skill_name: "Streamlit",
    image: "streamlit.svg",
    width: 80,
    height: 80,
  },
  {
    skill_name: "FastAPI",
    image: "fastapi.svg",
    width: 80,
    height: 80,
  },
] as const;

export const BACKEND_SKILL = [
  {
    skill_name: "Docker",
    image: "docker.svg",
    width: 80,
    height: 80,
  },
  {
    skill_name: "MongoDB",
    image: "mongodb.svg",
    width: 80,
    height: 80,
  },
] as const;

export const FULLSTACK_SKILL = [
  {
    skill_name: "AWS",
    image: "aws.svg",
    width: 80,
    height: 80,
  },
  {
    skill_name: "Google Cloud",
    image: "gcp.svg",
    width: 80,
    height: 80,
  },
] as const;

export const OTHER_SKILL = [
  {
    skill_name: "Prompt Engineering",
    image: "prompt.svg",
    width: 80,
    height: 80,
  },
] as const;

export type ProjectItem = {
  readonly title: string;
  readonly category: string;
  readonly description: string;
  readonly image: string;
  readonly link: string;
  readonly githubUrl: string;
  readonly liveDemoUrl?: string | null;
  readonly websiteUrl?: string | null;
  readonly completedDate: string;
  readonly status: "Completed" | "AI Prototype" | "Live Experience";
  readonly technologies: readonly string[];
};

export const PROJECTS: readonly ProjectItem[] = [
  {
    title: "SatQuery AI",
    category: "Geospatial AI & Multimodal Satellite Intelligence",
    description:
      "An AI-powered remote-sensing intelligence platform enabling natural-language interaction with satellite imagery through vision-language modeling, RGB imagery, Sentinel-1 SAR, and Sentinel-2 multispectral data.",
    image: "/projects/project-1.png",
    link: "https://github.com/Afsar426/SATQUERY-2.0",
    githubUrl: "https://github.com/Afsar426/SATQUERY-2.0",
    liveDemoUrl: null,
    completedDate: "2026",
    status: "AI Prototype",
    technologies: [
      "Python",
      "PyTorch",
      "InternVL3",
      "Qwen2",
      "LoRA/PEFT",
      "BigEarthNet-v2",
      "FastAPI",
      "React",
      "TypeScript",
      "Docker",
    ],
  },
  {
    title: "FinGuard AI",
    category: "Financial Crime & Mule Account Intelligence",
    description:
      "An explainable financial crime detection platform that identifies suspicious transactions and potential mule accounts using machine learning, behavioral feature engineering, anomaly detection, and real-time investigation workflows.",
    image: "/projects/car-evaluation.png",
    link: "https://github.com/Ayush-0915/FinGuard-AI",
    githubUrl: "https://github.com/Ayush-0915/FinGuard-AI",
    liveDemoUrl: null,
    completedDate: "April 2026",
    status: "Completed",
    technologies: [
      "Python",
      "LightGBM",
      "Scikit-learn",
      "Isolation Forest",
      "SHAP",
      "FastAPI",
      "WebSockets",
      "PySide6",
      "Supabase",
      "Pandas",
      "NumPy",
      "Docker",
    ],
  },
  {
    title: "NEXUS Attend",
    category: "AI-Powered Smart Attendance",
    description:
      "An intelligent attendance management platform combining facial recognition and voice recognition to automate student identification and attendance tracking while keeping teachers in control through a verification workflow.",
    image: "/projects/nexus-attend.png",
    link: "https://github.com/Ayush-0915/Nexus-Attend",
    githubUrl: "https://github.com/Ayush-0915/Nexus-Attend",
    liveDemoUrl: "https://nexus-attend.streamlit.app/",
    websiteUrl: "https://nexus-attend-website.vercel.app/",
    completedDate: "September 2026",
    status: "Completed",
    technologies: [
      "Python",
      "Streamlit",
      "Dlib",
      "Scikit-learn",
      "Resemblyzer",
      "Librosa",
      "Supabase",
    ],
  },
  {
    title: "Tips Data Analysis & Modeling",
    category: "Statistical EDA & Analytics",
    description:
      "An end-to-end exploratory data analysis project investigating restaurant tipping behavior, evaluating correlations across total bill amounts, party size, dining periods, and service context to derive practical business insights.",
    image: "/projects/tips-data-analysis.jpg",
    link: "https://github.com/Ayush-0915/Tips-Data-Analysis",
    githubUrl: "https://github.com/Ayush-0915/Tips-Data-Analysis",
    liveDemoUrl: null,
    completedDate: "November 2025",
    status: "Completed",
    technologies: [
      "Python",
      "Pandas",
      "Matplotlib",
      "Seaborn",
      "Statistical EDA",
    ],
  },
  {
    title: "Shifra 2.0 AI Assistant",
    category: "Conversational AI & Speech",
    description:
      "An AI-powered desktop conversational voice assistant combining Speech-to-Text, Google Gemini API for intelligent contextual dialogue reasoning, and real-time speech synthesis for hands-free productivity.",
    image: "/projects/shifra.jpg",
    link: "https://github.com/Ayush-0915/Shifra-2.O",
    githubUrl: "https://github.com/Ayush-0915/Shifra-2.O",
    liveDemoUrl: null,
    completedDate: "July 2025",
    status: "AI Prototype",
    technologies: [
      "Python",
      "Google Gemini API",
      "SpeechRecognition",
      "pyttsx3",
      "NLP",
    ],
  },
  {
    title: "Netflix Data Analysis Dashboard",
    category: "Exploratory Data Analysis & BI",
    description:
      "An interactive exploratory data analysis project and Power BI dashboard uncovering content catalog dynamics across Netflix movies and TV shows, tracking genre trends, release trajectories, and regional market distribution.",
    image: "/projects/netflix-dashboard-v2.png",
    link: "https://github.com/Ayush-0915/Netflix-Data-Analysis",
    githubUrl: "https://github.com/Ayush-0915/Netflix-Data-Analysis",
    liveDemoUrl: null,
    completedDate: "June 2025",
    status: "Completed",
    technologies: [
      "Python",
      "Pandas",
      "Matplotlib",
      "Seaborn",
      "Power BI",
      "EDA",
    ],
  },
] as const;

export const FOOTER_DATA = [
  {
    title: "Community",
    data: [
      {
        name: "GitHub",
        icon: RxGithubLogo,
        link: "https://github.com/Ayush-0915",
      },
    ],
  },
  {
    title: "Social Media",
    data: [
      {
        name: "Instagram",
        icon: RxInstagramLogo,
        link: "https://www.instagram.com/ayush_xo._/",
      },
      {
        name: "Linkedin",
        icon: RxLinkedinLogo,
        link: "https://www.linkedin.com/in/ayush-singh-0915ap",
      },
      {
        name: "GitHub",
        icon: RxGithubLogo,
        link: "https://github.com/Ayush-0915",
      },
    ],
  },
  {
    title: "About",
    data: [
      {
        name: "Contact Me",
        icon: null,
        link: "mailto:ayushofficaluse@gmail.com",
      },
      {
        name: "WhatsApp",
        icon: FaWhatsapp,
        link: "https://wa.me/919589981849?text=Hi%20Ayush%2C%20I%20visited%20your%20portfolio%20and%20want%20to%20connect.",
      },
    ],
  },
] as const;

export const NAV_LINKS = [
  {
    title: "About me",
    link: "#about-me",
  },
  {
    title: "Skills",
    link: "#skills",
  },
  {
    title: "Projects",
    link: "#projects",
  },
  {
    title: "Experience",
    link: "#experience",
  },
  {
    title: "Certificates",
    link: "#certificates",
  },
] as const;

export const LINKS = {
  sourceCode: "https://github.com/sanidhyy/space-portfolio",
};
