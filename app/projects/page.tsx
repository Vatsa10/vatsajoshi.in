import type { Metadata } from "next";
import { INK, CREAM, LIGHT, MUTED, FAINT, LINE, MONO, BLUE } from "@/lib/tokens";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "The full build log — AutoSteer, ChemRAG, fn-gemma, claude-multimodel, autoslm, Hindi2Guj-Qwen3.5, navis, RustCrew, plus 80+ more agents, RAG systems, fine-tunes and tools on GitHub.",
  alternates: { canonical: "/projects" },
};

const GH = "https://github.com/Vatsa10/";

// ---- Tier 1: the best, ranked — dense grid, visible with minimal scrolling ----
type Feat = { rank: string; title: string; repo?: string; desc: string; stack: string; dark?: boolean };
const FEATURED: Feat[] = [
  { rank: "01", title: "AutoSteer", desc: "Multi-agent orchestration that routes every request to the right AI specialist — 42 agents across 12 departments, fully config-driven in YAML, powered by any LLM.", stack: "PYTHON · MULTI-AGENT · YAML", dark: true },
  { rank: "02", title: "ChemRAG", desc: "Function-calling compliance agent — hybrid deterministic + RAG retrieval, evidence ledger, grounding & injection guardrails, LLM-as-judge eval, Langfuse-traced.", stack: "RAG · LITELLM · LANGFUSE", dark: true },
  { rank: "03", title: "fn-gemma", desc: "Hybrid AI router pairing on-device FunctionGemma-270M with Gemini 2.5 Flash-Lite — 99% function-calling accuracy under 550ms with 3-tier pre-routing.", stack: "GEMMA · GEMINI · ON-DEVICE", dark: true },
  { rank: "04", title: "claude-multimodel", desc: "Swap model providers — DeepSeek, Gemini, OpenAI, Groq, Anthropic — inside Claude Code. Published npm package; install once, works in every project.", stack: "TYPESCRIPT · NPM · CLI" },
  { rank: "05", title: "autoslm", desc: "Pioneer Agent implementation — continual improvement of small language models in production, built straight from the arXiv paper.", stack: "PYTHON · SLM · RESEARCH" },
  { rank: "06", title: "Hindi2Guj-Qwen3.5", desc: "Full fine-tune of Qwen3.5-0.8B for Hindi→Gujarati translation on IN22-Conv — Accelerate + DeepSpeed ZeRO distributed training.", stack: "QWEN · DEEPSPEED · FINE-TUNE" },
  { rank: "07", title: "RustCrew", desc: "Rust-native multi-agent orchestration framework, CrewAI-style — agents, tools and task graphs built from scratch.", stack: "RUST · MULTI-AGENT" },
  { rank: "08", title: "navis", desc: "Chrome minimap sidebar for AI chats (ChatGPT, Gemini, Claude) — a GPS for long conversations.", stack: "JAVASCRIPT · CHROME EXT" },
  { rank: "09", title: "video-ai", desc: "AI that understands video — parses, captions and reasons over visual content frame by frame.", stack: "PYTHON · VISION · LLM" },
  { rank: "10", title: "rem0", desc: "Renewal-reminder AI voice agent — automated calls that remember deadlines so you don't.", stack: "PYTHON · VOICE AGENT" },
];

