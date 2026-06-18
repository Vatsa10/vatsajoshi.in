import { INK, CREAM, CARD, TAUPE, LIGHT, MUTED, FAINT, LINE, MONO } from "@/lib/tokens";

type Card = { num: string; title: string; desc: string; stack: string; dark?: boolean; small?: boolean };

const GALLERY: Card[] = [
  { num: "01 / FLAGSHIP", title: "BharatLaw.ai", desc: "Production legal AI — multi-agent drafting & NER at 80-lakh-judgment scale.", stack: "LANGGRAPH · GEMINI · RAG · FASTAPI", dark: true },
  { num: "02 / AGENTS", title: "FloWork", desc: "N8N-inspired agentic workflow platform — visual node builder with AI conditional routing.", stack: "LANGGRAPH · GROQ · NEXT.JS · FLASK" },
  { num: "03 / AUTOMATION", title: "PersonAI", desc: "Agent automating Gmail, Calendar & Tasks through Workspace APIs with OAuth 2.1.", stack: "GROQ · LANGCHAIN · FASTMCP" },
  { num: "04 / MULTI-AGENT", title: "Booky", desc: "Conversational appointment booking with availability checks & automated confirmations.", stack: "MULTI-AGENT · LLM · EMAIL" },
  { num: "05 / VISION", title: "LegalOCR", desc: "Legal document parser — 22+ language OCR, semantic chunking & Elasticsearch indexing.", stack: "PADDLEOCR · FASTAPI · ELASTIC" },
  { num: "06 / MEMORY", title: "Synapse", desc: "Multi-channel AI memory unifying web, WhatsApp, email & phone conversations.", stack: "NEXT.JS · QDRANT · REDIS" },
  { num: "07 / FINE-TUNING", title: "Hindi2Guj-Qwen3.5", desc: "Fine-tuned Qwen3.5 for Hindi→Gujarati translation using ZeRO distributed training.", stack: "QWEN · DEEPSPEED · ACCELERATE", small: true },
  { num: "08 / SYSTEMS", title: "Rustformer", desc: "A transformer architecture implemented from scratch in Rust for inference research.", stack: "RUST · TRANSFORMERS", dark: true },
];

const MORE: [string, string][] = [
  ["Hiring-Assistant", "CREWAI · GEMINI · STREAMLIT"],
  ["Deepfake Video Detection", "2ND @ TINKERTHON · SSIP GRANT"],
  ["Gemma3 Fine-tune", "UNSLOTH · LORA · HUGGINGFACE"],
  ["AarogyaKosh", "REACT NATIVE · FASTAPI · DOCKER"],
  ["TradeXpert", "NEXT.JS · AGENTIC AI · INNGEST"],
  ["Multi-Agent Finance Advisor", "RAG · MULTI-AGENT · LLM"],
  ["Email Voice AI Agent", "LANGGRAPH · DEEPGRAM · GMAIL"],
  ["Flash-Banana", "NEXT.JS · FIREBASE · GENKIT"],
];

export default function Projects() {
  return (
    <div style={{ paddingTop: 66 }}>
      <section style={{ padding: "96px 40px 40px", maxWidth: 1280, margin: "0 auto" }}>
        <div data-reveal style={{ fontFamily: MONO, fontSize: 12, letterSpacing: "0.14em", color: FAINT, marginBottom: 30 }}>SELECTED WORK — 8 FEATURED</div>
        <h1 style={{ fontSize: "clamp(40px,9vw,140px)", fontWeight: 700, letterSpacing: "-0.04em", lineHeight: 0.88 }}>Projects.</h1>
        <p style={{ fontFamily: MONO, fontSize: 13, color: FAINT, marginTop: 20 }}>SCROLL — THE GALLERY MOVES SIDEWAYS →</p>
      </section>

      <div id="projWrap" style={{ position: "relative", height: "320vh" }}>
        <div id="projSticky" style={{ position: "sticky", top: 0, height: "100vh", display: "flex", alignItems: "center", overflow: "hidden", borderTop: `1.5px solid ${INK}` }}>
          <div id="projTrack" style={{ display: "flex", gap: 28, padding: "0 40px", willChange: "transform" }}>
            {GALLERY.map((c) => (
              <div data-projcard key={c.num} style={{ flex: "none", width: 520, height: "62vh", background: c.dark ? INK : CARD, color: c.dark ? CREAM : INK, padding: 40, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                <div>
                  <div style={{ fontFamily: MONO, fontSize: 12, color: c.dark ? TAUPE : FAINT }}>{c.num}</div>
                  <h3 style={{ fontSize: c.small ? 40 : 44, fontWeight: 700, letterSpacing: "-0.03em", marginTop: 18, lineHeight: c.small ? 1.02 : 1 }}>{c.title}</h3>
                </div>
                <div>
                  <p style={{ fontSize: 16, color: c.dark ? LIGHT : MUTED, lineHeight: 1.5 }}>{c.desc}</p>
                  <div style={{ fontFamily: MONO, fontSize: 11.5, color: c.dark ? "#8c8676" : FAINT, marginTop: 18, letterSpacing: "0.05em" }}>{c.stack}</div>
                </div>
              </div>
            ))}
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
