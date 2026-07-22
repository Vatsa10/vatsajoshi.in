import type { Metadata } from "next";
import { INK, CREAM, TAUPE, LIGHT, MUTED, FAINT, LINE, MONO } from "@/lib/tokens";

export const metadata: Metadata = {
  title: "About",
  description:
    "Vatsa Joshi — AI/ML engineer in Bengaluru focused on LLM evaluation, fine-tuning and agentic systems. IEEE-published; capabilities across evals, training, retrieval and AI security.",
  alternates: { canonical: "/about" },
};

const CAPABILITIES = [
  { k: "LLM Evaluation & Reliability", v: "Eval pipeline design · Golden/regression sets · Synthetic test generation · LLM-as-judge · Failure taxonomies · Grounded extraction · Observability & tracing" },
  { k: "Fine-Tuning & Training", v: "LoRA · QLoRA · Unsloth · HF Transformers/PEFT/TRL · DeepSpeed ZeRO · Accelerate · Multi-GPU training · Quantization · Dataset curation" },
  { k: "Agents & Retrieval", v: "LangChain · LangGraph · CrewAI · FastMCP · RAG/CAG · FAISS · Qdrant · Elasticsearch · GraphRAG (Neo4j) · Tool-calling & routing" },
  { k: "AI Security & Adversarial ML", v: "Prompt-injection & jailbreak testing · Red-team case generation · Adversarial detection (EfficientNet-B7 + Bi-LSTM) · OWASP LLM Top 10 · MITRE ATLAS · NIST AI RMF" },
  { k: "ML & Vision", v: "PyTorch · TensorFlow · Keras · Scikit-learn · XGBoost · LightGBM · OpenCV · YOLO · SSD · PaddleOCR · Diffusers" },
  { k: "Systems & Infra", v: "Python · Rust · TypeScript · FastAPI · NestJS · Docker · AWS · GPU inference · PostgreSQL · MongoDB · Redis" },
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
          I&apos;m <strong style={{ fontWeight: 600 }}>Vatsa Joshi</strong> — an AI/ML engineer in Bengaluru focused on <strong style={{ fontWeight: 600 }}>LLM evaluation, fine-tuning and agentic systems</strong>. 2+ years shipping production LLM systems, including a founding AI engineer role owning retrieval and memory infrastructure end-to-end.
        </p>
        <div data-reveal style={{ fontSize: 16, lineHeight: 1.7, color: MUTED, alignSelf: "end" }}>
          <p>I&apos;ve built and owned evaluation harnesses for production LLM pipelines — including a legal NER system validated to 96% document-level zero-failure across a 4M-row eval set while cutting extraction cost 25x over an 8M-judgment corpus. Hands-on with LoRA/QLoRA, DeepSpeed ZeRO, red-teaming, and adversarial/deepfake detection (IEEE-published). High-ownership; ships to production.</p>
        </div>
      </section>

      <section style={{ padding: "0 40px 40px", maxWidth: 1280, margin: "0 auto" }}>
        <div data-reveal style={{ fontFamily: MONO, fontSize: 12, letterSpacing: "0.14em", color: FAINT, borderTop: `1.5px solid ${INK}`, paddingTop: 18 }}>CAPABILITIES</div>
      </section>

      <section data-stack style={{ padding: "0 40px 90px", maxWidth: 1280, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 0 }}>
        {CAPABILITIES.map((c, i) => (
          <div data-stack key={c.k} data-reveal data-delay={i % 2 ? 60 : undefined} style={{ borderBottom: `1px solid ${LINE}`, padding: "30px 0", display: "grid", gridTemplateColumns: "220px 1fr", gap: 20 }}>
            <div style={{ fontWeight: 600, fontSize: 18 }}>{c.k}</div>
            <div style={{ fontFamily: MONO, fontSize: 13, color: MUTED, lineHeight: 1.9 }}>{c.v}</div>
          </div>
        ))}
      </section>

      <section style={{ background: INK, color: CREAM, padding: "100px 40px" }}>
        <div data-stack style={{ maxWidth: 1280, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64 }}>
          <div data-reveal>
            <div style={{ fontFamily: MONO, fontSize: 12, letterSpacing: "0.12em", color: TAUPE, marginBottom: 24 }}>EDUCATION</div>
            <div style={{ fontSize: "clamp(24px,2.6vw,38px)", fontWeight: 600, lineHeight: 1.15 }}>B.Tech, Computer Science</div>
            <div style={{ fontSize: 18, color: LIGHT, marginTop: 8 }}>Navrachana University, Vadodara</div>
            <div style={{ fontFamily: MONO, fontSize: 13, color: "#8c8676", marginTop: 14 }}>AUG 2022 — MAY 2026</div>
          </div>
          <div data-reveal>
            <div style={{ fontFamily: MONO, fontSize: 12, letterSpacing: "0.12em", color: TAUPE, marginBottom: 24 }}>PUBLICATIONS &amp; AWARDS</div>
            <div style={{ fontSize: "clamp(20px,2.2vw,30px)", fontWeight: 600, lineHeight: 1.25 }}>IEEE-published — Deepfake Detection</div>
            <div style={{ fontSize: 15, color: LIGHT, marginTop: 8, lineHeight: 1.7 }}>
              EfficientNet-B7 + Bi-LSTM · IEEE Xplore, DOI 10.1109/CCIC68129.2026.11486188<br />
              2nd place — Tinkerthon 3.0 + 1-year SSIP Gujarat research grant<br />
              Top 10 — Odoo x NMIT Hackathon · 2 papers on ResearchGate
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