// ---- Tier 2: strong builds with a line of context ----
const BUILDS: [string, string, string, string][] = [
  // [name, desc, stack, repo]
  ["Rustformer", "Transformer architecture implemented from scratch in Rust — attention, backprop, no autograd.", "RUST · FROM SCRATCH", "Rustformer"],
  ["Deepfake Video Detection", "EfficientNet-B7 + Bi-LSTM adversarial-media detector. IEEE-published, 2nd @ Tinkerthon 3.0, SSIP Gujarat grant.", "IEEE · CV", "Deep-Fake-Video-Detection-System"],
  ["FloWork", "n8n-inspired agentic workflow platform — visual node builder with AI conditional routing.", "LANGGRAPH · GROQ", "FloWork"],
  ["PersonAI", "Agent automating Gmail, Calendar & Tasks via Google Workspace APIs with FastMCP and OAuth 2.1.", "FASTMCP · OAUTH", "PersonAI"],
  ["LegalOCR", "Legal document parser for Indian law — 22+ language OCR, semantic chunking, Elasticsearch indexing.", "PADDLEOCR · ELASTIC", "LegalOCR"],
  ["Synapse", "Multi-channel AI memory unifying customer conversations across web, WhatsApp, email & phone.", "QDRANT · REDIS", "Synapse"],
  ["Deep-Research", "Deep-research-as-a-service — multi-agent research with async DAG execution, built with AgentScope.", "MULTI-AGENT · DAG", "Deep-Research"],
  ["memori", "Intent-aware context management system for AI agents.", "CONTEXT · PYTHON", "memori"],
  ["Financial-Analyzer", "Universal financial-document intelligence — multi-agent analysis + RAG over any filing.", "RAG · FINANCE", "Financial-Analyzer"],
  ["MultiModal-RAG", "High-performance multimodal RAG for complex financial and policy documents.", "MULTIMODAL · RAG", "MultiModal-RAG"],
  ["NyayCheck", "Free AI legal health check for Indians — rights, templates, lawyer finder, voice TTS, Hindi & English.", "LEGAL AI · NEXT.JS", "NyayCheck"],
  ["Taskify", "Offline-first desktop app for real-time multilingual meeting transcription with local AI models.", "RUST · LOCAL STT", "Taskify"],
  ["email-ai-agent", "Voice-first AI email assistant — read, summarize, star and compose hands-free.", "VOICE · GMAIL", "email-ai-agent"],
  ["Booky", "Multi-agent appointment booking with availability checks and automated confirmations.", "MULTI-AGENT", "Booky"],
  ["tandem", "Your Claude agent as a real Google Meet participant — listens, speaks, answers with your context.", "GO · MEET", "tandem"],
  ["mini-code", "Claude Code alternative in development — a coding-agent CLI in TypeScript.", "TS · AGENT CLI", "mini-code"],
  ["Support-Agent", "Resolve. — the agentic AI support operator that actually resolves tickets.", "AGENTIC SUPPORT", "Support-Agent"],
  ["RevInsight", "End-to-end review intelligence — scrapes e-commerce reviews, sentiment + keyword API.", "NLP · API", "RevInsight"],
  ["Neo4j-MiniHack", "Persistent memory (NAMS) + repo knowledge graph for AI coding agents on Neo4j Aura.", "KNOWLEDGE GRAPH", "Neo4j-MiniHack"],
  ["AarogyaKosh", "Personal AI health assistant on your phone.", "REACT NATIVE", "AarogyaKosh"],
  ["Hiring-Assistant", "Intelligent agentic hiring-assistant chatbot.", "CREWAI · GEMINI", "Hiring-Assistant"],
  ["stock-agent", "Multi-agent stock analysis in TypeScript.", "TS · AGENTS", "stock-agent"],
  ["CAG", "Cache-augmented generation implemented with Phi-4.", "CAG · PHI-4", "CAG"],
  ["OpenWhoop", "Offline WHOOP companion — pair over Bluetooth, keep all data on your device.", "JS · BLE", "OpenWhoop"],
  ["TradeXpert", "Agentic trading platform on Next.js with Inngest.", "NEXT.JS · AGENTS", "TradeXpert"],
  ["mcp_servers", "A collection of MCP servers. Name says it all.", "MCP · PYTHON", "mcp_servers"],
  ["flash-banana", "Next.js + Firebase + Genkit build.", "GENKIT", "flash-banana"],
  ["AI-Order-System", "LLM-powered order management system.", "LLM · OPS", "AI-Order-System"],
];

