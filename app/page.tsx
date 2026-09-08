import Link from "next/link";
import Chip3D from "@/components/chip3d";

const BLUE = "#1d4ed8";
const PLEX = "var(--font-plex), monospace";

const MARQUEE_TECH = ["LANGGRAPH", "PYTORCH", "LORA / QLORA", "DEEPSPEED", "RAG", "GRAPHRAG", "QDRANT", "FAISS", "RED-TEAMING", "FASTAPI", "RUST", "AWS"];
const MARQUEE_BAND = ["LLM EVALUATION", "FINE-TUNING", "AGENTIC SYSTEMS", "AI SECURITY", "RETRIEVAL & MEMORY"];

const STATS = [
  { n: "2", suffix: "+", label: "YEARS ENGINEERING" },
  { n: "25", suffix: "x", label: "LEGAL-NER EXTRACTION COST CUT" },
  { n: "96", suffix: "%", label: "DOC-LEVEL ZERO-FAILURE" },
  { n: "4", suffix: "M", label: "ROW GROUND-TRUTH EVAL SET" },
];

const FOCUS = [
  { n: "01", title: "Agents & Retrieval", desc: "Multi-agent orchestration, tool-calling & routing — plus RAG, GraphRAG and memory infrastructure owned end-to-end.", stack: "LANGGRAPH · CREWAI · GRAPHRAG · QDRANT" },
  { n: "02", title: "Fine-Tuning & Training", desc: "LoRA / QLoRA & DeepSpeed ZeRO distributed training — embeddings, rerankers and low-resource translation.", stack: "LORA / QLORA · UNSLOTH · DEEPSPEED" },
  { n: "03", title: "Evaluation & AI Security", desc: "Eval harnesses, golden sets & LLM-as-judge scoring — red-teaming, prompt-injection testing, OWASP LLM Top 10.", stack: "LLM-AS-JUDGE · RED-TEAM · OWASP" },
];

const PIPELINE = [
  { tag: "01 — INGEST", title: "Ingest & Ground", desc: "Parse corpora, OCR & structure into DB/CSV-grounded sources." },
  { tag: "02 — TRAIN", title: "Train & Fine-Tune", desc: "LoRA / QLoRA adaptation, DeepSpeed ZeRO runs & dataset curation." },
  { tag: "03 — ORCHESTRATE", title: "Orchestrate", desc: "Wire agents, tools & routing into a reliable workflow." },
  { tag: "04 — SHIP", title: "Ship & Harden", desc: "Eval harnesses, red-teaming & regression gates before every deploy." },
];

const PROJECTS = [
  { meta: "01 / AGENTS", title: "AutoSteer", desc: "Multi-agent orchestration routing each request to the right specialist — 42 agents, config-driven.", stack: "PYTHON · MULTI-AGENT · YAML" },
  { meta: "02 / RAG", title: "ChemRAG", desc: "Compliance agent with hybrid RAG, grounding guardrails and LLM-as-judge evaluation.", stack: "RAG · LITELLM · LANGFUSE" },
  { meta: "03 / TOOLING", title: "claude-multimodel", desc: "Swap LLM providers inside Claude Code — a published npm package, global install.", stack: "TYPESCRIPT · NPM · CLI" },
];

const WORK_TAGS = [
  "LORA / QLORA FINE-TUNES",
  "GROUNDEDNESS EVALS & REGRESSION GATES",
  "RED-TEAMING · OWASP LLM TOP 10",
  "RETRIEVAL & MEMORY ARCHITECTURE",
  "QUANTIZED GPU INFERENCE · AWS",
];

const kicker = (n: string, text: string) => (
  <span data-reveal style={{ fontFamily: PLEX, fontSize: 13, letterSpacing: "0.14em", color: "#6a707a" }}>
    <span style={{ color: BLUE }}>( {n} )</span> — {text}
  </span>
);

