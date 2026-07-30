import type { Metadata } from "next";
import { INK, MUTED, FAINT, MONO } from "@/lib/tokens";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Eight roles across research, startup and production — ASU research collaboration, founding AI engineer at Maaya AI, BharatLaw.ai at Promact, and more.",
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
    org: "ARIZONA STATE UNIVERSITY · RESEARCH",
    dates: "JUN 2024 — PRESENT",
    title: "AI Engineer",
    sub: "— Public Health Assistant",
    bullets: [
      <>— Building an evidence-grounded health assistant with Dr. Mohan Tanirru — conversational guidance, biometric tracking, private report vault.</>,
      <>— Fine-tuned open-source LLMs with <strong>LoRA/QLoRA</strong> (PEFT + Unsloth, 4-bit NF4) on clinical-dialogue data; served adapters on quantized GPU inference.</>,
      <>— Own the eval pipeline: groundedness scoring, hallucination detection, regression suites gating every change, synthetic long-tail test generation.</>,
      <>— Red-teamed against OWASP LLM Top 10 — prompt injection via uploads, jailbreaks — with automatic clinician-referral escalation. Live on AWS Amplify.</>,
    ],
    tags: ["LoRA/QLoRA", "Evals", "Red-Teaming", "AWS"],
  },
  {
    org: "MAAYA AI · STARTUP",
    dates: "APR — JUN 2026",
    title: "Founding AI Engineer",
    sub: "— Engineer #1 on AI",
    bullets: [
      <>— Owned the memory &amp; retrieval layer end-to-end: ingestion, indexing, ranking and recall over meetings, emails, tasks and commitments.</>,
      <>— Built the recall-quality eval harness: labelled retrieval sets, precision/recall-at-k, LLM-as-judge faithfulness scoring, regression gates per deploy.</>,
      <>— Fine-tuned embedding &amp; reranker models (LoRA) on in-domain pairs to beat off-the-shelf baselines — measured against the harness.</>,
    ],
    tags: ["Retrieval", "Memory", "LoRA", "GPU Inference"],
  },
  {
    org: "PROMACT · BHARATLAW.AI, VADODARA",
    dates: "JAN — MAY 2026",
    title: "Software Engineer Trainee",
    sub: "— AI",
    bullets: [
      <>— Owned the LLM evaluation pipeline for a production legal-NER system: <strong>4M-row ground-truth set</strong>, per-field scoring, failure taxonomy, CI-style regression gates.</>,
      <>— Cut extraction cost <strong>25x</strong> (₹1 → ~4 paisa/document) across an <strong>8M-judgment corpus</strong>: 7-stage pipeline → 2-call Gemini-2.5-Flash-Lite, validated at <strong>96% document-level zero-failure</strong>.</>,
      <>— Eliminated hallucinated fields with DB/CSV-grounded structural extraction and windowed precedent extraction — groundedness as a measured metric.</>,
      <>— Multi-agent legal systems: petition drafting, judge profiling, litigation strategy, lawyer recommendation.</>,
    ],
    tags: ["Evals", "Gemini 2.5", "Grounding", "Multi-Agent"],
  },
  {
    org: "HIRAETH TECH · VADODARA",
    dates: "JUN — DEC 2025",
    title: "Full-Stack Developer",
    sub: "— Intern",
    bullets: [
      <>— Shipped production services with NestJS, Next.js &amp; PostgreSQL — API integrations and version-controlled deployments.</>,
    ],
    tags: ["NestJS", "Next.js", "PostgreSQL"],
  },
  {
    org: "PRODIGAL AI · REMOTE",
    dates: "MAR — MAY 2025",
    title: "Deep Learning Engineer",
    sub: "— Intern",
    bullets: [
      <>— Fine-tuned transformers (HF Transformers, LoRA adapters) for NLP classification &amp; extraction; contributed to LLM architecture for a finance client.</>,
      <>— Trained CNN classifiers to <strong>92% accuracy</strong>; built real-time YOLO/SSD detection pipelines.</>,
    ],
    tags: ["PyTorch", "LoRA", "YOLO", "SSD"],
  },
  {
    org: "SPARKS TO IDEAS · REMOTE",
    dates: "FEB — APR 2025",
    title: "AI/ML Engineer",
    sub: "— Intern",
    bullets: [
      <>— Trained an XGBoost churn model to <strong>95% accuracy</strong>.</>,
      <>— Built an LLM content-intelligence pipeline: FAISS HNSW multilingual dedup with an offline eval set for dedup precision.</>,
    ],
    tags: ["XGBoost", "FAISS HNSW", "Evals"],
  },
  {
    org: "PAM INFOTECH · VADODARA",
    dates: "MAY — JUL 2024",
    title: "Summer Intern",
    sub: "— Software Engineering",
    bullets: [
      <>— Built backend features in Java for internal web applications — the full request lifecycle from API to persistence.</>,
    ],
    tags: ["Java", "Backend"],
  },
  {
    org: "JEENWEB TECHNOLOGISTS · VADODARA",
    dates: "MAY — JUL 2023",
    title: "Web Application Developer",
    sub: "— Intern",
    bullets: [
      <>— Client-facing web applications with React.js, HTML/CSS &amp; JavaScript — responsive UI and API integration.</>,
    ],
    tags: ["React", "JavaScript"],
  },
];

