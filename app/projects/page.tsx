import type { Metadata } from "next";
import { INK, CREAM, CARD, TAUPE, LIGHT, MUTED, FAINT, LINE, MONO, BLUE } from "@/lib/tokens";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "The full build log — AutoSteer, ChemRAG, fn-gemma, claude-multimodel, autoslm, Hindi2Guj-Qwen3.5, navis, RustCrew, plus 80+ more agents, RAG systems, fine-tunes and tools on GitHub.",
  alternates: { canonical: "/projects" },
};

const GH = "https://github.com/Vatsa10/";

type Card = { num: string; title: string; repo?: string; desc: string; stack: string; dark?: boolean; small?: boolean };

const GALLERY: Card[] = [
  { num: "01 / AGENTS", title: "AutoSteer", desc: "Multi-agent orchestration routing every request to the right specialist — 42 agents across 12 departments, config-driven in YAML.", stack: "PYTHON · MULTI-AGENT · YAML", dark: true },
  { num: "02 / RAG", title: "ChemRAG", desc: "Function-calling compliance agent — hybrid deterministic + RAG retrieval, grounding & injection guardrails, LLM-as-judge eval.", stack: "RAG · LITELLM · LANGFUSE" },
  { num: "03 / ROUTING", title: "fn-gemma", desc: "Hybrid router pairing on-device FunctionGemma-270M with Gemini 2.5 Flash-Lite — 99% function-calling under 550ms.", stack: "GEMMA · GEMINI · ON-DEVICE" },
  { num: "04 / TOOLING", title: "claude-multimodel", desc: "Swap model providers — DeepSeek, Gemini, OpenAI, Groq, Anthropic — inside Claude Code. Install once, works everywhere.", stack: "TYPESCRIPT · NPM · CLI", small: true },
  { num: "05 / RESEARCH", title: "autoslm", desc: "Pioneer Agent implementation — continual improvement of small language models in production, straight from the arXiv paper.", stack: "PYTHON · SLM · AGENTS" },
  { num: "06 / FINE-TUNING", title: "Hindi2Guj-Qwen3.5", desc: "Fine-tuned Qwen3.5 for Hindi→Gujarati on IN22-Conv using Accelerate + DeepSpeed ZeRO.", stack: "QWEN · DEEPSPEED · ACCELERATE", small: true },
  { num: "07 / EXTENSION", title: "navis", desc: "Chrome minimap sidebar for AI chats (ChatGPT, Gemini, Claude) — a GPS for long conversations.", stack: "JAVASCRIPT · CHROME" },
  { num: "08 / SYSTEMS", title: "RustCrew", desc: "Rust-native multi-agent orchestration framework, CrewAI-style — built from scratch.", stack: "RUST · MULTI-AGENT", dark: true },
  { num: "09 / VISION", title: "video-ai", desc: "AI that understands video — parses, captions and reasons over visual content frame by frame.", stack: "PYTHON · VISION · LLM" },
  { num: "10 / VOICE", title: "rem0", desc: "Renewal-reminder AI voice agent — automated calls that remember deadlines so you don't.", stack: "PYTHON · VOICE · AGENT", dark: true },
];

