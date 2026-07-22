import Link from "next/link";
import Scene3D from "@/components/scene3d";
import { CREAM, TAUPE, LIGHT, FAINT, BORDER, MONO } from "@/lib/tokens";

const TECH =
  "LANGGRAPH ✦ PYTORCH ✦ LORA / QLORA ✦ DEEPSPEED ✦ RAG ✦ GRAPHRAG ✦ QDRANT ✦ FAISS ✦ RED-TEAMING ✦ FASTAPI ✦ RUST ✦ AWS ✦ ";

const BAND =
  "LLM EVALUATION ✦ FINE-TUNING ✦ AGENTIC SYSTEMS ✦ AI SECURITY ✦ RETRIEVAL & MEMORY ✦ ";

const HAIR = "rgba(243,240,233,0.16)";
const VEIL = "rgba(23,21,15,0.55)";

const STATS = [
  { n: "3", suffix: "+", label: "YEARS ENGINEERING", delay: 0 },
  { n: "25", suffix: "x", label: "LLM EXTRACTION COST CUT", delay: 80 },
  { n: "96", suffix: "%", label: "DOC-LEVEL ZERO-FAILURE", delay: 160 },
  { n: "22", suffix: "+", label: "OCR LANGUAGES", delay: 240 },
];

const PIPELINE = [
  { n: "01", title: "Ingest & Ground", desc: "Parse corpora, OCR & structure into DB/CSV-grounded sources." },
  { n: "02", title: "Train & Fine-Tune", desc: "LoRA / QLoRA adaptation, DeepSpeed ZeRO runs & dataset curation." },
  { n: "03", title: "Orchestrate", desc: "Wire agents, tools & routing into a reliable workflow." },
  { n: "04", title: "Ship & Harden", desc: "Eval harnesses, red-teaming & regression gates before every deploy." },
];

const SELECTED = [
  { meta: "01 / AGENTS", title: "AutoSteer", desc: "Multi-agent orchestration routing each request to the right specialist — 42 agents, config-driven.", stack: "PYTHON · MULTI-AGENT · YAML", delay: 0 },
  { meta: "02 / RAG", title: "ChemRAG", desc: "Compliance agent with hybrid RAG, grounding guardrails and LLM-as-judge evaluation.", stack: "RAG · LITELLM · LANGFUSE", delay: 90 },
  { meta: "03 / TOOLING", title: "claude-multimodel", desc: "Swap LLM providers inside Claude Code — a published npm package, global install.", stack: "TYPESCRIPT · NPM · CLI", delay: 180 },
];

const label = (color: string): React.CSSProperties => ({
  fontFamily: MONO,
  fontSize: 12,
  letterSpacing: "0.14em",
  color,
});

