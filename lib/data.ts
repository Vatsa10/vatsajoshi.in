export interface Project {
  cat: string;
  title: string;
  icon: string; // Phosphor icon name
  desc: string;
  chips: string[];
  href: string;
}

export interface Experience {
  role: string;
  company: string;
  location: string;
  date: string;
  desc: string;
  highlights: string[];
}

export interface Publication {
  title: string;
  venue: string;
  doi: string;
  year: string;
}

export interface Award {
  title: string;
  event: string;
  date: string;
  detail: string;
}

export const PROJECTS: Project[] = [
  {
    cat: "Context",
    title: "Memori",
    icon: "Brain",
    desc: "Intent-aware context management system that decides what an agent should remember, retrieve, and forget, keeping long-running LLM sessions coherent and cheap.",
    chips: ["Context Eng.", "Memory", "LLM"],
    href: "https://github.com/Vatsa10/memori",
  },
  {
    cat: "Agents",
    title: "AutoSteer",
    icon: "Graph",
    desc: "Multi-agent orchestration that routes every request through the right specialist across 42 agents — dynamic dispatch instead of one monolithic prompt.",
    chips: ["Orchestration", "Routing", "Multi-Agent"],
    href: "https://github.com/Vatsa10/AutoSteer",
  },
  {
    cat: "Research",
    title: "Deep Research",
    icon: "MagnifyingGlass",
    desc: "Deep-research-as-a-service: multi-agent investigation with async DAG execution, parallel source gathering, and synthesised long-form answers.",
    chips: ["Async DAG", "Multi-Agent", "RAG"],
    href: "https://github.com/Vatsa10/Deep-Research",
  },
  {
    cat: "SLM Training",
    title: "AutoSLM",
    icon: "Sliders",
    desc: "Implementation of the Pioneer Agent paradigm — continual self-improvement of small language models in production, learning from their own deployment traffic.",
    chips: ["SLM", "Continual", "RL Loop"],
    href: "https://github.com/Vatsa10/autoslm",
  },
  {
    cat: "Infra",
    title: "TurboVecQuant",
    icon: "Cube",
    desc: "A vector index built on TurboQuant, written in Rust with Python bindings — quantised ANN search engineered for throughput and tight memory.",
    chips: ["Rust", "ANN", "Quantization"],
    href: "https://github.com/Vatsa10/turbovecquant",
  },
  {
    cat: "From Scratch",
    title: "Rustformer",
    icon: "Gear",
    desc: "A full transformer architecture implemented from scratch in Rust for inference research — attention, KV cache, and tokenizer, no framework crutches.",
    chips: ["Rust", "Transformer", "Inference"],
    href: "https://github.com/Vatsa10/Rustformer",
  },
  {
    cat: "Automation",
    title: "PersonAI",
    icon: "Lightning",
    desc: "Personal agent automating Gmail, Calendar, and Tasks through Google Workspace APIs with OAuth 2.1 — built on Groq, LangChain, and FastMCP.",
    chips: ["LangChain", "FastMCP", "OAuth 2.1"],
    href: "https://github.com/Vatsa10/PersonAI",
  },
  {
    cat: "Workflows",
    title: "FloWork",
    icon: "TreeStructure",
    desc: "N8N-inspired agentic workflow platform with a visual node builder and AI conditional routing, on a LangGraph + Groq backend.",
    chips: ["LangGraph", "Groq", "Visual Builder"],
    href: "https://github.com/Vatsa10/FloWork",
  },
  {
    cat: "Document AI",
    title: "LegalOCR",
    icon: "FileText",
    desc: "Legal document parser with 22+ language OCR, semantic chunking, and Elasticsearch indexing for fast multilingual retrieval over scanned filings.",
    chips: ["PaddleOCR", "FastAPI", "Elasticsearch"],
    href: "https://github.com/Vatsa10/LegalOCR",
  },
  {
    cat: "Memory",
    title: "Synapse",
    icon: "Stack",
    desc: "Multi-channel AI memory unifying web, WhatsApp, email, and phone conversations into a single recall layer on Qdrant + Redis.",
    chips: ["Qdrant", "Redis", "Next.js"],
    href: "https://github.com/Vatsa10/Synapse",
  },
  {
    cat: "Vision",
    title: "Deepfake Detection",
    icon: "Eye",
    desc: "EfficientNetB7 + Bi-LSTM deepfake video detector. 2nd place at Tinkerthon 3.0, a 1-year SSIP Gujarat grant, and an IEEE Xplore publication.",
    chips: ["EfficientNet", "Bi-LSTM", "IEEE"],
    href: "https://github.com/Vatsa10/Deep-Fake-Video-Detection-System",
  },
  {
    cat: "Dev Tooling",
    title: "claude-multimodel",
    icon: "Terminal",
    desc: "Switch model providers — DeepSeek, Gemini, OpenAI, Groq, Anthropic — from inside Claude Code. One config, any backend, no lock-in.",
    chips: ["TypeScript", "LLM Router", "CLI"],
    href: "https://github.com/Vatsa10/claude-multimodel",
  },
  {
    cat: "Framework",
    title: "RustCrew",
    icon: "ShareNetwork",
    desc: "Rust-native multi-agent orchestration framework, modelled on CrewAI — typed agents, roles, and task graphs with Rust-grade performance.",
    chips: ["Rust", "Multi-Agent", "Framework"],
    href: "https://github.com/Vatsa10/RustCrew",
  },
  {
    cat: "Fine-Tune",
    title: "Hindi2Guj-Qwen3.5",
    icon: "Translate",
    desc: "Fine-tuned Qwen3.5-0.8B for Hindi-to-Gujarati translation on ai4bharat IN22-Conv, using ZeRO distributed training with DeepSpeed and Accelerate.",
    chips: ["Qwen3.5", "DeepSpeed", "ZeRO"],
    href: "https://github.com/Vatsa10/Hindi2Guj-Qwen3.5",
  },
  {
    cat: "RAG",
    title: "MultiModal-RAG",
    icon: "ChatCenteredText",
    desc: "Cross-modal retrieval pipeline over text, image, and document inputs — built for complex financial and policy corpora with unified embeddings.",
    chips: ["Multimodal", "RAG", "Embeddings"],
    href: "https://github.com/Vatsa10/MultiModal-RAG",
  },
  {
    cat: "Finance",
    title: "TradeXpert",
    icon: "ChartLineUp",
    desc: "Agentic financial intelligence platform with live market data and background analysis pipelines, orchestrated with Inngest on Next.js.",
    chips: ["Agentic AI", "Inngest", "Next.js"],
    href: "https://github.com/Vatsa10/TradeXpert",
  },
  {
    cat: "On-Device",
    title: "Taskify",
    icon: "Microphone",
    desc: "High-performance, offline-first desktop app for real-time multilingual meeting transcription — Rust core, fully local, no cloud round-trips.",
    chips: ["Rust", "ASR", "Offline"],
    href: "https://github.com/Vatsa10/Taskify",
  },
  {
    cat: "Edge AI",
    title: "fn-gemma",
    icon: "Cpu",
    desc: "Hybrid AI router orchestrating Google's on-device FunctionGemma-270M alongside cloud Gemini — function-calling stays local until a task needs the big model, cutting latency and cost.",
    chips: ["FunctionGemma", "On-Device", "Routing"],
    href: "https://github.com/Vatsa10/fn-gemma",
  },
  {
    cat: "Support Agent",
    title: "Resolve",
    icon: "Headset",
    desc: "Agentic AI support operator that actually resolves tickets — tool-using agents that read context, take action across systems, and close the loop instead of deflecting.",
    chips: ["Agentic AI", "Tool Use", "Support"],
    href: "https://github.com/Vatsa10/Support-Agent",
  },
  {
    cat: "Voice Agent",
    title: "Email Voice AI",
    icon: "Envelope",
    desc: "Voice-first inbox assistant that reads, summarises, stars, and composes email hands-free — LangGraph orchestration over Deepgram and the Gmail API.",
    chips: ["LangGraph", "Deepgram", "Gmail API"],
    href: "https://github.com/Vatsa10/email-ai-agent",
  },
];