// [display name, stack line, repo slug]
const MORE: [string, string, string][] = [
  ["Financial-Analyzer", "RAG · MULTI-AGENT · PYTHON", "Financial-Analyzer"],
  ["Deep-Research", "MULTI-AGENT · ASYNC DAG · AGENTSCOPE", "Deep-Research"],
  ["memori", "INTENT-AWARE CONTEXT · PYTHON", "memori"],
  ["Booky", "MULTI-AGENT · BOOKING · RENDER", "Booky"],
  ["NyayCheck", "LEGAL AI · NEXT.JS · HINDI / EN", "NyayCheck"],
  ["Taskify", "RUST · OFFLINE STT · TRANSLATION", "Taskify"],
  ["email-ai-agent", "VOICE · LANGGRAPH · GMAIL", "email-ai-agent"],
  ["AarogyaKosh", "HEALTH AI · REACT NATIVE", "AarogyaKosh"],
  ["LegalOCR", "PADDLEOCR · 22+ LANGS · ELASTIC", "LegalOCR"],
  ["Hiring-Assistant", "AGENTIC · GEMINI · CHATBOT", "Hiring-Assistant"],
  ["TradeXpert", "NEXT.JS · AGENTIC · TRADING", "TradeXpert"],
  ["Deepfake Video Detection", "IEEE-PUBLISHED · EFFICIENTNET-B7 + BI-LSTM", "Deep-Fake-Video-Detection-System"],
  ["Synapse", "MULTI-CHANNEL AI MEMORY · WHATSAPP · EMAIL", "Synapse"],
  ["FloWork", "LANGGRAPH · GROQ · NODE BUILDER", "FloWork"],
  ["PersonAI", "WORKSPACE APIS · FASTMCP · OAUTH 2.1", "PersonAI"],
  ["Rustformer", "RUST · TRANSFORMER FROM SCRATCH", "Rustformer"],
  ["Support-Agent", "AGENTIC SUPPORT · PYTHON", "Support-Agent"],
  ["RevInsight", "REVIEW INTELLIGENCE · SENTIMENT · API", "RevInsight"],
  ["Neo4j-MiniHack", "AGENT MEMORY · KNOWLEDGE GRAPH", "Neo4j-MiniHack"],
  ["AI-Order-System", "ORDER MANAGEMENT · LLM", "AI-Order-System"],
  ["flash-banana", "NEXT.JS · FIREBASE · GENKIT", "flash-banana"],
  ["mcp_servers", "MCP · TOOLING · PYTHON", "mcp_servers"],
];

// The full build log — everything else on github.com/Vatsa10. [repo, tag]
const ARCHIVE: [string, string][] = [
  ["MultiModal-RAG", "MULTIMODAL RAG · FINANCE DOCS"],
  ["tandem", "GO · CLAUDE IN GOOGLE MEET"],
  ["mini-code", "TS · CODING AGENT CLI"],
  ["stock-agent", "TS · MULTI-AGENT STOCKS"],
  ["Financial-Analyst-Agent", "REAL-TIME STOCK INSIGHTS"],
  ["CAG", "CACHE-AUGMENTED GENERATION · PHI-4"],
  ["URL-RAG-DeepseekR1", "CHAT WITH A WEBPAGE · DEEPSEEK"],
  ["WebRAG", "WEB RAG · PYTHON"],
  ["Gemma3-Finetune", "GEMMA 3 · 100K DATASET"],
  ["ExcuseGenerator", "DISTILGPT2 · LORA FINE-TUNE"],
  ["Neural-Networks-From-Scratch", "NN FROM SCRATCH · PYTHON"],
  ["Conversational-Agent", "TTS · STT · EMOTION DETECTION"],
  ["Medical-AI-Agent", "GROQ · RAPID API"],
  ["AI-Appointment-Agent", "RULE-BASED BOOKING AGENT"],
  ["Ai-Agent", "CREWAI"],
  ["ecomm-agent", "MULTI-AGENT SHOPPING ASSISTANT"],
  ["HR-Agent", "HR AUTOMATION · PYTHON"],
  ["Browser-Agent", "BROWSER AUTOMATION · PYTHON"],
  ["Email-AI", "AI EMAIL GENERATOR"],
  ["Agentic-AI-Coursework", "HUGGINGFACE SPACE"],
  ["My-GPT", "LLAMA 3.3 WEB APP"],
  ["OpenWhoop", "OFFLINE WHOOP COMPANION · BLE"],
  ["spotify-terminal", "GO · SPOTIFY FROM TERMINAL"],
  ["ShopCall", "WEBRTC · VOIP SHOP VOICE APP"],
  ["NudgeAI", "KOTLIN · ANDROID"],
  ["see-my-plan1", "ARCHITECTURE VIZ · GEMINI"],
  ["flash-banana-mcp", "MCP · TYPESCRIPT"],
  ["onnx-classifier", "ONNX · IN-BROWSER INFERENCE"],
  ["AI-powered-video-analysis-platform", "VIDEO ANALYSIS · NOTEBOOK"],
  ["Object-Detection-Using-Yolo", "YOLO · PYTHON"],
  ["Face-Mesh-Tracking", "OPENCV · MEDIAPIPE"],
  ["Image-Background-Remover", "PYTHON · VISION"],
  ["Image-Upscaler", "PYTHON · VISION"],
  ["WaveVol-Mixer", "GESTURE VOLUME CONTROL · CV"],
  ["Stock-Prediction-Using-LSTM", "LSTM · YAHOO FINANCE"],
  ["Stonks", "ML STOCK ANALYSIS PROTOTYPE"],
  ["Stock-Analysis-Ai-Agent", "STOCK AGENT · PYTHON"],
  ["Fake-News-Detection", "BIG DATA COURSEWORK"],
  ["FCBP", "FINANCE BOT · PYTHON"],
  ["Youtube-Video-Summarizer", "YT SUMMARIZER · PYTHON"],
  ["Youtube-Ads-Skipper-Extension", "CHROME EXTENSION"],
  ["IG-Feed", "INSTAGRAM FEED EMBED · JS"],
  ["swiggy-automation", "AUTOMATION · JS"],
  ["Zomatooo", "FOOD ORDER FROM TERMINAL"],
  ["Gujarati-Compiler", "C · LEXER → TAC COMPILER"],
  ["Lord-Krishna-Answers", "HTML · FUN BUILD"],
  ["Drone-Survey-Management-System", "TS · DRONE OPS DASHBOARD"],
  ["AccordanceAI", "MANUFACTURER ↔ SUPPLIER PLATFORM"],
  ["Event-Management-and-Ticketing-Android-App", "JAVA · ANDROID"],
  ["Online-Food-Ordering-System", "PHP · FULL-STACK"],
  ["Smart-Parking-System", "CCTV PARKING SPOTS"],
  ["IOT-Project-Files", "C++ · IOT"],
  ["Resume-Builder", "JS · RESUME GENERATOR"],
  ["Portfolio-Website2", "TERMINAL-STYLE PORTFOLIO"],
  ["Netflix-Front-End-Clone", "HTML · CSS"],
  ["Spotify-Front-End-Clone", "HTML · CSS"],
  ["Leetcode-Solutions", "30 DAYS OF JS"],
  ["Machine-Learning", "ML NOTEBOOKS"],
  ["pytorch", "PYTORCH FROM THE DOCS"],
  ["Shoopping-Cart-Project", "PYTHON · OOP"],
  ["University-Webpage", "HTML · EARLY WORK"],
];

