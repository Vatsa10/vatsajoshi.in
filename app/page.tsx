import Link from "next/link";
import Chip3D from "@/components/chip3d";
import Lab3D from "@/components/lab3d-loader";

/* THE LAB — the room is the page. Every section is a station on the camera
   walk; copy sits in a left column over a scrim, the room owns the right. */

const BLUE = "#4f7cff";
const BONE = "#e9ebef";
const MUTE = "#8b93a3";
const DIM = "#5d6675";
const MONO = "var(--font-plex), monospace";

const STATS = [
  { n: "2", suffix: "+", label: "years shipping LLM systems" },
  { n: "25", suffix: "×", label: "cheaper legal-NER extraction" },
  { n: "96", suffix: "%", label: "document-level zero-failure" },
  { n: "4", suffix: "M", label: "row ground-truth eval set" },
];

const FOCUS = [
  { n: "01", led: "routing", title: "Agents & retrieval", desc: "Multi-agent orchestration, tool-calling and routing — with RAG, GraphRAG and memory infrastructure owned end to end.", stack: "LangGraph · CrewAI · GraphRAG · Qdrant" },
  { n: "02", led: "training", title: "Fine-tuning & training", desc: "LoRA / QLoRA and DeepSpeed ZeRO distributed runs — embeddings, rerankers and low-resource translation.", stack: "LoRA / QLoRA · Unsloth · DeepSpeed" },
  { n: "03", led: "gated", title: "Evaluation & AI security", desc: "Eval harnesses, golden sets and LLM-as-judge scoring — red-teaming, prompt-injection testing, OWASP LLM Top 10.", stack: "LLM-as-judge · red-team · OWASP" },
];

const PIPELINE = [
  { tag: "01 — ingest", title: "Ingest & ground", desc: "Parse corpora, OCR and structure into DB/CSV-grounded sources.", log: "$ ingest --ocr --ground db,csv    ✓ 8.0M judgments" },
  { tag: "02 — train", title: "Train & fine-tune", desc: "LoRA / QLoRA adaptation, DeepSpeed ZeRO runs and dataset curation.", log: "$ train --lora r=16 --zero 3       ✓ loss 0.41 → 0.18" },
  { tag: "03 — orchestrate", title: "Orchestrate", desc: "Wire agents, tools and routing into a reliable workflow.", log: "$ route --agents 42 --tools mcp    ✓ p95 1.2s" },
  { tag: "04 — ship", title: "Ship & harden", desc: "Eval harnesses, red-teaming and regression gates before every deploy.", log: "$ gate --golden 4M --redteam       ✓ 96% zero-fail · PASS" },
];

const PROJECTS = [
  { meta: "01 / agents", title: "AutoSteer", desc: "Multi-agent orchestration routing each request to the right specialist — 42 agents, config-driven.", stack: "Python · multi-agent · YAML", repo: "AutoSteer" },
  { meta: "02 / rag", title: "ChemRAG", desc: "Compliance agent with hybrid RAG, grounding guardrails and LLM-as-judge evaluation.", stack: "RAG · LiteLLM · Langfuse", repo: "ChemRAG" },
  { meta: "03 / tooling", title: "claude-multimodel", desc: "Swap LLM providers inside Claude Code — a published npm package, global install.", stack: "TypeScript · npm · CLI", repo: "claude-multimodel" },
  { meta: "04 / fine-tune", title: "Hindi2Guj-Qwen3.5", desc: "Full fine-tune of Qwen for Hindi → Gujarati on a curated parallel corpus.", stack: "Qwen · DeepSpeed · BLEU", repo: "Hindi2Guj-Qwen3.5" },
  { meta: "05 / systems", title: "RustCrew", desc: "Agent crews in Rust — typed tool schemas, async runtime, zero-copy message passing.", stack: "Rust · Tokio · Serde", repo: "RustCrew" },
  { meta: "06 / routing", title: "fn-gemma", desc: "Hybrid function-calling router on Gemma — local-first tool selection with a cloud fallback.", stack: "Gemma · function-calling", repo: "fn-gemma" },
];

const WORK_TAGS = ["LoRA / QLoRA fine-tunes", "groundedness evals · regression gates", "red-teaming · OWASP LLM Top 10", "retrieval & memory architecture", "quantized GPU inference · AWS"];

const Kicker = ({ n, text }: { n: string; text: string }) => (
  <span data-reveal className="st-kicker"><span style={{ color: BLUE }}>{n}</span>&nbsp;—&nbsp;{text}</span>
);
const Words = ({ text }: { text: string }) => (
  <h2 data-words aria-label={text} className="st-h">
    {text.split(" ").map((w, i) => (
      <span key={i} className="wm" aria-hidden="true"><span className="w">{w}</span>{" "}</span>
    ))}
  </h2>
);