// ---- Tier 3: the archive — everything else public on GitHub ----
const ARCHIVE: [string, string][] = [
  ["Financial-Analyst-Agent", "REAL-TIME STOCK INSIGHTS"],
  ["URL-RAG-DeepseekR1", "CHAT WITH A WEBPAGE"],
  ["WebRAG", "WEB RAG · PYTHON"],
  ["Gemma3-Finetune", "GEMMA 3 · 100K DATASET"],
  ["ExcuseGenerator", "DISTILGPT2 · LORA"],
  ["Neural-Networks-From-Scratch", "NN FROM SCRATCH"],
  ["Conversational-Agent", "TTS · STT · EMOTION"],
  ["Medical-AI-Agent", "GROQ · RAPID API"],
  ["AI-Appointment-Agent", "RULE-BASED BOOKING"],
  ["Ai-Agent", "CREWAI"],
  ["ecomm-agent", "SHOPPING ASSISTANT"],
  ["HR-Agent", "HR AUTOMATION"],
  ["Browser-Agent", "BROWSER AUTOMATION"],
  ["Email-AI", "AI EMAIL GENERATOR"],
  ["Agentic-AI-Coursework", "HUGGINGFACE SPACE"],
  ["My-GPT", "LLAMA 3.3 WEB APP"],
  ["spotify-terminal", "GO · SPOTIFY CLI"],
  ["ShopCall", "WEBRTC · VOIP"],
  ["NudgeAI", "KOTLIN · ANDROID"],
  ["see-my-plan1", "ARCHITECTURE VIZ · GEMINI"],
  ["flash-banana-mcp", "MCP · TYPESCRIPT"],
  ["onnx-classifier", "ONNX · IN-BROWSER"],
  ["AI-powered-video-analysis-platform", "VIDEO ANALYSIS"],
  ["Object-Detection-Using-Yolo", "YOLO"],
  ["Face-Mesh-Tracking", "OPENCV · MEDIAPIPE"],
  ["Image-Background-Remover", "VISION"],
  ["Image-Upscaler", "VISION"],
  ["WaveVol-Mixer", "GESTURE CONTROL · CV"],
  ["Stock-Prediction-Using-LSTM", "LSTM"],
  ["Stonks", "ML STOCK PROTOTYPE"],
  ["Stock-Analysis-Ai-Agent", "STOCK AGENT"],
  ["Fake-News-Detection", "BIG DATA"],
  ["FCBP", "FINANCE BOT"],
  ["Youtube-Video-Summarizer", "YT SUMMARIZER"],
  ["Youtube-Ads-Skipper-Extension", "CHROME EXT"],
  ["IG-Feed", "INSTAGRAM EMBED"],
  ["swiggy-automation", "AUTOMATION"],
  ["Zomatooo", "FOOD ORDER CLI"],
  ["Gujarati-Compiler", "C · COMPILER"],
  ["Lord-Krishna-Answers", "FUN BUILD"],
  ["Drone-Survey-Management-System", "DRONE OPS"],
  ["AccordanceAI", "B2B PLATFORM"],
  ["Event-Management-and-Ticketing-Android-App", "JAVA · ANDROID"],
  ["Online-Food-Ordering-System", "PHP"],
  ["Smart-Parking-System", "CCTV PARKING"],
  ["IOT-Project-Files", "C++ · IOT"],
  ["Resume-Builder", "JS"],
  ["Portfolio-Website2", "TERMINAL PORTFOLIO"],
  ["Netflix-Front-End-Clone", "HTML · CSS"],
  ["Spotify-Front-End-Clone", "HTML · CSS"],
  ["Leetcode-Solutions", "30 DAYS OF JS"],
  ["Machine-Learning", "ML NOTEBOOKS"],
  ["pytorch", "PYTORCH NOTES"],
  ["Shoopping-Cart-Project", "PYTHON · OOP"],
  ["University-Webpage", "EARLY WORK"],
];

const TOTAL = FEATURED.length + BUILDS.length + ARCHIVE.length;