export default function Experience() {
  return (
    <div style={{ paddingTop: 66 }}>
      <section style={{ padding: "96px 40px 50px", maxWidth: 1280, margin: "0 auto" }}>
        <div data-reveal style={{ fontFamily: MONO, fontSize: 12, letterSpacing: "0.14em", color: FAINT, marginBottom: 30 }}>EXPERIENCE — 2023 / PRESENT</div>
        <h1 style={{ fontSize: "clamp(40px,9vw,140px)", fontWeight: 700, letterSpacing: "-0.04em", lineHeight: 0.88 }}>
          Eight roles,<br />one trajectory.
        </h1>
        <p style={{ fontFamily: MONO, fontSize: 13, color: FAINT, marginTop: 24 }}>SCROLL TO STEP THROUGH ↓</p>
      </section>

      <div id="expWrap" style={{ position: "relative", height: "880vh" }}>
        <div id="expSticky" style={{ position: "sticky", top: 0, height: "100vh", overflow: "hidden", display: "flex", alignItems: "center", borderTop: `1.5px solid ${INK}`, borderBottom: `1.5px solid ${INK}` }}>
          <div id="expGhost" style={{ position: "absolute", left: -10, bottom: -30, fontSize: "clamp(220px,40vw,560px)", fontWeight: 700, letterSpacing: "-0.05em", color: "rgba(13,17,22,0.05)", lineHeight: 0.8, pointerEvents: "none", userSelect: "none" }}>01</div>
          <div style={{ position: "absolute", right: 40, top: "50%", transform: "translateY(-50%)", width: 2, height: 240, background: "rgba(13,17,22,0.12)" }}>
            <div id="expFill" style={{ width: "100%", height: "0%", background: INK }} />
          </div>
          <div data-pad style={{ position: "relative", width: "100%", maxWidth: 1280, margin: "0 auto", padding: "0 40px", height: "64vh" }}>
            {EXPERIENCES.map((e) => (
              <div key={e.org} data-exp-panel style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center" }}>
                <div style={{ display: "flex", alignItems: "baseline", gap: 18, flexWrap: "wrap" }}>
                  <span style={{ fontFamily: MONO, fontSize: 13, color: FAINT }}>{e.org}</span>
                  <span style={{ fontFamily: MONO, fontSize: 13, color: FAINT }}>{e.dates}</span>
                </div>
                <h2 style={{ fontSize: "clamp(28px,4vw,58px)", fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1.02, margin: "14px 0 22px" }}>
                  {e.title} <span style={{ fontWeight: 300, color: MUTED }}>{e.sub}</span>
                </h2>
                <ul style={{ listStyle: "none", fontSize: "clamp(14px,1.3vw,18px)", lineHeight: 1.6, color: "#3d434b", maxWidth: 900, display: "flex", flexDirection: "column", gap: 10 }}>
                  {e.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
                <div style={{ marginTop: 26, display: "flex", gap: 10, flexWrap: "wrap", fontFamily: MONO, fontSize: 12, color: MUTED }}>
                  {e.tags.map((t) => (
                    <span key={t} style={{ border: "1px solid rgba(13,17,22,0.14)", padding: "6px 12px" }}>{t}</span>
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