const Marquee = ({ items, reverse, blue }: { items: string[]; reverse?: boolean; blue?: boolean }) => {
  const row = (hidden?: boolean) => (
    <span aria-hidden={hidden || undefined}>
      {items.map((t) => (
        <span key={t}>
          {t}&nbsp;&nbsp;<span style={{ color: BLUE }}>✦</span>&nbsp;&nbsp;
        </span>
      ))}
    </span>
  );
  return (
    <div style={{ overflow: "hidden", borderTop: "1px solid rgba(0,0,0,0.08)", borderBottom: "1px solid rgba(0,0,0,0.08)", padding: "18px 0", background: blue ? "rgba(255,255,255,0.5)" : "rgba(255,255,255,0.45)", backdropFilter: "blur(10px)" }}>
      <div style={{ display: "flex", width: "max-content", whiteSpace: "nowrap", animation: `vjmarquee ${reverse ? "28s" : "32s"} linear infinite ${reverse ? "reverse" : ""}`, fontFamily: PLEX, fontSize: "clamp(13px,1.5vw,18px)", letterSpacing: "0.06em", color: blue ? BLUE : "#2b2f36" }}>
        {row()}
        {row(true)}
      </div>
    </div>
  );
};

export default function Home() {
  return (
    <div style={{ background: "#ffffff", color: "#101317", position: "relative" }}>
      <Chip3D />
      <canvas id="vj-bg" style={{ position: "fixed", inset: 0, width: "100%", height: "100%", zIndex: 0, pointerEvents: "none" }} />

      {/* HUD — deliberately subtle: dim, narrow, and UNDER the content layer */}
      <div id="vj-hud" style={{ position: "fixed", top: "50%", right: "clamp(16px,4vw,56px)", transform: "translateY(-50%)", zIndex: 1, width: "min(220px,36vw)", fontFamily: PLEX, pointerEvents: "none", opacity: 0.45 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 10, letterSpacing: "0.16em", color: "#8b919b" }}>
          <span style={{ width: 6, height: 6, borderRadius: "50%", background: BLUE, boxShadow: `0 0 8px ${BLUE}`, animation: "vjblink 1.4s infinite" }} />
          NPU · LIVE
        </div>
        <div id="vj-hud-op" style={{ fontSize: "clamp(14px,1.3vw,17px)", fontWeight: 600, color: BLUE, marginTop: 8, letterSpacing: "0.02em" }}>INIT</div>
        <div id="vj-hud-sub" style={{ fontSize: 10.5, color: "#7b818b", marginTop: 3, letterSpacing: "0.04em" }}>booting inference core</div>
        <div id="vj-hud-bits" style={{ fontSize: 10.5, color: "#5b83c9", marginTop: 12, wordBreak: "break-all", lineHeight: 1.6, height: "4.8em", overflow: "hidden" }} />
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 9, letterSpacing: "0.1em", color: "#8b919b", marginTop: 10 }}>
          <span>LAYER ACT.</span>
          <span id="vj-hud-tps">0 tok/s</span>
        </div>
        <div id="vj-hud-bars" style={{ display: "flex", gap: 3, marginTop: 5, alignItems: "flex-end", height: 30, borderBottom: "1px solid rgba(0,0,0,0.08)" }} />
      </div>

      {/* content sits ABOVE the HUD */}
      <div style={{ position: "relative", zIndex: 2 }}>
        <header style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 50, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 20, padding: "18px clamp(16px,4vw,48px)" }}>
          <Link href="/" style={{ fontFamily: PLEX, fontWeight: 600, fontSize: 16, letterSpacing: "0.04em", flexShrink: 0, color: "#101317", textDecoration: "none" }}>
            VJ<span style={{ color: BLUE }}>/</span>
          </Link>
          <button id="vj-prompt" className="vj-prompt" type="button" style={{ flex: 1, maxWidth: 520, display: "flex", alignItems: "center", gap: 12, height: 46, padding: "0 8px 0 18px", background: "rgba(255,255,255,0.72)", border: "1px solid rgba(13,17,22,0.12)", borderRadius: 14, cursor: "text", backdropFilter: "blur(10px)", boxShadow: "0 6px 24px rgba(13,17,22,0.06)", transition: "border-color .25s, box-shadow .25s, transform .25s", fontFamily: PLEX }}>
            <span id="vj-prompt-icon" style={{ color: BLUE, fontWeight: 600, fontSize: 15 }}>&gt;_</span>
            <span id="vj-menu-label" style={{ display: "none", fontSize: 12, fontWeight: 600, letterSpacing: "0.1em", color: "#101317" }}>MENU</span>
            <span id="vj-prompt-ph" style={{ flex: 1, textAlign: "left", fontSize: 13, color: "#6a707a", whiteSpace: "nowrap", overflow: "hidden" }}>
              Search or jump to a section
              <span style={{ borderLeft: `2px solid ${BLUE}`, marginLeft: 2, animation: "vjblink 1.1s steps(1) infinite" }}>&nbsp;</span>
            </span>
            <kbd id="vj-kbd" style={{ fontFamily: PLEX, fontSize: 10, color: "#6a707a", background: "rgba(13,17,22,0.06)", border: "1px solid rgba(13,17,22,0.1)", borderRadius: 6, padding: "3px 7px" }}>⌘K</kbd>
          </button>
          <div id="vj-socials" style={{ display: "flex", gap: 16, alignItems: "center", flexShrink: 0 }}>
            <a className="vj-link" href="https://linkedin.com/in/vatsa-joshi" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" style={{ color: "#101317", display: "inline-flex" }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.55V9h3.57v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z" /></svg>
            </a>
            <a className="vj-link" href="https://github.com/Vatsa10" target="_blank" rel="noopener noreferrer" aria-label="GitHub" style={{ color: "#101317", display: "inline-flex" }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.37.5 0 5.78 0 12.29c0 5.2 3.44 9.6 8.21 11.16.6.11.82-.25.82-.57v-2.02c-3.34.71-4.04-1.6-4.04-1.6-.55-1.36-1.34-1.72-1.34-1.72-1.09-.73.08-.72.08-.72 1.2.08 1.84 1.21 1.84 1.21 1.07 1.79 2.81 1.27 3.5.97.11-.76.42-1.27.76-1.56-2.67-.3-5.47-1.31-5.47-5.83 0-1.29.47-2.34 1.24-3.17-.13-.3-.54-1.52.12-3.16 0 0 1.01-.32 3.3 1.21a11.5 11.5 0 0 1 3-.4c1.02 0 2.05.13 3 .4 2.28-1.53 3.29-1.21 3.29-1.21.66 1.64.25 2.86.12 3.16.77.83 1.24 1.88 1.24 3.17 0 4.53-2.81 5.53-5.49 5.82.43.37.81 1.1.81 2.22v3.29c0 .32.22.69.83.57A12.02 12.02 0 0 0 24 12.29C24 5.78 18.63.5 12 .5z" /></svg>
            </a>
          </div>
        </header>

        {/* ⌘K palette */}
        <div id="vj-palette" style={{ position: "fixed", inset: 0, zIndex: 80, display: "none", alignItems: "flex-start", justifyContent: "center", paddingTop: "14vh", background: "rgba(240,244,250,0.55)", backdropFilter: "blur(8px)" }}>
          <div id="vj-palette-card" style={{ width: "min(600px,92vw)", background: "#ffffff", border: "1px solid rgba(13,17,22,0.1)", borderRadius: 18, boxShadow: "0 30px 90px rgba(13,17,22,0.22)", overflow: "hidden", transform: "translateY(-8px) scale(0.98)", opacity: 0, transition: "transform .28s cubic-bezier(.2,.9,.3,1), opacity .28s" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "16px 20px", borderBottom: "1px solid rgba(13,17,22,0.08)" }}>
              <span style={{ color: BLUE, fontFamily: PLEX, fontWeight: 600, fontSize: 17 }}>&gt;_</span>
              <input id="vj-palette-input" placeholder="Type a section or page — e.g. projects, experience, contact" autoComplete="off" style={{ flex: 1, border: "none", outline: "none", background: "transparent", fontFamily: PLEX, fontSize: 16, color: "#0d1116" }} />
              <kbd style={{ fontFamily: PLEX, fontSize: 10, color: "#6a707a", background: "rgba(13,17,22,0.06)", border: "1px solid rgba(13,17,22,0.1)", borderRadius: 6, padding: "3px 7px" }}>ESC</kbd>
            </div>
            <div id="vj-palette-list" style={{ maxHeight: "52vh", overflowY: "auto", padding: 8 }} />
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 18px", borderTop: "1px solid rgba(13,17,22,0.08)", fontFamily: PLEX, fontSize: 10.5, color: "#7b818b", letterSpacing: "0.06em" }}>
              <span>↑↓ navigate&nbsp;&nbsp;·&nbsp;&nbsp;↵ open</span>
              <span style={{ color: BLUE }}>vatsa · nav-agent</span>
            </div>
          </div>
        </div>

        {/* HERO */}
        <section id="vj-hero" style={{ position: "relative", minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "118px clamp(20px,5vw,72px) 52px", maxWidth: 1440, margin: "0 auto" }}>
          <span data-hero style={{ display: "inline-flex", alignItems: "center", gap: 12, fontFamily: PLEX, fontSize: "clamp(11px,1.1vw,14px)", letterSpacing: "0.16em", color: "#6a707a" }}>
            <span style={{ width: 8, height: 8, borderRadius: "50%", background: BLUE, boxShadow: `0 0 12px ${BLUE}`, animation: "vjblink 2.2s infinite" }} />
            AI / ML ENGINEER — LLM EVALUATION · AGENTIC SYSTEMS
          </span>
          <h1 style={{ position: "absolute", left: 0, right: 0, top: "50%", transform: "translateY(-50%)", margin: 0, textAlign: "center", pointerEvents: "none", fontWeight: 700, lineHeight: 0.82, letterSpacing: "-0.03em", fontSize: "clamp(4rem,17vw,16rem)", textTransform: "uppercase", color: "#0d1116", textShadow: "0 0 40px rgba(255,255,255,0.92), 0 0 14px rgba(255,255,255,0.85)" }}>
            <span data-hero-line style={{ display: "block", overflow: "hidden", paddingBottom: "0.06em" }}><span data-hero-inner style={{ display: "block" }}>Vatsa</span></span>
            <span data-hero-line style={{ display: "block", overflow: "hidden", paddingBottom: "0.06em" }}><span data-hero-inner style={{ display: "block" }}>Joshi</span></span>
          </h1>
          <div data-hero style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: 24 }}>
            <p style={{ margin: 0, maxWidth: "34ch", fontSize: "clamp(15px,1.4vw,19px)", lineHeight: 1.5, color: "#3d434b" }}>
              2+ years shipping production LLM systems — from eval harnesses and red-teaming to retrieval &amp; memory infrastructure.
            </p>
            <span style={{ display: "inline-flex", flexDirection: "column", alignItems: "center", gap: 8, fontFamily: PLEX, fontSize: 11, letterSpacing: "0.18em", color: "#6a707a" }}>
              SCROLL
              <span style={{ width: 1, height: 34, position: "relative", overflow: "hidden", background: "rgba(0,0,0,0.12)" }}>
                <span style={{ position: "absolute", inset: 0, background: BLUE, animation: "vjscroll 1.8s infinite" }} />
              </span>
            </span>
          </div>
        </section>

        <Marquee items={MARQUEE_TECH} />

        {/* ABOUT */}
        <section id="vj-about" style={{ maxWidth: 1440, margin: "0 auto", padding: "clamp(90px,14vh,170px) clamp(20px,5vw,72px)" }}>
          {kicker("01", "WHAT I DO")}
          <h2 data-reveal style={{ margin: "28px 0 0", maxWidth: "20ch", fontWeight: 500, fontSize: "clamp(1.9rem,4.6vw,4rem)", lineHeight: 1.05, letterSpacing: "-0.02em" }}>
            I build agentic AI systems, own LLM evaluation pipelines, and fine-tune models that hold up in <span style={{ color: BLUE }}>production</span>.
          </h2>
          <p data-reveal style={{ margin: "26px 0 0", maxWidth: "52ch", fontSize: "clamp(15px,1.4vw,18px)", lineHeight: 1.6, color: "#565c64" }}>
            Legal AI, health assistants, retrieval &amp; memory infrastructure — end to end.
          </p>
          <div data-reveal-group style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(150px,100%),1fr))", gap: 1, marginTop: "clamp(48px,7vh,90px)", background: "rgba(0,0,0,0.07)", border: "1px solid rgba(0,0,0,0.07)" }}>
            {STATS.map((s) => (
              <div key={s.label} style={{ padding: "clamp(24px,3vw,40px)", background: "rgba(255,255,255,0.58)", backdropFilter: "blur(14px)", WebkitBackdropFilter: "blur(14px)" }}>
                <div style={{ fontWeight: 600, fontSize: "clamp(2.6rem,5vw,4rem)", letterSpacing: "-0.03em", color: BLUE }}>
                  <span data-count={s.n} data-suffix={s.suffix}>0{s.suffix}</span>
                </div>
                <div style={{ marginTop: 10, fontFamily: PLEX, fontSize: 12, letterSpacing: "0.1em", color: "#6a707a" }}>{s.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* FOCUS */}
        <section id="vj-focus" style={{ maxWidth: 1440, margin: "0 auto", padding: "0 clamp(20px,5vw,72px) clamp(90px,14vh,170px)" }}>
          {kicker("02", "FOCUS AREAS")}
          <h2 data-reveal style={{ margin: "28px 0 clamp(44px,6vh,72px)", fontWeight: 500, fontSize: "clamp(1.9rem,4.6vw,4rem)", lineHeight: 1.05, letterSpacing: "-0.02em" }}>Three things I go deep on.</h2>
          <div data-reveal-group style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(280px,100%),1fr))", gap: "clamp(16px,2vw,28px)" }}>
            {FOCUS.map((f) => (
              <article key={f.n} className="vj-card" style={{ border: "1px solid rgba(0,0,0,0.09)", background: "rgba(255,255,255,0.58)", backdropFilter: "blur(14px)", WebkitBackdropFilter: "blur(14px)", padding: "clamp(26px,3vw,40px)", borderRadius: 2, transition: "border-color .3s, transform .3s" }}>
                <span style={{ fontFamily: PLEX, fontSize: 13, color: BLUE }}>{f.n}</span>
                <h3 style={{ margin: "18px 0 14px", fontWeight: 600, fontSize: "clamp(1.4rem,2.2vw,1.9rem)", letterSpacing: "-0.01em" }}>{f.title}</h3>
                <p style={{ margin: 0, fontSize: 15, lineHeight: 1.6, color: "#565c64" }}>{f.desc}</p>
                <div style={{ marginTop: 22, fontFamily: PLEX, fontSize: 11.5, letterSpacing: "0.06em", color: "#7b818b" }}>{f.stack}</div>
              </article>
            ))}
          </div>
        </section>

        <Marquee items={MARQUEE_BAND} reverse blue />

        {/* PIPELINE */}
        <section id="vj-pipeline" style={{ maxWidth: 1440, margin: "0 auto", padding: "clamp(90px,14vh,170px) clamp(20px,5vw,72px)" }}>
          {kicker("03", "HOW THE WORK GETS BUILT")}
          <h2 data-reveal style={{ margin: "28px 0 clamp(44px,6vh,72px)", fontWeight: 500, fontSize: "clamp(1.9rem,4.6vw,4rem)", lineHeight: 1.05, letterSpacing: "-0.02em" }}>From raw data to deployed system.</h2>
          <div style={{ display: "grid", gridTemplateColumns: "clamp(18px,5vw,44px) 1fr", gap: "clamp(20px,3vw,44px)" }}>
            <div style={{ position: "relative", width: 2, justifySelf: "center", background: "rgba(0,0,0,0.09)" }}>
              <div id="vj-pipe-fill" style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "0%", background: BLUE, boxShadow: "0 0 16px rgba(56,189,248,0.6)" }} />
            </div>
            <div data-reveal-group style={{ display: "flex", flexDirection: "column", gap: "clamp(28px,5vh,60px)" }}>
              {PIPELINE.map((p) => (
                <div key={p.tag} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  <span style={{ fontFamily: PLEX, fontSize: 12, color: BLUE, letterSpacing: "0.1em" }}>{p.tag}</span>
                  <h3 style={{ margin: 0, fontWeight: 600, fontSize: "clamp(1.3rem,2.4vw,2rem)" }}>{p.title}</h3>
                  <p style={{ margin: 0, maxWidth: "56ch", fontSize: 15, lineHeight: 1.6, color: "#565c64" }}>{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* RECENT WORK */}
        <section id="vj-work" style={{ maxWidth: 1440, margin: "0 auto", padding: "0 clamp(20px,5vw,72px) clamp(90px,14vh,170px)" }}>
          {kicker("04", "MOST RECENT WORK")}
          <div data-reveal style={{ marginTop: 32, border: "1px solid rgba(0,0,0,0.09)", background: "rgba(255,255,255,0.58)", backdropFilter: "blur(14px)", WebkitBackdropFilter: "blur(14px)", padding: "clamp(28px,4vw,60px)", borderRadius: 2 }}>
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 16, alignItems: "baseline" }}>
              <h3 style={{ margin: 0, fontWeight: 600, fontSize: "clamp(1.9rem,4vw,3.4rem)", letterSpacing: "-0.02em" }}>Public Health Assistant</h3>
              <span style={{ fontFamily: PLEX, fontSize: 12, letterSpacing: "0.08em", color: BLUE }}>LIVE ON AWS</span>
            </div>
            <div style={{ marginTop: 14, fontFamily: PLEX, fontSize: 12.5, letterSpacing: "0.06em", color: "#6a707a" }}>@ ARIZONA STATE UNIVERSITY · JUN 2024 — PRESENT · RESEARCH COLLABORATION</div>
            <p style={{ margin: "26px 0 0", maxWidth: "70ch", fontSize: "clamp(15px,1.4vw,17px)", lineHeight: 1.65, color: "#3d434b" }}>
              An evidence-grounded health assistant built with Dr. Mohan Tanirru (ASU). I fine-tuned open-source LLMs with <strong style={{ color: "#101317", fontWeight: 600 }}>LoRA/QLoRA</strong> and used frontier models to judge on clinical-dialogue data, own the <strong style={{ color: "#101317", fontWeight: 600 }}>evaluation pipeline</strong> — groundedness scoring, hallucination detection, regression gates — and red-team it against OWASP LLM Top 10, with automatic clinician-referral escalation on high-risk queries.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 30 }}>
              {WORK_TAGS.map((t) => (
                <span key={t} style={{ fontFamily: PLEX, fontSize: 11.5, letterSpacing: "0.04em", color: "#3a3f47", border: "1px solid rgba(0,0,0,0.14)", borderRadius: 999, padding: "7px 14px" }}>{t}</span>
              ))}
            </div>
            <Link className="vj-link" href="/experience" style={{ display: "inline-flex", alignItems: "center", gap: 8, marginTop: 34, fontFamily: PLEX, fontSize: 13, letterSpacing: "0.06em", color: BLUE, textDecoration: "none" }}>FULL EXPERIENCE →</Link>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="vj-projects" style={{ maxWidth: 1440, margin: "0 auto", padding: "0 clamp(20px,5vw,72px) clamp(90px,14vh,170px)" }}>
          <div data-reveal style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: 20 }}>
            <div>
              <span style={{ fontFamily: PLEX, fontSize: 13, letterSpacing: "0.14em", color: "#6a707a" }}><span style={{ color: BLUE }}>( 05 )</span> — SELECTED WORK</span>
              <h2 style={{ margin: "22px 0 0", fontWeight: 500, fontSize: "clamp(1.9rem,4.6vw,4rem)", lineHeight: 1.05, letterSpacing: "-0.02em" }}>A few favourites.</h2>
            </div>
            <Link className="vj-link" href="/projects" style={{ fontFamily: PLEX, fontSize: 13, letterSpacing: "0.06em", color: BLUE, textDecoration: "none" }}>ALL PROJECTS →</Link>
          </div>
          <div data-reveal-group style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(280px,100%),1fr))", gap: 1, marginTop: "clamp(40px,6vh,72px)", background: "rgba(0,0,0,0.08)", border: "1px solid rgba(0,0,0,0.08)" }}>
            {PROJECTS.map((p) => (
              <Link key={p.title} className="vj-proj" href="/projects" style={{ display: "flex", flexDirection: "column", gap: 16, padding: "clamp(26px,3vw,40px)", background: "rgba(255,255,255,0.58)", backdropFilter: "blur(14px)", WebkitBackdropFilter: "blur(14px)", minHeight: 280, transition: "background .3s", color: "#101317", textDecoration: "none" }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontFamily: PLEX, fontSize: 12, color: "#6a707a", letterSpacing: "0.08em" }}><span>{p.meta}</span><span>↗</span></div>
                <h3 style={{ margin: "auto 0 0", fontWeight: 600, fontSize: "clamp(1.5rem,2.4vw,2.1rem)", letterSpacing: "-0.01em" }}>{p.title}</h3>
                <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.55, color: "#565c64" }}>{p.desc}</p>
                <div style={{ fontFamily: PLEX, fontSize: 11, letterSpacing: "0.06em", color: "#7b818b" }}>{p.stack}</div>
              </Link>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section id="vj-cta" style={{ maxWidth: 1440, margin: "0 auto", padding: "clamp(70px,10vh,130px) clamp(20px,5vw,72px) clamp(60px,8vh,100px)" }}>
          {kicker("06", "LET'S BUILD")}
          <h2 data-reveal style={{ margin: "28px 0 0", fontWeight: 700, fontSize: "clamp(3rem,12vw,10rem)", lineHeight: 0.9, letterSpacing: "-0.03em", textTransform: "uppercase" }}>
            Let&apos;s<br />
            <span style={{ color: "transparent", WebkitTextStroke: `clamp(1px,0.3vw,3px) ${BLUE}` }}>build</span>
          </h2>
          <Link data-reveal className="vj-cta-btn" href="/contact" style={{ display: "inline-flex", alignItems: "center", gap: 12, marginTop: "clamp(40px,6vh,64px)", background: BLUE, color: "#ffffff", fontFamily: PLEX, fontWeight: 600, fontSize: "clamp(14px,1.4vw,16px)", letterSpacing: "0.04em", padding: "18px 30px", borderRadius: 2, transition: "transform .25s, box-shadow .25s", textDecoration: "none" }}>
            GET IN TOUCH ↗
          </Link>
        </section>

        <footer style={{ borderTop: "1px solid rgba(0,0,0,0.08)", maxWidth: 1440, margin: "0 auto", padding: "36px clamp(20px,5vw,72px)", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 16, fontFamily: PLEX, fontSize: 12, letterSpacing: "0.06em", color: "#6a707a" }}>
          <span>VATSA JOSHI — AI / ML ENGINEER · BENGALURU</span>
          <div style={{ display: "flex", gap: 22 }}>
            <a className="vj-link" href="https://linkedin.com/in/vatsa-joshi" target="_blank" rel="noopener noreferrer" style={{ color: "#6a707a", textDecoration: "none" }}>LINKEDIN</a>
            <a className="vj-link" href="https://github.com/Vatsa10" target="_blank" rel="noopener noreferrer" style={{ color: "#6a707a", textDecoration: "none" }}>GITHUB</a>
          </div>
          <span>© 2026</span>
        </footer>
      </div>
    </div>
  );
}