export const EXPERIENCES: Experience[] = [
  {
    role: "Software Engineer Trainee (AI)",
    company: "Promact",
    location: "Vadodara",
    date: "Jan 2026 - May 2026",
    desc: "Core engineer on BharatLaw.ai, a production legal-AI platform serving Indian courts and law firms.",
    highlights: [
      "Reduced NER extraction cost 25x on an 80-lakh judgment corpus through staged retrieval and model distillation",
      "Achieved 98% document-level zero-failure across 40-lakh test rows",
      "Built multi-agent systems for petition drafting, judge profiling, and litigation strategy",
    ],
  },
  {
    role: "Full Stack Developer Intern",
    company: "Hiraeth Tech",
    location: "Vadodara",
    date: "Jun 2025 - Dec 2025",
    desc: "Built and deployed scalable full-stack products across the stack.",
    highlights: [
      "Developed production web applications with NestJS, Next.js, and PostgreSQL",
      "Integrated third-party APIs and built internal tooling for product workflows",
    ],
  },
  {
    role: "Deep Learning Engineer Intern",
    company: "Prodigal AI",
    location: "Remote",
    date: "Mar 2025 - May 2025",
    desc: "Built and deployed deep learning models for computer vision and NLP pipelines.",
    highlights: [
      "Trained CNN classifiers reaching 92% accuracy on production datasets",
      "Fine-tuned NLP transformer models for domain-specific text tasks",
      "Built YOLO and SSD pipelines for object detection in real-world deployments",
    ],
  },
  {
    role: "AI / ML Engineer Intern",
    company: "Sparks To Ideas",
    location: "Remote",
    date: "Feb 2025 - Apr 2025",
    desc: "Developed ML models and pipelines for customer analytics and data processing.",
    highlights: [
      "Built an XGBoost churn prediction model at 95% accuracy for customer retention",
      "Engineered a multilingual deduplication pipeline using FAISS HNSW indexing",
    ],
  },
];

