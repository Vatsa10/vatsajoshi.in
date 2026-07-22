import type { Metadata } from "next";
import { INK, CREAM, CARD, TAUPE, LIGHT, MUTED, FAINT, LINE, MONO } from "@/lib/tokens";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected AI/ML work — AutoSteer, ChemRAG, fn-gemma, claude-multimodel, autoslm, Hindi2Guj-Qwen3.5, navis, RustCrew and more.",
  alternates: { canonical: "/projects" },
};

type Card = { num: string; title: string; desc: string; stack: string; dark?: boolean; small?: boolean };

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

const MORE: [string, string][] = [
  ["Financial-Analyzer", "RAG · MULTI-AGENT · PYTHON"],
  ["Deep-Research", "MULTI-AGENT · ASYNC DAG · AGENTSCOPE"],
  ["memori", "INTENT-AWARE CONTEXT · PYTHON"],
  ["Booky", "MULTI-AGENT · BOOKING · RENDER"],
  ["NyayCheck", "LEGAL AI · NEXT.JS · HINDI / EN"],
  ["Taskify", "RUST · OFFLINE STT · TRANSLATION"],
  ["email-ai-agent", "VOICE · LANGGRAPH · GMAIL"],
  ["AarogyaKosh", "HEALTH AI · REACT NATIVE"],
  ["LegalOCR", "PADDLEOCR · 22+ LANGS · ELASTIC"],
  ["Hiring-Assistant", "AGENTIC · GEMINI · CHATBOT"],
  ["TradeXpert", "NEXT.JS · AGENTIC · TRADING"],
  ["Deepfake Video Detection", "IEEE-PUBLISHED · EFFICIENTNET-B7 + BI-LSTM"],
  ["Qwen3-VL-2B Encoder Isolation", "VISION ENCODER · ZERO-SHOT SEGMENTATION"],
  ["FloWork", "LANGGRAPH · GROQ · NODE BUILDER"],
  ["PersonAI", "WORKSPACE APIS · FASTMCP · OAUTH 2.1"],
  ["Rustformer", "RUST · TRANSFORMER FROM SCRATCH"],
  ["Support-Agent", "AGENTIC SUPPORT · PYTHON"],
  ["RevInsight", "REVIEW INTELLIGENCE · SENTIMENT · API"],
  ["Neo4j-MiniHack", "AGENT MEMORY · KNOWLEDGE GRAPH"],
  ["AI-Order-System", "ORDER MANAGEMENT · LLM"],
  ["flash-banana", "NEXT.JS · FIREBASE · GENKIT"],
  ["mcp_servers", "MCP · TOOLING · PYTHON"],
];

function card(c: Card) {
  return (
    <div data-projcard key={c.num} style={{ flex: "none", width: 440, height: "38vh", minHeight: 260, background: c.dark ? INK : CARD, color: c.dark ? CREAM : INK, padding: 34, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
      <div>
        <div style={{ fontFamily: MONO, fontSize: 12, color: c.dark ? TAUPE : FAINT }}>{c.num}</div>
        <h3 style={{ fontSize: c.small ? 34 : 40, fontWeight: 700, letterSpacing: "-0.03em", marginTop: 14, lineHeight: c.small ? 1.04 : 1 }}>{c.title}</h3>
      </div>
      <div>
        <p style={{ fontSize: 15, color: c.dark ? LIGHT : MUTED, lineHeight: 1.5 }}>{c.desc}</p>
        <div style={{ fontFamily: MONO, fontSize: 11, color: c.dark ? "#8c8676" : FAINT, marginTop: 14, letterSpacing: "0.05em" }}>{c.stack}</div>
      </div>
    </div>
  );
}

export default function Projects() {
  const half = Math.ceil(GALLERY.length / 2);
  return (
    <div style={{ paddingTop: 66 }}>
      <section style={{ padding: "96px 40px 40px", maxWidth: 1280, margin: "0 auto" }}>
        <div data-reveal style={{ fontFamily: MONO, fontSize: 12, letterSpacing: "0.14em", color: FAINT, marginBottom: 30 }}>SELECTED WORK — 10 FEATURED</div>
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

      <section style={{ padding: "110px 40px 120px", maxWidth: 1280, margin: "0 auto" }}>
        <div data-reveal style={{ fontFamily: MONO, fontSize: 12, letterSpacing: "0.14em", color: FAINT, borderTop: `1.5px solid ${INK}`, paddingTop: 18, marginBottom: 8 }}>MORE WORK</div>
        {MORE.map(([name, stack]) => (
          <div data-rowstack key={name} data-reveal style={{ borderBottom:`1px solid ${LINE}`, padding: "26px 4px", display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 20 }}>
            <span style={{ fontSize: "clamp(20px,2.2vw,30px)", fontWeight: 600 }}>{name}</span>
            <span style={{ fontFamily: MONO, fontSize: 12, color: FAINT, textAlign: "right" }}>{stack}</span>
          </div>
        ))}
      </section>
    </div>
  );
}