function card(c: Card) {
  return (
    <a href={GH + (c.repo ?? c.title)} target="_blank" rel="noopener noreferrer" data-projcard key={c.num} style={{ flex: "none", width: 440, height: "38vh", minHeight: 260, background: c.dark ? INK : CARD, color: c.dark ? CREAM : INK, padding: 34, display: "flex", flexDirection: "column", justifyContent: "space-between", textDecoration: "none" }}>
      <div>
        <div style={{ display: "flex", justifyContent: "space-between", fontFamily: MONO, fontSize: 12, color: c.dark ? TAUPE : FAINT }}>
          <span>{c.num}</span>
          <span>↗</span>
        </div>
        <h3 style={{ fontSize: c.small ? 34 : 40, fontWeight: 700, letterSpacing: "-0.03em", marginTop: 14, lineHeight: c.small ? 1.04 : 1 }}>{c.title}</h3>
      </div>
      <div>
        <p style={{ fontSize: 15, color: c.dark ? LIGHT : MUTED, lineHeight: 1.5 }}>{c.desc}</p>
        <div style={{ fontFamily: MONO, fontSize: 11, color: c.dark ? "#7b818b" : FAINT, marginTop: 14, letterSpacing: "0.05em" }}>{c.stack}</div>
      </div>
    </a>
  );
}

