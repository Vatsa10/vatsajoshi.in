import type { Metadata } from "next";
import { INK, CREAM, TAUPE, LIGHT, MUTED, FAINT, LINE, MONO } from "@/lib/tokens";

export const metadata: Metadata = {
  title: "About",
  description:
    "Vatsa Joshi — AI/ML engineer in Bengaluru. Capabilities across LLMs & agents, model fine-tuning, vision and backend, plus education and recognition.",
  alternates: { canonical: "/about" },
};

const CAPABILITIES = [
  { k: "LLMs & Agents", v: "LangChain · LangGraph · CrewAI · RAG · CAG · LoRA / QLoRA · FAISS · Groq" },
  { k: "AI / ML", v: "PyTorch · TensorFlow · Keras · Scikit-learn · HF Transformers · Unsloth" },
  { k: "Vision", v: "OpenCV · YOLO · SSD · PaddleOCR · Diffusers" },
  { k: "Backend / Cloud", v: "FastAPI · NestJS · Node.js · Docker · AWS · PostgreSQL · MongoDB · Elasticsearch" },
  { k: "Languages", v: "Python · JavaScript / TypeScript · Rust" },
  { k: "Frontend", v: "Next.js · Astro · React" },
];

export default function About() {
  return (
    <div style={{ paddingTop: 66 }}>
      <section style={{ padding: "96px 40px 60px", maxWidth: 1280, margin: "0 auto" }}>
        <div data-reveal style={{ fontFamily: MONO, fontSize: 12, letterSpacing: "0.14em", color: FAINT, marginBottom: 34 }}>ABOUT — WHO I AM</div>
        <h1 style={{ fontSize: "clamp(40px,8vw,128px)", fontWeight: 700, letterSpacing: "-0.04em", lineHeight: 0.96, paddingBottom: "0.08em" }}>
          <span data-reveal style={{ display: "block" }}>Engineer of</span>
          <span data-reveal style={{ display: "block" }}>intelligent systems.</span>
        </h1>
      </section>

      <section data-stack style={{ padding: "40px 40px 100px", maxWidth: 1280, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64 }}>
        <p data-reveal style={{ fontSize: "clamp(20px,2vw,30px)", lineHeight: 1.45, fontWeight: 300 }}>
          I&apos;m <strong style={{ fontWeight: 600 }}>Vatsa Joshi</strong> — a Computer Science graduate and AI/ML engineer based in Bengaluru. I work across the full stack of applied intelligence: training and fine-tuning models, architecting multi-agent systems, and shipping them as products people actually use.
        </p>
        <div data-reveal style={{ fontSize: 16, lineHeight: 1.7, color: MUTED, alignSelf: "end" }}>
          <p>Over the last year I&apos;ve built legal AI in production at Promact, fine-tuned LLMs for low-resource translation, trained vision pipelines for real-time detection, and written a transformer from scratch in Rust. I care about systems that are <em>cheap to run, hard to break, and honest about their limits</em>.</p>
        </div>
      </section>

      <section style={{ padding: "0 40px 40px", maxWidth: 1280, margin: "0 auto" }}>
        <div data-reveal style={{ fontFamily: MONO, fontSize: 12, letterSpacing: "0.14em", color: FAINT, borderTop: `1.5px solid ${INK}`, paddingTop: 18 }}>CAPABILITIES</div>
      </section>

      <section data-stack style={{ padding: "0 40px 90px", maxWidth: 1280, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 0 }}>
        {CAPABILITIES.map((c, i) => (
          <div data-stack key={c.k} data-reveal data-delay={i % 2 ? 60 : undefined} style={{ borderBottom:`1px solid ${LINE}`, padding: "30px 0", display: "grid", gridTemplateColumns: "200px 1fr", gap: 20 }}>
            <div style={{ fontWeight: 600, fontSize: 19 }}>{c.k}</div>
            <div style={{ fontFamily: MONO, fontSize: 13.5, color: MUTED, lineHeight: 1.9 }}>{c.v}</div>
          </div>
        ))}
      </section>

      <section style={{ background: INK, color: CREAM, padding: "100px 40px" }}>
        <div data-stack style={{ maxWidth: 1280, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64 }}>
          <div data-reveal>
            <div style={{ fontFamily: MONO, fontSize: 12, letterSpacing: "0.12em", color: TAUPE, marginBottom: 24 }}>EDUCATION</div>
            <div style={{ fontSize: "clamp(24px,2.6vw,38px)", fontWeight: 600, lineHeight: 1.15 }}>B.Tech, Computer Science</div>
            <div style={{ fontSize: 18, color: LIGHT, marginTop: 8 }}>Navrachana University, Vadodara</div>
            <div style={{ fontFamily: MONO, fontSize: 13, color: "#8c8676", marginTop: 14 }}>AUG 2022 — SEP 2026</div>
          </div>
          <div data-reveal>
            <div style={{ fontFamily: MONO, fontSize: 12, letterSpacing: "0.12em", color: TAUPE, marginBottom: 24 }}>RECOGNITION</div>
            <div style={{ fontSize: "clamp(22px,2.4vw,32px)", fontWeight: 600, lineHeight: 1.25 }}>2nd place — Tinkerthon 3.0</div>
            <div style={{ fontSize: 16, color: LIGHT, marginTop: 8 }}>+ 1-year SSIP Gujarat grant · Deepfake Video Detection</div>
          </div>
        </div>
      </section>
    </div>
  );
}
