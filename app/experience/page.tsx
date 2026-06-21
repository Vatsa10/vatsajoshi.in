import type { Metadata } from "next";
import { INK, MUTED, FAINT, MONO } from "@/lib/tokens";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Four roles, one trajectory — AI & full-stack engineering at Promact (BharatLaw.ai), Hiraeth Tech, Prodigal AI and SparksToIdeas.",
  alternates: { canonical: "/experience" },
};

type Exp = {
  org: string;
  dates: string;
  title: string;
  sub: string;
  bullets: React.ReactNode[];
  tags: string[];
};

const EXPERIENCES: Exp[] = [
  {
    org: "PROMACT · VADODARA",
    dates: "JAN — MAY 2026",
    title: "Software Engineer Trainee",
    sub: "— AI",
    bullets: [
      <>— Built <strong>BharatLaw.ai</strong>, an AI legal-tech product for Indian law firms.</>,
      <>— Cut legal NER extraction cost <strong>25%</strong> on an 80-lakh judgment corpus: 7-stage LLM pipeline → 2-call Gemini-2.5-Flash-Lite.</>,
      <><strong>98% document-level zero-failure</strong> across 40-lakh test rows via DB/CSV-grounded + windowed precedent extraction.</>,
      <>— Multi-agent systems for petition drafting, judge profiling, litigation strategy &amp; lawyer recommendations.</>,
    ],
    tags: ["LangGraph", "Gemini 2.5", "RAG", "FastAPI"],
  },
  {
    org: "HIRAETH TECH · VADODARA",
    dates: "JUN — DEC 2025",
    title: "Full-Stack Developer",
    sub: "— Intern",
    bullets: [
      <>— Shipped scalable products with NestJS, Next.js &amp; PostgreSQL.</>,
      <>— Built API integrations and version-controlled deployment pipelines.</>,
    ],
    tags: ["NestJS", "Next.js", "PostgreSQL"],
  },
  {
    org: "PRODIGAL AI · REMOTE",
    dates: "MAR — MAY 2025",
    title: "Deep Learning Engineer",
    sub: "— Intern",
    bullets: [
      <>— Trained CNN image classifiers at <strong>92% accuracy</strong>; fine-tuned transformers for NLP.</>,
      <>— Real-time object detection with YOLO &amp; SSD; contributed to LLM architecture for a finance firm.</>,
    ],
    tags: ["PyTorch", "YOLO", "SSD", "CNN"],
  },
  {
    org: "SPARKSTOIDEAS · REMOTE",
    dates: "FEB — APR 2025",
    title: "AI / ML Engineer",
    sub: "— Intern",
    bullets: [
      <>— Trained an XGBoost customer-churn model at <strong>95% accuracy</strong>.</>,
      <>— Built an AI content-intelligence pipeline: LLM parsing + FAISS HNSW multilingual dedup.</>,
    ],
    tags: ["XGBoost", "FAISS", "LLM"],
  },
];

export default function Experience() {
  return (
    <div style={{ paddingTop: 66 }}>
      <section style={{ padding: "96px 40px 50px", maxWidth: 1280, margin: "0 auto" }}>
        <div data-reveal style={{ fontFamily: MONO, fontSize: 12, letterSpacing: "0.14em", color: FAINT, marginBottom: 30 }}>EXPERIENCE — 2025 / 2026</div>
        <h1 style={{ fontSize: "clamp(40px,9vw,140px)", fontWeight: 700, letterSpacing: "-0.04em", lineHeight: 0.88 }}>
          Four roles,<br />one trajectory.
        </h1>
        <p style={{ fontFamily: MONO, fontSize: 13, color: FAINT, marginTop: 24 }}>SCROLL TO STEP THROUGH ↓</p>
      </section>

      <div id="expWrap" style={{ position: "relative", height: "440vh" }}>
        <div id="expSticky" style={{ position: "sticky", top: 0, height: "100vh", overflow: "hidden", display: "flex", alignItems: "center", borderTop: `1.5px solid ${INK}`, borderBottom: `1.5px solid ${INK}` }}>
          <div id="expGhost" style={{ position: "absolute", left: -10, bottom: -30, fontSize: "clamp(220px,40vw,560px)", fontWeight: 700, letterSpacing: "-0.05em", color: "rgba(23,21,15,0.05)", lineHeight: 0.8, pointerEvents: "none", userSelect: "none" }}>01</div>
          <div style={{ position: "absolute", right: 40, top: "50%", transform: "translateY(-50%)", width: 2, height: 240, background: "rgba(23,21,15,0.14)" }}>
            <div id="expFill" style={{ width: "100%", height: "0%", background: INK }} />
          </div>
          <div data-pad style={{ position: "relative", width: "100%", maxWidth: 1280, margin: "0 auto", padding: "0 40px", height: "60vh" }}>
            {EXPERIENCES.map((e) => (
              <div key={e.org} data-exp-panel style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center" }}>
                <div style={{ display: "flex", alignItems: "baseline", gap: 18, flexWrap: "wrap" }}>
                  <span style={{ fontFamily: MONO, fontSize: 13, color: FAINT }}>{e.org}</span>
                  <span style={{ fontFamily: MONO, fontSize: 13, color: FAINT }}>{e.dates}</span>
                </div>
                <h2 style={{ fontSize: "clamp(30px,4.4vw,62px)", fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1.02, margin: "14px 0 22px" }}>
                  {e.title} <span style={{ fontWeight: 300, color: MUTED }}>{e.sub}</span>
                </h2>
                <ul style={{ listStyle: "none", fontSize: "clamp(15px,1.4vw,19px)", lineHeight: 1.65, color: "#2a2820", maxWidth: 880, display: "flex", flexDirection: "column", gap: 10 }}>
                  {e.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
                <div style={{ marginTop: 26, display: "flex", gap: 10, flexWrap: "wrap", fontFamily: MONO, fontSize: 12, color: MUTED }}>
                  {e.tags.map((t) => (
                    <span key={t} style={{ border: "1px solid rgba(23,21,15,.2)", padding: "6px 12px" }}>{t}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