export const PUBLICATIONS: Publication[] = [
  {
    title: "EfficientNetB7 & Bi-LSTM for Deepfake Detection",
    venue: "IEEE Xplore — CCIC 2026",
    doi: "10.1109/CCIC68129.2026.11486188",
    year: "2026",
  },
  {
    title: "Report & Analysis of Rabin-Karp Algorithm",
    venue: "ResearchGate",
    doi: "10.13140/RG.2.2.24592.01283",
    year: "2025",
  },
  {
    title: "Blockchain Technology",
    venue: "ResearchGate",
    doi: "10.13140/RG.2.2.32465.75365",
    year: "2025",
  },
];

export const AWARDS: Award[] = [
  {
    title: "2nd Place",
    event: "Tinkerthon 3.0",
    date: "Feb 2025",
    detail: "Deepfake Video Detection System — built and demoed live.",
  },
  {
    title: "1-Year Research Grant",
    event: "SSIP Gujarat",
    date: "2025",
    detail: "Awarded for deepfake detection research and continued development.",
  },
  {
    title: "Top 5 of 3300 Teams",
    event: "Odoo x NMIT Hackathon",
    date: "2024",
    detail: "Placed in the top 0.15% of participating teams globally.",
  },
];

export const SKILLS = {
  "Languages": ["Python", "JavaScript", "TypeScript", "Rust"],
  "AI / ML": ["PyTorch", "TensorFlow", "Keras", "Scikit-learn", "HuggingFace Transformers", "Unsloth"],
  "LLM & Agents": ["LangChain", "LangGraph", "CrewAI", "RAG", "CAG", "LoRA/QLoRA", "FAISS", "Groq", "MCP"],
  "Vision": ["OpenCV", "YOLO", "SSD", "PaddleOCR", "Diffusers"],
  "Backend / Cloud": ["FastAPI", "NestJS", "Node.js", "Docker", "AWS", "PostgreSQL", "MongoDB", "Elasticsearch", "Qdrant", "Redis"],
  "Frontend": ["Next.js", "Astro", "React", "Tailwind CSS"],
};

export const FEATURED_PROJECTS = [
  "Memori",
  "AutoSteer",
  "AutoSLM",
  "Rustformer",
  "Deepfake Detection",
  "PersonAI",
];

export const MARQUEE_TECH = [
  "LangGraph", "PyTorch", "RAG", "LLM Agents", "Fine-Tuning",
  "FastAPI", "Next.js", "Rust", "LangChain", "FAISS",
  "Docker", "Groq", "DeepSpeed", "HuggingFace", "Qdrant",
  "Multi-Agent", "LoRA", "MCP", "Redis", "PostgreSQL",
];