export default function Home() {
  return (
    <div style={{ background: "transparent", color: BONE, position: "relative" }}>
      <Chip3D />
      <Lab3D />
      {/* boot screen — covers the first frames while the room compiles; removed by chip3d on vj:ready */}
      <div id="vj-boot" role="status" aria-live="polite">
        <div className="vj-boot-mark">VJ<span style={{ color: BLUE }}>/</span></div>
        <div className="vj-boot-track"><div id="vj-boot-bar" className="vj-boot-bar" /></div>
        <div id="vj-boot-lbl" className="vj-boot-lbl">loading the lab</div>
      </div>

      {/* HUD — the room's readout, docked bottom-right, under the content layer */}
      <div id="vj-hud" style={{ position: "fixed", top: "50%", right: "clamp(16px,4vw,56px)", transform: "translateY(-50%)", zIndex: 1, width: "min(220px,36vw)", fontFamily: MONO, pointerEvents: "none", opacity: 0.45 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 10, letterSpacing: "0.16em", color: "#8b919b" }}>
          <span style={{ width: 6, height: 6, borderRadius: "50%", background: BLUE, boxShadow: `0 0 8px ${BLUE}`, animation: "vjblink 1.4s infinite" }} />
          NPU · LIVE
        </div>
        <div id="vj-hud-op" style={{ fontSize: "clamp(14px,1.3vw,17px)", fontWeight: 500, color: BLUE, marginTop: 8, letterSpacing: "0.02em" }}>INIT</div>
        <div id="vj-hud-sub" style={{ fontSize: 10.5, color: "#7b818b", marginTop: 3, letterSpacing: "0.04em" }}>booting inference core</div>
        <div id="vj-hud-bits" style={{ fontSize: 10.5, color: "#5b83c9", marginTop: 12, wordBreak: "break-all", lineHeight: 1.6, height: "4.8em", overflow: "hidden" }} />
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 9, letterSpacing: "0.1em", color: "#8b919b", marginTop: 10 }}>
          <span>LAYER ACT.</span>
          <span id="vj-hud-tps">0 tok/s</span>
        </div>
        <div id="vj-hud-bars" style={{ display: "flex", gap: 3, marginTop: 5, alignItems: "flex-end", height: 30, borderBottom: "1px solid rgba(255,255,255,0.1)" }} />
      </div>

      {/* content above the HUD; pointer events pass through to the room except on real controls */}
      <div style={{ position: "relative", zIndex: 2, pointerEvents: "none" }}>
        <header style={{ pointerEvents: "auto", position: "fixed", top: 0, left: 0, right: 0, zIndex: 50, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 20, padding: "18px clamp(16px,4vw,48px)" }}>
          <Link href="/" style={{ fontFamily: MONO, fontWeight: 500, fontSize: 15, letterSpacing: "0.04em", flexShrink: 0, color: "#ffffff", textDecoration: "none" }}>
            VJ<span style={{ color: BLUE }}>/</span>
          </Link>
          <button id="vj-prompt" className="vj-prompt" type="button" style={{ flex: 1, maxWidth: 520, display: "flex", alignItems: "center", gap: 12, height: 44, padding: "0 8px 0 16px", background: "rgba(10,12,17,0.66)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 12, cursor: "text", backdropFilter: "blur(14px)", boxShadow: "0 10px 30px rgba(0,0,0,0.35)", transition: "border-color .25s, transform .25s", fontFamily: MONO, color: BONE }}>
            <span id="vj-prompt-icon" style={{ color: BLUE, fontWeight: 500, fontSize: 14 }}>&gt;_</span>
            <span id="vj-menu-label" style={{ display: "none", fontSize: 12, fontWeight: 500, letterSpacing: "0.1em", color: BONE }}>MENU</span>
            <span id="vj-prompt-ph" style={{ flex: 1, textAlign: "left", fontSize: 12.5, color: MUTE, whiteSpace: "nowrap", overflow: "hidden" }}>
              Search or jump to a section
              <span style={{ borderLeft: `2px solid ${BLUE}`, marginLeft: 2, animation: "vjblink 1.1s steps(1) infinite" }}>&nbsp;</span>
            </span>
            <kbd id="vj-kbd" style={{ fontFamily: MONO, fontSize: 10, color: MUTE, background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 6, padding: "3px 7px" }}>⌘K</kbd>
          </button>
          <div id="vj-socials" style={{ display: "flex", gap: 16, alignItems: "center", flexShrink: 0 }}>
            <a className="vj-link" href="https://linkedin.com/in/vatsa-joshi" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" style={{ color: "#ffffff", display: "inline-flex" }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.55V9h3.57v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z" /></svg>
            </a>
            <a className="vj-link" href="https://github.com/Vatsa10" target="_blank" rel="noopener noreferrer" aria-label="GitHub" style={{ color: "#ffffff", display: "inline-flex" }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.37.5 0 5.78 0 12.29c0 5.2 3.44 9.6 8.21 11.16.6.11.82-.25.82-.57v-2.02c-3.34.71-4.04-1.6-4.04-1.6-.55-1.36-1.34-1.72-1.34-1.72-1.09-.73.08-.72.08-.72 1.2.08 1.84 1.21 1.84 1.21 1.07 1.79 2.81 1.27 3.5.97.11-.76.42-1.27.76-1.56-2.67-.3-5.47-1.31-5.47-5.83 0-1.29.47-2.34 1.24-3.17-.13-.3-.54-1.52.12-3.16 0 0 1.01-.32 3.3 1.21a11.5 11.5 0 0 1 3-.4c1.02 0 2.05.13 3 .4 2.28-1.53 3.29-1.21 3.29-1.21.66 1.64.25 2.86.12 3.16.77.83 1.24 1.88 1.24 3.17 0 4.53-2.81 5.53-5.49 5.82.43.37.81 1.1.81 2.22v3.29c0 .32.22.69.83.57A12.02 12.02 0 0 0 24 12.29C24 5.78 18.63.5 12 .5z" /></svg>
            </a>
          </div>
        </header>

        {/* ⌘K palette */}
        <div id="vj-palette" style={{ pointerEvents: "auto", position: "fixed", inset: 0, zIndex: 80, display: "none", alignItems: "flex-start", justifyContent: "center", paddingTop: "14vh", background: "rgba(6,8,12,0.6)", backdropFilter: "blur(10px)" }}>
          <div id="vj-palette-card" style={{ width: "min(600px,92vw)", background: "#ffffff", border: "1px solid rgba(13,17,22,0.1)", borderRadius: 16, boxShadow: "0 30px 90px rgba(0,0,0,0.5)", overflow: "hidden", transform: "translateY(-8px) scale(0.98)", opacity: 0, transition: "transform .28s cubic-bezier(.2,.9,.3,1), opacity .28s" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "16px 20px", borderBottom: "1px solid rgba(13,17,22,0.08)" }}>
              <span style={{ color: "#1d4ed8", fontFamily: MONO, fontWeight: 500, fontSize: 16 }}>&gt;_</span>
              <input id="vj-palette-input" placeholder="Type a section or page — e.g. projects, experience, contact" autoComplete="off" style={{ flex: 1, border: "none", outline: "none", background: "transparent", fontFamily: MONO, fontSize: 15, color: "#0d1116" }} />
              <kbd style={{ fontFamily: MONO, fontSize: 10, color: "#6a707a", background: "rgba(13,17,22,0.06)", border: "1px solid rgba(13,17,22,0.1)", borderRadius: 6, padding: "3px 7px" }}>ESC</kbd>
            </div>
            <div id="vj-palette-list" style={{ maxHeight: "52vh", overflowY: "auto", padding: 8 }} />
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 18px", borderTop: "1px solid rgba(13,17,22,0.08)", fontFamily: MONO, fontSize: 10.5, color: "#7b818b", letterSpacing: "0.06em" }}>
              <span>↑↓ navigate&nbsp;&nbsp;·&nbsp;&nbsp;↵ open</span>
              <span style={{ color: "#1d4ed8" }}>vatsa · nav-agent</span>
            </div>
          </div>
        </div>

        {/* 00 · GATE — copy over the lobby */}
        <section id="vj-hero" className="st st-hero">
          <span data-hero className="st-kicker" style={{ color: "rgba(255,255,255,0.7)" }}>
            <span className="st-dot" />AI / ML engineer — LLM evaluation · agentic systems
          </span>
          <h1 data-hero className="st-name">
            <span data-hero-line style={{ display: "block", overflow: "hidden", paddingBottom: "0.08em" }}><span data-hero-inner style={{ display: "block" }}>Vatsa Joshi</span></span>
          </h1>
          <div data-hero className="st-hero-foot">
            <p className="st-lead" style={{ color: "rgba(255,255,255,0.78)", margin: 0 }}>Two years shipping production LLM systems — eval harnesses, red-teaming, retrieval and memory infrastructure.</p>
            <span className="st-scroll">scroll<span className="st-scroll-line"><span /></span></span>
          </div>
        </section>

        <div className="vj-page">
          <div className="vj-rules" aria-hidden="true"><i /><i /><i /><i /><i /><i /></div>

          {/* 01 · BOARD */}
          <section id="vj-about" className="st">
            <div className="st-col">
              <Kicker n="01" text="what I do" />
              <Words text="I build agentic systems and the evals that keep them honest." />
              <p data-reveal className="st-lead">Legal AI, health assistants, retrieval and memory infrastructure — owned end to end, measured before they ship.</p>
              <div data-reveal-group className="st-stats">
                {STATS.map((s) => (
                  <div key={s.label} className="st-stat">
                    <div className="st-stat-n"><span data-count={s.n} data-suffix={s.suffix}>0{s.suffix}</span></div>
                    <div className="st-stat-l">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 02 · RACKS */}
          <section id="vj-focus" className="st">
            <div className="st-col">
              <Kicker n="02" text="focus" />
              <Words text="Three things I go deep on." />
              <div data-reveal-group className="st-racks">
                {FOCUS.map((f, i) => (
                  <article key={f.n} className="st-rack" data-rack={i}>
                    <div className="st-rack-top"><span className="st-led" />{f.led}<span style={{ marginLeft: "auto", color: BLUE }}>{f.n}</span></div>
                    <h3>{f.title}</h3>
                    <p>{f.desc}</p>
                    <div className="st-rack-stack">{f.stack}</div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* 03 · DESK */}
          <section id="vj-pipeline" className="st st-tall">
            <div className="st-col">
              <Kicker n="03" text="how the work gets built" />
              <Words text="From raw data to deployed system." />
              <div className="st-pipe">
                <div className="st-pipe-rail"><div id="vj-pipe-fill" /></div>
                <div data-reveal-group className="st-steps">
                  {PIPELINE.map((p) => (
                    <div key={p.tag} className="st-step">
                      <span className="st-step-tag">{p.tag}</span>
                      <h3>{p.title}</h3>
                      <p>{p.desc}</p>
                      <code className="st-log">{p.log}</code>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* 04 · MONITOR */}
          <section id="vj-work" className="st">
            <div className="st-col">
              <Kicker n="04" text="most recent" />
              <Words text="Public Health Assistant." />
              <p data-reveal className="st-meta"><span className="st-live" />live on AWS · Arizona State University · Jun 2024 — present</p>
              <p data-reveal className="st-lead">
                An evidence-grounded health assistant built with Dr. Mohan Tanirru. I fine-tuned open-source LLMs with <strong>LoRA/QLoRA</strong>, own the <strong>evaluation pipeline</strong> — groundedness scoring, hallucination detection, regression gates — and red-team it against OWASP LLM Top 10, with automatic clinician-referral escalation on high-risk queries.
              </p>
              <div data-reveal-group className="st-tags">
                {WORK_TAGS.map((t) => (<span key={t} className="st-tag">{t}</span>))}
              </div>
              <Link data-reveal className="vj-link st-more" href="/experience">Full experience →</Link>
            </div>
          </section>

          {/* 05 · WINDOW */}
          <section id="vj-projects" className="st st-wide">
            <div className="st-col st-col-wide">
              <div data-reveal className="st-row">
                <div><Kicker n="05" text="selected work" /><Words text="A few favourites." /></div>
                <Link className="vj-link st-more" href="/projects">All 93 repos →</Link>
              </div>
              <div data-reveal-group className="st-tiles">
                {PROJECTS.map((p) => (
                  <a key={p.title} className="st-tile" href={`https://github.com/Vatsa10/${p.repo}`} target="_blank" rel="noopener noreferrer">
                    <div className="st-tile-top"><span>{p.meta}</span><span>↗</span></div>
                    <h3>{p.title}</h3>
                    <p>{p.desc}</p>
                    <div className="st-tile-stack">{p.stack}</div>
                  </a>
                ))}
              </div>
            </div>
          </section>

          {/* 06 · NEON */}
          <section id="vj-cta" className="st st-last">
            <div className="st-col">
              <Kicker n="06" text="let's build" />
              <Words text="Let's build something that holds up." />
              <div data-reveal className="st-cta-row">
                <Link className="st-btn" href="/contact">Get in touch ↗</Link>
                <a className="st-ghost" href="mailto:vatsajoshi2@gmail.com">vatsajoshi2@gmail.com</a>
              </div>
            </div>
            <footer className="st-foot">
              <span>Vatsa Joshi — AI / ML engineer · Bengaluru</span>
              <div style={{ display: "flex", gap: 22 }}>
                <Link className="vj-link" href="/about" style={{ color: DIM, textDecoration: "none" }}>About</Link>
                <Link className="vj-link" href="/blog" style={{ color: DIM, textDecoration: "none" }}>Blog</Link>
                <a className="vj-link" href="https://linkedin.com/in/vatsa-joshi" target="_blank" rel="noopener noreferrer" style={{ color: DIM, textDecoration: "none" }}>LinkedIn</a>
                <a className="vj-link" href="https://github.com/Vatsa10" target="_blank" rel="noopener noreferrer" style={{ color: DIM, textDecoration: "none" }}>GitHub</a>
              </div>
              <span>© 2026</span>
            </footer>
          </section>
        </div>
      </div>
    </div>
  );
}