export default function Home() {
  return (
    <>
      <Scene3D />
      <div style={{ position: "relative", zIndex: 1, color: CREAM }}>
        {/* HERO */}
        <section id="hero" style={{ position: "relative", height: "100vh", minHeight: 680, overflow: "hidden" }}>
          <div id="heroName" style={{ position: "absolute", left: 0, right: 0, top: "50%", transform: "translateY(-54%)", textAlign: "center", zIndex: 3, willChange: "transform" }}>
            <div data-reveal style={{ fontFamily: MONO, fontSize: 13, letterSpacing: "0.32em", color: LIGHT, marginBottom: 20 }}>AI / ML ENGINEER · LLM EVALUATION · AGENTIC SYSTEMS</div>
            <div data-reveal style={{ fontSize: "clamp(56px,13vw,210px)", lineHeight: 0.84, fontWeight: 700, letterSpacing: "-0.045em" }}>
              {"VATSA".split("").map((ch, i) => (
                <span key={i} data-glyph style={{ display: "inline-block", willChange: "transform" }}>{ch}</span>
              ))}
            </div>
            <div data-reveal data-delay="90" style={{ fontSize: "clamp(56px,13vw,210px)", lineHeight: 0.92, fontWeight: 700, letterSpacing: "-0.045em" }}>
              {"JOSHI".split("").map((ch, i) => (
                <span key={i} data-glyph style={{ display: "inline-block", willChange: "transform" }}>{ch}</span>
              ))}
            </div>
          </div>
          <div style={{ position: "absolute", bottom: 118, left: 0, right: 0, zIndex: 2, borderTop: "1px solid #34302750", borderBottom: "1px solid #34302750", padding: "14px 0", background: "rgba(23,21,15,0.35)" }}>
            <div style={{ whiteSpace: "nowrap", display: "flex", animation: "mLeft 22s linear infinite", willChange: "transform" }}>
              <span style={{ fontFamily: MONO, fontSize: 15, letterSpacing: "0.12em", color: LIGHT, paddingRight: 36 }}>{TECH}</span>
              <span style={{ fontFamily: MONO, fontSize: 15, letterSpacing: "0.12em", color: LIGHT, paddingRight: 36 }}>{TECH}</span>
            </div>
          </div>
          <div data-hero-row data-hero-foot style={{ position: "absolute", bottom: 40, left: 40, right: 40, display: "flex", justifyContent: "space-between", alignItems: "flex-end", fontFamily: MONO, fontSize: 12, letterSpacing: "0.06em", color: TAUPE, zIndex: 3 }}>
            <span data-hero-desc style={{ maxWidth: 460, lineHeight: 1.6, color: LIGHT }}>
              2+ years shipping production LLM systems — eval pipelines, LoRA/QLoRA fine-tunes, and multi-agent products, from research to founding-engineer roles.
            </span>
            <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
              SCROLL <span style={{ display: "inline-block", animation: "scrollPulse 1.6s ease-in-out infinite" }}>↓</span>
            </span>
          </div>
        </section>

        {/* BAND */}
        <section style={{ borderTop: `1px solid ${HAIR}`, borderBottom: `1px solid ${HAIR}`, overflow: "hidden", padding: "20px 0", display: "flex", alignItems: "center", background: "rgba(23,21,15,0.35)" }}>
          <div style={{ whiteSpace: "nowrap", display: "flex", animation: "mRight 30s linear infinite", willChange: "transform" }}>
            {[0, 1].map((i) => (
              <span key={i} style={{ fontSize: "clamp(20px,2.4vw,34px)", fontWeight: 700, letterSpacing: "-0.01em", paddingRight: 30 }}>
                {BAND}
              </span>
            ))}
          </div>
        </section>

        {/* INTRO STATEMENT */}
        <section style={{ padding: "140px 40px", maxWidth: 1280, margin: "0 auto" }}>
          <div data-reveal style={{ ...label(TAUPE), marginBottom: 34 }}>( 01 ) — WHAT I DO</div>
          <h2 data-tilt3d style={{ fontSize: "clamp(30px,4.6vw,68px)", fontWeight: 500, lineHeight: 1.08, letterSpacing: "-0.02em", maxWidth: 1100 }}>
            <span data-reveal>I build </span>
            <span data-reveal style={{ fontWeight: 700 }}>agentic AI systems</span>
            <span data-reveal>, own </span>
            <span data-reveal style={{ fontWeight: 700 }}>LLM evaluation pipelines</span>
            <span data-reveal>, and fine-tune models that hold up in production — legal AI, health assistants, retrieval &amp; memory infrastructure.</span>
          </h2>
        </section>

        {/* STATS */}
        <section style={{ padding: "0 40px 120px", maxWidth: 1280, margin: "0 auto" }}>
          <div data-tilt3d data-stack2 style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 1, background: HAIR, border: `1px solid ${HAIR}` }}>
            {STATS.map((s) => (
              <div key={s.label} data-reveal data-delay={s.delay || undefined} style={{ background: VEIL, padding: "38px 28px" }}>
                <div style={{ fontSize: "clamp(44px,5vw,78px)", fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1 }}>
                  <span data-count={s.n}>0</span>
                  {s.suffix && <span style={{ fontSize: "0.5em" }}>{s.suffix}</span>}
                </div>
                <div style={{ fontFamily: MONO, fontSize: 12, letterSpacing: "0.06em", color: TAUPE, marginTop: 10 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* FOCUS AREAS */}
        <section style={{ padding: "120px 40px" }}>
          <div style={{ maxWidth: 1280, margin: "0 auto" }}>
            <div data-reveal style={{ ...label(TAUPE), marginBottom: 18 }}>( 02 ) — FOCUS AREAS</div>
            <h2 data-reveal style={{ fontSize: "clamp(30px,4.6vw,64px)", fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1, marginBottom: 60 }}>Three things I go deep on.</h2>
            <div data-tilt3d data-stack style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 1, background: BORDER, border: `1px solid ${BORDER}` }}>
              {/* card 1 — agents & retrieval / orbit */}
              <div data-focus data-reveal style={{ background: VEIL, padding: "44px 34px", display: "flex", flexDirection: "column", gap: 30, minHeight: 380 }}>
                <div style={{ height: 96, display: "flex", alignItems: "center" }}>
                  <div style={{ position: "relative", width: 90, height: 90 }}>
                    <div style={{ position: "absolute", inset: 0, border: "1px solid #4a463c", borderRadius: "50%" }} />
                    <div style={{ position: "absolute", inset: 0, animation: "orbit 7s linear infinite" }}>
                      <span style={{ position: "absolute", top: -4, left: "50%", width: 9, height: 9, borderRadius: "50%", background: CREAM, transform: "translateX(-50%)" }} />
                      <span style={{ position: "absolute", bottom: -4, left: "50%", width: 6, height: 6, borderRadius: "50%", background: TAUPE, transform: "translateX(-50%)" }} />
                    </div>
                    <div style={{ position: "absolute", inset: 24, border: "1px solid #4a463c", borderRadius: "50%", animation: "orbit 4.5s linear infinite reverse" }}>
                      <span style={{ position: "absolute", top: -3, left: "50%", width: 7, height: 7, borderRadius: "50%", background: CREAM, transform: "translateX(-50%)" }} />
                    </div>
                    <span style={{ position: "absolute", top: "50%", left: "50%", width: 12, height: 12, borderRadius: "50%", background: CREAM, transform: "translate(-50%,-50%)" }} />
                  </div>
                </div>
                <div>
                  <div style={{ fontFamily: MONO, fontSize: 12, color: TAUPE, letterSpacing: "0.08em", marginBottom: 12 }}>01</div>
                  <h3 style={{ fontSize: 27, fontWeight: 700, letterSpacing: "-0.02em", lineHeight: 1.05 }}>Agents &amp; Retrieval</h3>
                  <p style={{ fontSize: 15, color: LIGHT, lineHeight: 1.6, marginTop: 14 }}>Multi-agent orchestration, tool-calling &amp; routing — plus RAG, GraphRAG and memory infrastructure owned end-to-end.</p>
                </div>
                <div style={{ fontFamily: MONO, fontSize: 11, color: "#8c8676", letterSpacing: "0.05em", marginTop: "auto" }}>LANGGRAPH · CREWAI · GRAPHRAG · QDRANT</div>
              </div>
              {/* card 2 — fine-tuning / equalizer */}
              <div data-focus data-reveal data-delay="90" style={{ background: VEIL, padding: "44px 34px", display: "flex", flexDirection: "column", gap: 30, minHeight: 380 }}>
                <div style={{ height: 96, display: "flex", alignItems: "flex-end", gap: 7 }}>
                  {[0, 0.18, 0.36, 0.54, 0.72].map((d, i) => (
                    <span key={i} style={{ width: 11, height: 80, background: i % 2 ? TAUPE : CREAM, transformOrigin: "bottom", animation: `eqp 1.3s ease-in-out ${d}s infinite` }} />
                  ))}
                </div>
                <div>
                  <div style={{ fontFamily: MONO, fontSize: 12, color: TAUPE, letterSpacing: "0.08em", marginBottom: 12 }}>02</div>
                  <h3 style={{ fontSize: 27, fontWeight: 700, letterSpacing: "-0.02em", lineHeight: 1.05 }}>Fine-Tuning &amp; Training</h3>
                  <p style={{ fontSize: 15, color: LIGHT, lineHeight: 1.6, marginTop: 14 }}>LoRA / QLoRA &amp; DeepSpeed ZeRO distributed training — embeddings, rerankers and low-resource translation, dataset curation included.</p>
                </div>
                <div style={{ fontFamily: MONO, fontSize: 11, color: "#8c8676", letterSpacing: "0.05em", marginTop: "auto" }}>LORA / QLORA · UNSLOTH · DEEPSPEED</div>
              </div>
              {/* card 3 — evaluation & security / radar */}
              <div data-focus data-reveal data-delay="180" style={{ background: VEIL, padding: "44px 34px", display: "flex", flexDirection: "column", gap: 30, minHeight: 380 }}>
                <div style={{ height: 96, display: "flex", alignItems: "center" }}>
                  <div style={{ position: "relative", width: 90, height: 90, border: "1px solid #4a463c", borderRadius: "50%", overflow: "hidden" }}>
                    <div style={{ position: "absolute", top: "50%", left: "50%", width: "50%", height: "50%", transformOrigin: "top left", background: "conic-gradient(from 0deg,rgba(243,240,233,0.55),transparent 60%)", animation: "sweep 3.2s linear infinite" }} />
                    <span style={{ position: "absolute", top: "50%", left: "50%", width: 8, height: 8, borderRadius: "50%", background: CREAM, transform: "translate(-50%,-50%)" }} />
                    <span style={{ position: "absolute", top: "30%", left: "64%", width: 5, height: 5, borderRadius: "50%", background: TAUPE, animation: "pulseDot 2s ease-in-out infinite" }} />
                    <span style={{ position: "absolute", top: "66%", left: "38%", width: 5, height: 5, borderRadius: "50%", background: TAUPE, animation: "pulseDot 2s ease-in-out .8s infinite" }} />
                  </div>
                </div>
                <div>
                  <div style={{ fontFamily: MONO, fontSize: 12, color: TAUPE, letterSpacing: "0.08em", marginBottom: 12 }}>03</div>
                  <h3 style={{ fontSize: 27, fontWeight: 700, letterSpacing: "-0.02em", lineHeight: 1.05 }}>Evaluation &amp; AI Security</h3>
                  <p style={{ fontSize: 15, color: LIGHT, lineHeight: 1.6, marginTop: 14 }}>Eval harnesses, golden sets &amp; LLM-as-judge scoring — plus red-teaming, prompt-injection testing and OWASP LLM Top 10 mapping.</p>
                </div>
                <div style={{ fontFamily: MONO, fontSize: 11, color: "#8c8676", letterSpacing: "0.05em", marginTop: "auto" }}>LLM-AS-JUDGE · RED-TEAM · OWASP</div>
              </div>
            </div>
          </div>
        </section>

        {/* PIPELINE */}
        <section style={{ padding: "96px 40px 30px", maxWidth: 1280, margin: "0 auto" }}>
          <div data-reveal style={{ ...label(TAUPE), marginBottom: 18 }}>( 03 ) — HOW THE WORK GETS BUILT</div>
          <h2 data-reveal style={{ fontSize: "clamp(28px,4vw,56px)", fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1.02 }}>From raw data to deployed system.</h2>
          <p data-reveal style={{ fontFamily: MONO, fontSize: 13, color: TAUPE, marginTop: 18 }}>SCROLL TO RUN THE PIPELINE ↓</p>
        </section>
        <div id="pipeWrap" style={{ position: "relative", height: "360vh" }}>
          <div id="pipeSticky" style={{ position: "sticky", top: 0, height: "100vh", overflow: "hidden", display: "flex", flexDirection: "column", justifyContent: "center", borderTop: `1.5px solid ${HAIR}`, borderBottom: `1.5px solid ${HAIR}` }}>
            <div style={{ position: "absolute", top: 90, left: 40, fontFamily: MONO, fontSize: 12, color: TAUPE, letterSpacing: "0.08em" }}>
              PIPELINE / <span id="pipePct">00</span>%
            </div>
            <div data-pad style={{ maxWidth: 1280, width: "100%", margin: "0 auto", padding: "0 40px" }}>
              <div style={{ overflow: "hidden", marginBottom: 60, paddingBottom: 14 }}>
                <div id="pipeStage" style={{ fontSize: "clamp(40px,11vw,168px)", fontWeight: 700, letterSpacing: "-0.04em", lineHeight: 0.96, whiteSpace: "nowrap" }}>INGEST</div>
              </div>
              <div style={{ position: "relative", marginTop: 20 }}>
                <div style={{ position: "absolute", top: 9, left: 0, right: 0, height: 2, background: HAIR }} />
                <div id="pipeFill" style={{ position: "absolute", top: 9, left: 0, width: "0%", height: 2, background: CREAM }} />
                <div data-tilt3d data-stack2 style={{ position: "relative", display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 24 }}>
                  {PIPELINE.map((p) => (
                    <div key={p.n} data-pipe-node style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                      <span data-pipe-dot style={{ width: 20, height: 20, borderRadius: "50%", border: `2px solid ${CREAM}`, display: "block" }} />
                      <div>
                        <div style={{ fontFamily: MONO, fontSize: 12, color: TAUPE }}>{p.n}</div>
                        <h3 style={{ fontSize: "clamp(18px,1.7vw,24px)", fontWeight: 700, letterSpacing: "-0.01em", marginTop: 6 }}>{p.title}</h3>
                        <p style={{ fontSize: 14, color: LIGHT, lineHeight: 1.55, marginTop: 8 }}>{p.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* FEATURED — most recent work */}
        <section style={{ padding: "120px 40px" }}>
          <div style={{ maxWidth: 1280, margin: "0 auto" }}>
            <div data-reveal style={{ ...label(TAUPE), marginBottom: 30 }}>( 04 ) — MOST RECENT WORK</div>
            <div data-reveal style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 24, borderBottom: `1px solid ${HAIR}`, paddingBottom: 34 }}>
              <h3 style={{ fontSize: "clamp(36px,6vw,100px)", fontWeight: 700, letterSpacing: "-0.04em", lineHeight: 0.94 }}>Public Health<br />Assistant</h3>
              <div style={{ fontFamily: MONO, fontSize: 13, color: LIGHT, textAlign: "right", lineHeight: 1.8 }}>@ ARIZONA STATE UNIVERSITY · JUN 2024 — PRESENT<br />RESEARCH COLLABORATION · LIVE ON AWS</div>
            </div>
            <div data-tilt3d data-stack style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: 60, marginTop: 44 }}>
              <p data-reveal style={{ fontSize: "clamp(18px,1.7vw,26px)", lineHeight: 1.5, color: "#e8e3d8", fontWeight: 300 }}>
                An evidence-grounded health assistant built with Dr. Mohan Tanirru (ASU). I fine-tuned open-source LLMs with <strong style={{ fontWeight: 600, color: "#fff" }}>LoRA/QLoRA</strong> on clinical-dialogue data, own the <strong style={{ fontWeight: 600, color: "#fff" }}>evaluation pipeline</strong> — groundedness scoring, hallucination detection, regression gates — and red-team it against OWASP LLM Top 10, with automatic clinician-referral escalation on high-risk queries.
              </p>
              <div data-reveal>
                <div style={{ fontFamily: MONO, fontSize: 12, color: TAUPE, letterSpacing: "0.06em", lineHeight: 2.4, borderLeft: `1px solid ${HAIR}`, paddingLeft: 22 }}>
                  LORA / QLORA FINE-TUNES<br />GROUNDEDNESS EVALS &amp; REGRESSION GATES<br />RED-TEAMING · OWASP LLM TOP 10<br />RETRIEVAL &amp; MEMORY ARCHITECTURE<br />QUANTIZED GPU INFERENCE · AWS
                </div>
              </div>
            </div>
            <Link href="/experience" style={{ marginTop: 54, display: "inline-flex", alignItems: "center", gap: 12, fontFamily: MONO, fontSize: 13, letterSpacing: "0.08em", border: "1px solid #4a463c", padding: "14px 22px", color: CREAM, textDecoration: "none" }}>FULL EXPERIENCE →</Link>
          </div>
        </section>

        {/* SELECTED WORK */}
        <section style={{ padding: "120px 40px", maxWidth: 1280, margin: "0 auto" }}>
          <div data-reveal style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 20, flexWrap: "wrap", marginBottom: 48 }}>
            <div>
              <div style={{ ...label(TAUPE), marginBottom: 14 }}>( 05 ) — SELECTED WORK</div>
              <h2 style={{ fontSize: "clamp(30px,4.6vw,64px)", fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1 }}>A few favourites.</h2>
            </div>
            <Link href="/projects" style={{ fontFamily: MONO, fontSize: 13, letterSpacing: "0.06em", borderBottom: `1.5px solid ${CREAM}`, paddingBottom: 4, color: CREAM, textDecoration: "none" }}>ALL PROJECTS →</Link>
          </div>
          <div data-tilt3d data-stack style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20 }}>
            {SELECTED.map((s) => (
              <Link key={s.title} href="/projects" data-sel data-reveal data-delay={s.delay || undefined} style={{ background: VEIL, border: `1px solid ${HAIR}`, padding: 34, minHeight: 280, display: "flex", flexDirection: "column", justifyContent: "space-between", color: CREAM, textDecoration: "none" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <span style={{ fontFamily: MONO, fontSize: 12, color: TAUPE }} data-sel-meta>{s.meta}</span>
                  <span data-sel-arrow style={{ fontSize: 20 }}>↗</span>
                </div>
                <div>
                  <h3 style={{ fontSize: 32, fontWeight: 700, letterSpacing: "-0.02em" }}>{s.title}</h3>
                  <p style={{ fontSize: 15, lineHeight: 1.55, marginTop: 12, opacity: 0.8 }}>{s.desc}</p>
                  <div data-sel-meta style={{ fontFamily: MONO, fontSize: 11, color: "#8c8676", marginTop: 16, letterSpacing: "0.05em" }}>{s.stack}</div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* FOOTER CTA */}
        <section style={{ padding: "140px 40px 160px", maxWidth: 1280, margin: "0 auto", textAlign: "center" }}>
          <div data-reveal style={{ ...label(TAUPE), marginBottom: 24 }}>( 06 ) — LET&apos;S BUILD</div>
          <Link href="/contact" data-reveal style={{ display: "block", fontSize: "clamp(40px,9vw,150px)", fontWeight: 700, letterSpacing: "-0.04em", lineHeight: 0.92, color: CREAM, textDecoration: "none" }}>Get in touch ↗</Link>
        </section>
      </div>
    </>
  );
}