export default function Projects() {
  return (
    <div style={{ paddingTop: 66 }}>
      {/* compact header — the work starts on the first screen */}
      <section style={{ padding: "56px 40px 34px", maxWidth: 1280, margin: "0 auto", display: "flex", flexWrap: "wrap", alignItems: "baseline", justifyContent: "space-between", gap: 18 }}>
        <div>
          <div data-reveal style={{ fontFamily: MONO, fontSize: 12, letterSpacing: "0.14em", color: FAINT, marginBottom: 16 }}>THE BUILD LOG — {TOTAL} REPOS · BEST FIRST</div>
          <h1 style={{ fontSize: "clamp(36px,6vw,84px)", fontWeight: 700, letterSpacing: "-0.04em", lineHeight: 0.9 }}>Projects.</h1>
        </div>
        <a href="https://github.com/Vatsa10?tab=repositories" target="_blank" rel="noopener noreferrer" style={{ fontFamily: MONO, fontSize: 13, letterSpacing: "0.06em", color: BLUE, textDecoration: "none" }}>ALL ON GITHUB ↗</a>
      </section>

      {/* TIER 1 — featured, ranked */}
      <section style={{ padding: "0 40px 64px", maxWidth: 1280, margin: "0 auto" }}>
        <div className="vj-feat-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(min(340px,100%),1fr))", gap: 1, background: LINE, border: `1px solid ${LINE}` }}>
          {FEATURED.map((f) => (
            <a key={f.title} href={GH + (f.repo ?? f.title)} target="_blank" rel="noopener noreferrer" className="vj-arch vj-feat" style={{ background: f.dark ? INK : CREAM, color: f.dark ? "#ffffff" : INK, padding: "26px 24px 22px", display: "flex", flexDirection: "column", gap: 12, minHeight: 210, textDecoration: "none" }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontFamily: MONO, fontSize: 12, color: f.dark ? "#93b4f5" : BLUE }}>
                <span>{f.rank}</span>
                <span>↗</span>
              </div>
              <h3 style={{ fontSize: "clamp(22px,2vw,27px)", fontWeight: 700, letterSpacing: "-0.02em", lineHeight: 1.05 }}>{f.title}</h3>
              <p style={{ fontSize: 14, lineHeight: 1.55, color: f.dark ? LIGHT : MUTED, margin: 0 }}>{f.desc}</p>
              <div style={{ fontFamily: MONO, fontSize: 10.5, letterSpacing: "0.06em", color: f.dark ? "#7b818b" : FAINT, marginTop: "auto" }}>{f.stack}</div>
            </a>
          ))}
        </div>
      </section>

      {/* TIER 2 — strong builds, one line each */}
      <section style={{ padding: "0 40px 64px", maxWidth: 1280, margin: "0 auto" }}>
        <div data-reveal style={{ fontFamily: MONO, fontSize: 12, letterSpacing: "0.14em", color: FAINT, borderTop: `1.5px solid ${INK}`, paddingTop: 16, marginBottom: 22 }}>MORE BUILDS ({BUILDS.length})</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(min(320px,100%),1fr))", gap: 1, background: LINE, border: `1px solid ${LINE}` }}>
          {BUILDS.map(([name, desc, stack, repo]) => (
            <a key={name} href={GH + repo} target="_blank" rel="noopener noreferrer" className="vj-arch" style={{ background: CREAM, padding: "18px 20px 16px", color: INK, textDecoration: "none", display: "flex", flexDirection: "column", gap: 8, minHeight: 128 }}>
              <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
                <span style={{ fontSize: 17, fontWeight: 600, letterSpacing: "-0.01em" }}>{name}</span>
                <span style={{ color: BLUE, fontSize: 13 }}>↗</span>
              </div>
              <p style={{ fontSize: 13.5, lineHeight: 1.5, color: MUTED, margin: 0 }}>{desc}</p>
              <span style={{ fontFamily: MONO, fontSize: 10, letterSpacing: "0.06em", color: FAINT, marginTop: "auto" }}>{stack}</span>
            </a>
          ))}
        </div>
      </section>

      {/* TIER 3 — the archive */}
      <section style={{ padding: "0 40px 110px", maxWidth: 1280, margin: "0 auto" }}>
        <div data-reveal style={{ fontFamily: MONO, fontSize: 12, letterSpacing: "0.14em", color: FAINT, borderTop: `1.5px solid ${INK}`, paddingTop: 16, marginBottom: 8 }}>
          THE ARCHIVE — EVERYTHING ELSE ({ARCHIVE.length})
        </div>
        <p data-reveal style={{ fontSize: 14, color: MUTED, maxWidth: 640, margin: "8px 0 22px", lineHeight: 1.6 }}>
          Experiments, coursework, hackathon builds and early work — the full public trail.
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(min(240px,100%),1fr))", gap: 1, background: LINE, border: `1px solid ${LINE}` }}>
          {ARCHIVE.map(([repo, tag]) => (
            <a key={repo} href={GH + repo} target="_blank" rel="noopener noreferrer" className="vj-arch" style={{ background: CREAM, padding: "14px 16px 12px", color: INK, textDecoration: "none", display: "flex", flexDirection: "column", gap: 6, minHeight: 74 }}>
              <span style={{ fontSize: 14.5, fontWeight: 600, letterSpacing: "-0.01em", wordBreak: "break-word" }}>{repo}</span>
              <span style={{ fontFamily: MONO, fontSize: 9.5, letterSpacing: "0.06em", color: FAINT, marginTop: "auto" }}>{tag}</span>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