export default function Projects() {
  const half = Math.ceil(GALLERY.length / 2);
  return (
    <div style={{ paddingTop: 66 }}>
      <section style={{ padding: "96px 40px 40px", maxWidth: 1280, margin: "0 auto" }}>
        <div data-reveal style={{ fontFamily: MONO, fontSize: 12, letterSpacing: "0.14em", color: FAINT, marginBottom: 30 }}>THE BUILD LOG — {GALLERY.length + MORE.length + ARCHIVE.length}+ REPOS</div>
        <h1 style={{ fontSize: "clamp(40px,9vw,140px)", fontWeight: 700, letterSpacing: "-0.04em", lineHeight: 0.88 }}>Projects.</h1>
        <p style={{ fontFamily: MONO, fontSize: 13, color: FAINT, marginTop: 20 }}>SCROLL — THE GALLERY MOVES SIDEWAYS →</p>
      </section>

      <div id="projWrap" style={{ position: "relative", height: "320vh" }}>
        <div id="projSticky" style={{ position: "sticky", top: 0, height: "100vh", display: "flex", flexDirection: "column", justifyContent: "center", gap: 22, overflow: "hidden", borderTop: `1.5px solid ${INK}` }}>
          <div id="projTrack" style={{ display: "flex", gap: 22, padding: "0 40px", willChange: "transform" }}>
            {GALLERY.slice(0, half).map(card)}
          </div>
          <div id="projTrack2" style={{ display: "flex", gap: 22, padding: "0 40px", willChange: "transform" }}>
            {GALLERY.slice(half).map(card)}
          </div>
        </div>
      </div>

      <section style={{ padding: "110px 40px 40px", maxWidth: 1280, margin: "0 auto" }}>
        <div data-reveal style={{ fontFamily: MONO, fontSize: 12, letterSpacing: "0.14em", color: FAINT, borderTop: `1.5px solid ${INK}`, paddingTop: 18, marginBottom: 8 }}>MORE WORK</div>
        {MORE.map(([name, stack, repo]) => (
          <a data-rowstack key={name} data-reveal href={GH + repo} target="_blank" rel="noopener noreferrer" className="vj-more-row" style={{ borderBottom: `1px solid ${LINE}`, padding: "26px 4px", display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 20, color: INK, textDecoration: "none" }}>
            <span style={{ fontSize: "clamp(20px,2.2vw,30px)", fontWeight: 600 }}>{name}</span>
            <span style={{ fontFamily: MONO, fontSize: 12, color: FAINT, textAlign: "right" }}>{stack} ↗</span>
          </a>
        ))}
      </section>

      {/* THE ARCHIVE — every remaining public repo, scraped from github.com/Vatsa10 */}
      <section style={{ padding: "70px 40px 120px", maxWidth: 1280, margin: "0 auto" }}>
        <div data-reveal style={{ fontFamily: MONO, fontSize: 12, letterSpacing: "0.14em", color: FAINT, borderTop: `1.5px solid ${INK}`, paddingTop: 18, marginBottom: 8 }}>
          THE ARCHIVE — EVERYTHING ELSE ({ARCHIVE.length})
        </div>
        <p data-reveal style={{ fontSize: 15, color: MUTED, maxWidth: 640, margin: "14px 0 34px", lineHeight: 1.6 }}>
          Experiments, coursework, hackathon builds and early work — the full public trail on GitHub.
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(min(300px,100%),1fr))", gap: "1px", background: LINE, border: `1px solid ${LINE}` }}>
          {ARCHIVE.map(([repo, tag]) => (
            <a key={repo} href={GH + repo} target="_blank" rel="noopener noreferrer" className="vj-arch" style={{ background: CREAM, padding: "18px 18px 16px", color: INK, textDecoration: "none", display: "flex", flexDirection: "column", gap: 8, minHeight: 92 }}>
              <span style={{ fontSize: 16, fontWeight: 600, letterSpacing: "-0.01em", wordBreak: "break-word" }}>{repo}</span>
              <span style={{ fontFamily: MONO, fontSize: 10.5, letterSpacing: "0.06em", color: FAINT, marginTop: "auto" }}>{tag}</span>
            </a>
          ))}
        </div>
        <a data-reveal href="https://github.com/Vatsa10?tab=repositories" target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: 10, marginTop: 40, fontFamily: MONO, fontSize: 13, letterSpacing: "0.08em", color: BLUE, textDecoration: "none" }}>
          ALL REPOSITORIES ON GITHUB ↗
        </a>
      </section>
    </div>
  );
}
