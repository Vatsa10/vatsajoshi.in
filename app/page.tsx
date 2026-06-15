"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, useReducedMotion, useMotionValue, useSpring } from "motion/react";
import { PROJECTS, FEATURED_PROJECTS, MARQUEE_TECH, EXPERIENCES } from "@/lib/data";
import ScrollReveal from "@/components/ScrollReveal";
import StickyStack from "@/components/StickyStack";
import HorizontalPan from "@/components/HorizontalPan";

gsap.registerPlugin(ScrollTrigger);

/* ── Animated Counter ── */
function AnimatedCount({ target, suffix = "", duration = 2, delay = 0 }: {
  target: number;
  suffix?: string;
  duration?: number;
  delay?: number;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const started = useRef(false);

  useEffect(() => {
    if (reduce) { setCount(target); return; }
    const el = ref.current;
    if (!el || started.current) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          setTimeout(() => {
            let start = 0;
            const step = target / (duration * 60);
            const timer = setInterval(() => {
              start += step;
              if (start >= target) { setCount(target); clearInterval(timer); }
              else { setCount(Math.floor(start)); }
            }, 1000 / 60);
          }, delay * 1000);
          obs.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [target, duration, delay, reduce]);

  return (
    <span ref={ref} className="counter-val">
      {reduce ? target : count}{suffix}
    </span>
  );
}

/* ── Magnetic Button ── */
function MagneticBtn({ children, href, className = "", style }: {
  children: React.ReactNode;
  href: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 250, damping: 18 });
  const springY = useSpring(y, { stiffness: 250, damping: 18 });
  const reduce = useReducedMotion();

  const onMove = useCallback((e: React.MouseEvent) => {
    if (reduce) return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    x.set((e.clientX - cx) * 0.35);
    y.set((e.clientY - cy) * 0.35);
  }, [reduce, x, y]);

  const onLeave = useCallback(() => {
    x.set(0);
    y.set(0);
  }, [x, y]);

  return (
    <motion.a
      ref={ref}
      href={href}
      className={`${className} no-line`}
      style={{ x: springX, y: springY, ...style }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      {children}
    </motion.a>
  );
}

/* ── Parallax Hero Shapes ── */
function HeroShapes() {
  return (
    <div className="hero-shapes" aria-hidden="true">
      <div className="hero-shape hero-shape-anim float" style={{
        width: 200, height: 200, left: "6%", top: "18%", transform: "rotate(12deg)",
        animationDelay: "0s",
      }} />
      <div className="hero-shape hero-shape-anim float" style={{
        width: 120, height: 120, right: "10%", bottom: "22%", transform: "rotate(38deg)",
        borderColor: "var(--accent)", animationDelay: "1.5s",
      }} />
      <div className="hero-shape hero-shape-anim float" style={{
        width: 70, height: 240, right: "22%", top: "12%", transform: "rotate(5deg)",
        animationDelay: "3s",
      }} />
      <div className="hero-shape hero-shape-anim float" style={{
        width: 140, height: 140, left: "18%", bottom: "15%", transform: "rotate(55deg)",
        borderColor: "var(--accent)", opacity: 0.04, animationDelay: "4.5s",
      }} />
      <div className="hero-shape hero-shape-anim" style={{
        width: 90, height: 90, left: "55%", top: "35%", transform: "rotate(22deg)",
        borderColor: "var(--accent)", opacity: 0.05,
      }} />
      <div className="hero-shape hero-shape-anim" style={{
        width: 50, height: 50, right: "35%", bottom: "40%", transform: "rotate(70deg)",
        opacity: 0.08,
      }} />
    </div>
  );
}

/* ── Hero Entry ── */
function HeroEntry({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 56 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

/* ── Stack Project Card ── */
function StackProjectCard({ project, index }: { project: typeof PROJECTS[0]; index: number }) {
  return (
    <div className="stack-card-inner">
      <span className="stack-num">[{String(index + 1).padStart(2, "0")}]</span>
      <div className="project-card-cat" style={{ marginBottom: 14 }}>{project.cat}</div>
      <h2 className="stack-card-title">{project.title}</h2>
      <p className="stack-card-desc">{project.desc}</p>
      <div className="stack-card-chips">
        {project.chips.map((c) => (
          <span key={c} className="chip">{c}</span>
        ))}
      </div>
      <a href={project.href} target="_blank" rel="noopener"
        className="project-card-link no-line"
        style={{ marginTop: 24, display: "inline-block", fontSize: "0.6875rem" }}>
        [ VIEW ON GITHUB ]
      </a>
    </div>
  );
}

/* ── Tech Pan Slides ── */
const TECH_SLIDES = [
  { cat: "LLM & Agents", glyph: "◇", items: "LangChain · LangGraph · CrewAI · RAG · CAG · LoRA · QLoRA · FAISS · Groq · MCP · FastMCP" },
  { cat: "Deep Learning", glyph: "◎", items: "PyTorch · TensorFlow · Keras · Scikit-learn · HuggingFace · Unsloth · Transformers · Diffusers · DeepSpeed · ZeRO" },
  { cat: "Computer Vision", glyph: "◈", items: "OpenCV · YOLO · SSD · PaddleOCR · EfficientNet · Bi-LSTM · Deepfake Detection · Image Classification" },
  { cat: "Backend & Cloud", glyph: "⬡", items: "FastAPI · NestJS · Node.js · Docker · AWS · PostgreSQL · MongoDB · Elasticsearch · Qdrant · Redis · Inngest" },
  { cat: "Systems & Languages", glyph: "▣", items: "Rust · Python · TypeScript · JavaScript · ANN · Vector Quantization · Offline-First · WASM" },
];

/* ── Bento data viz bars ── */
function DataVizBars() {
  const bars = [
    { h: 85, cls: "" },
    { h: 65, cls: "accent" },
    { h: 92, cls: "" },
    { h: 45, cls: "muted" },
    { h: 72, cls: "accent" },
    { h: 58, cls: "" },
    { h: 88, cls: "" },
    { h: 38, cls: "light" },
  ];
  return (
    <div className="data-bars">
      {bars.map((b, i) => (
        <div key={i} className={`data-bar ${b.cls}`} style={{ height: `${b.h}%` }} />
      ))}
    </div>
  );
}

export default function HomePage() {
  const featured = PROJECTS.filter((p) => FEATURED_PROJECTS.includes(p.title));
  const doubled = [...MARQUEE_TECH, ...MARQUEE_TECH];

  return (
    <>
      {/* ═══════════ HERO — parallax shapes + staggered entry ═══════════ */}
      <section className="hero" style={{ borderBottom: "var(--border-w) solid var(--ink)", paddingTop: 120, paddingBottom: 100 }}>
        <HeroShapes />
        <div className="hero-inner">
          <HeroEntry delay={0}>
            <div className="hero-eyebrow">
              <span className="hero-eyebrow-dot" />
              AI / ML ENGINEER — BENGALURU, INDIA
            </div>
          </HeroEntry>

          <HeroEntry delay={0.15}>
            <h1 className="hero-title">
              I BUILD
              <br />
              <em>AI AGENTS</em>
              <br />
              & LLM SYSTEMS.
            </h1>
          </HeroEntry>

          <HeroEntry delay={0.3}>
            <p className="hero-sub">
              Production LLM pipelines, multi-agent orchestration, and
              deep-learning models — built to scale, shipped to production,
              and published in IEEE.
            </p>
          </HeroEntry>

          <HeroEntry delay={0.45}>
            <div className="hero-actions">
              <MagneticBtn href="#work" className="btn btn-primary">
                [ VIEW WORK ]
              </MagneticBtn>
              <MagneticBtn href="/about#contact" className="btn">
                [ GET IN TOUCH ]
              </MagneticBtn>
            </div>
          </HeroEntry>
        </div>

        <div className="hero-bracket">
          <span>[ B.TECH CSE · GRADUATED 2026 ]</span>
          <span>[ 20+ PROJECTS · 4 ROLES ]</span>
          <span>[ IEEE PUBLISHED ]</span>
        </div>
      </section>

      {/* ═══════════ BENTO: Stats + Graphics ═══════════ */}
      <section>
        <div className="bento">
          {/* Cell 1: Huge stat with counter */}
          <div className="bento-cell col-span-2 row-span-2" style={{ padding: 56 }}>
            <ScrollReveal>
              <div className="bento-stat" style={{ fontSize: "clamp(4.5rem, 12vw, 9rem)", color: "var(--accent)" }}>
                <AnimatedCount target={20} suffix="+" />
              </div>
              <div className="bento-label" style={{ fontSize: "0.75rem", marginTop: 8 }}>
                Production Projects
              </div>
              <p className="bento-text" style={{ marginTop: 20, maxWidth: 420, fontSize: "0.8125rem" }}>
                From Rust transformers to multi-agent orchestration, on-device
                AI routers to voice-first assistants — every project built,
                tested, and deployed.
              </p>
              <div style={{ marginTop: 24 }}>
                <div className="progress-bar" style={{ width: "100%" }}>
                  <div className="progress-bar-fill" style={{ width: "80%" }} />
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Cell 2: Geometric block visual */}
          <div className="bento-cell col-span-2 pattern-dots">
            <ScrollReveal direction="right">
              <div className="bento-visual" style={{ flexDirection: "column", gap: 16 }}>
                <div className="bento-geo" style={{ maxWidth: 160 }}>
                  {Array.from({ length: 16 }).map((_, i) => (
                    <div key={i} className={`bento-geo-sq${i === 0 || i === 5 || i === 10 || i === 15 ? " accent"
                        : i === 3 || i === 12 ? " alert"
                          : i % 3 === 0 ? " light"
                            : ""
                      }`} />
                  ))}
                </div>
                <div className="bracket-block" style={{ textAlign: "center" }}>
                  [ SYSTEMS · AGENTS · MODELS ]
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Cell 3: Deconstructed stats */}
          <div className="bento-cell">
            <ScrollReveal delay={0.1}>
              <div className="bento-stat" style={{ color: "var(--accent)", fontSize: "clamp(2rem, 4vw, 3rem)" }}>
                <AnimatedCount target={98} suffix="%" delay={0.3} />
              </div>
              <div className="bento-label">Document Zero-Failure</div>
              <p className="bento-text" style={{ marginTop: 6 }}>
                Across 40-lakh test rows at BharatLaw.ai.
              </p>
            </ScrollReveal>
          </div>

          {/* Cell 4: Scale stat */}
          <div className="bento-cell">
            <ScrollReveal delay={0.2}>
              <div className="bento-stat">
                <AnimatedCount target={25} suffix="×" delay={0.5} />
              </div>
              <div className="bento-label">Cost Reduction</div>
              <p className="bento-text" style={{ marginTop: 6 }}>
                NER extraction at 80-lakh corpus scale.
              </p>
            </ScrollReveal>
          </div>

          {/* Cell 5: IEEE stat in ink */}
          <div className="bento-cell ink">
            <ScrollReveal delay={0.1} direction="up">
              <div className="bento-stat" style={{ color: "var(--paper)", fontSize: "clamp(2rem, 3vw, 2.5rem)" }}>
                <AnimatedCount target={3} delay={0.7} />
              </div>
              <div className="bento-label" style={{ color: "var(--paper-muted)" }}>
                Publications
              </div>
              <p className="bento-text" style={{ color: "var(--paper-muted)", marginTop: 6 }}>
                IEEE Xplore + 2 ResearchGate papers.
              </p>
            </ScrollReveal>
          </div>

          {/* Cell 6: Data viz bars */}
          <div className="bento-cell">
            <ScrollReveal delay={0.2} direction="right">
              <div className="bento-label" style={{ marginBottom: 12 }}>Throughput Metrics</div>
              <DataVizBars />
            </ScrollReveal>
          </div>

          {/* Cell 7: 4 teams + circuit pattern */}
          <div className="bento-cell pattern-circuit">
            <ScrollReveal delay={0.3}>
              <div className="bento-stat" style={{ fontSize: "clamp(1.5rem, 2.5vw, 2rem)", color: "var(--ink)" }}>
                4 TEAMS
              </div>
              <div className="bento-label" style={{ color: "var(--ink)" }}>Engineering Roles</div>
              <p className="bento-text" style={{ marginTop: 6, color: "var(--ink)" }}>
                Promact · Prodigal AI · Hiraeth Tech · Sparks To Ideas
              </p>
            </ScrollReveal>
          </div>

          {/* Cell 8: Speed lines + graduation */}
          <div className="bento-cell pattern-speed">
            <ScrollReveal delay={0.2} direction="left">
              <div className="bracket-block" style={{ textAlign: "center", color: "var(--ink)" }}>
                [ B.TECH CSE ]<br />
                [ NAVRACHANA UNIVERSITY ]<br />
                [ GRADUATED 2026 ]<br /><br />
                [ LOCATED IN BENGALURU, IN ]
              </div>
            </ScrollReveal>
          </div>

          {/* Cell 9: Decorative glyph */}
          <div className="bento-cell col-span-2 pattern-crosshair">
            <ScrollReveal direction="none">
              <div style={{ textAlign: "center" }}>
                <div className="deco-glyph" style={{ fontSize: "clamp(4rem, 8vw, 8rem)" }}>
                  {"{"} AI/ML {"}"}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ═══════════ SECTION SPACER ═══════════ */}
      <div className="section-spacer" />

      {/* ═══════════ MARQUEE ═══════════ */}
      <div className="marquee-wrap">
        <div className="marquee-track">
          {doubled.map((t, i) => (
            <span key={`${t}-${i}`}>
              {i > 0 && i % 5 === 0 && <span className="marquee-sep"> /// </span>}
              <span className={`marquee-item${i % 5 === 0 ? " highlight" : ""}`}>
                {t}
              </span>
            </span>
          ))}
        </div>
      </div>

      {/* ═══════════ FEATURED WORK — Sticky Stack ═══════════ */}
      <section id="work">
        <div className="section-lg" style={{ paddingBottom: 0 }}>
          <div className="container">
            <ScrollReveal>
              <div className="section-header" style={{ marginBottom: 48 }}>
                <div className="section-eyebrow">[ FEATURED WORK ]</div>
                <h2 className="section-title">Projects that ship.</h2>
                <p style={{
                  fontFamily: "var(--font-mono)", fontSize: "0.75rem",
                  letterSpacing: "0.04em", textTransform: "uppercase",
                  color: "var(--ink-muted)", marginTop: 12,
                }}>
                  Scroll to stack — six systems that span the AI/ML stack.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>

        <StickyStack
          cards={featured.map((p, i) => (
            <StackProjectCard key={p.title} project={p} index={i} />
          ))}
        />

        <div className="section" style={{ paddingTop: 56, paddingBottom: 80, textAlign: "center" }}>
          <ScrollReveal>
            <MagneticBtn href="/projects" className="btn btn-primary">
              [ VIEW ALL 20 PROJECTS ]
            </MagneticBtn>
          </ScrollReveal>
        </div>
      </section>

      <div className="section-spacer" />

      {/* ═══════════ HORIZONTAL PAN — Tech Stack ═══════════ */}
      <HorizontalPan>
        {TECH_SLIDES.map((slide, i) => (
          <div key={slide.cat} className="pan-slide"
            style={{ background: i % 2 === 0 ? "var(--paper)" : "var(--paper-raised)" }}>
            <div className="pan-slide-content">
              <div className="pan-slide-icon" style={{ fontSize: "5rem", lineHeight: 1, marginBottom: 20 }}>
                {slide.glyph}
              </div>
              <div className="pan-slide-title">[ {slide.cat} ]</div>
              <div className="pan-slide-main" style={{ maxWidth: 800 }}>{slide.cat}</div>
              <p className="pan-slide-sub" style={{ maxWidth: 650, margin: "20px auto 0", lineHeight: 1.7 }}>
                {slide.items}
              </p>
            </div>
          </div>
        ))}
      </HorizontalPan>

      <div className="section-spacer" />

      {/* ═══════════ BENTO: Experience ═══════════ */}
      <section>
        <div className="section-lg" style={{ paddingBottom: 0 }}>
          <div className="container">
            <ScrollReveal>
              <div className="section-header" style={{ marginBottom: 48 }}>
                <div className="section-eyebrow">[ EXPERIENCE ]</div>
                <h2 className="section-title">Four engineering teams.</h2>
                <p style={{
                  fontFamily: "var(--font-mono)", fontSize: "0.75rem",
                  letterSpacing: "0.04em", textTransform: "uppercase",
                  color: "var(--ink-muted)", marginTop: 12,
                }}>
                  Legal AI at 80-lakh scale · Deep learning at Prodigal AI ·
                  Full-stack at Hiraeth Tech · ML pipelines at Sparks To Ideas
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>

        <div className="bento">
          {/* Promact — large */}
          <div className="bento-cell col-span-2" style={{ padding: 40 }}>
            <ScrollReveal>
              <div className="timeline-date">{EXPERIENCES[0].date}</div>
              <div className="timeline-role" style={{ fontSize: "1.625rem" }}>
                {EXPERIENCES[0].role}
              </div>
              <div className="timeline-company" style={{ fontSize: "0.875rem" }}>
                {EXPERIENCES[0].company} — {EXPERIENCES[0].location}
              </div>
              <p className="bento-text" style={{ marginTop: 12, fontSize: "0.8125rem" }}>
                {EXPERIENCES[0].desc}
              </p>
            </ScrollReveal>
          </div>

          {/* Promact highlights — dot pattern */}
          <div className="bento-cell col-span-2 pattern-dots" style={{ padding: 40 }}>
            <ScrollReveal direction="right">
              <div className="bento-label" style={{ fontSize: "0.6875rem", marginBottom: 12, color: "var(--ink)" }}>
                Key Results
              </div>
              {EXPERIENCES[0].highlights.map((h, j) => (
                <p key={j} className="bento-text" style={{ marginTop: 10, fontSize: "0.8125rem", color: "var(--ink)" }}>
                  — {h}
                </p>
              ))}
            </ScrollReveal>
          </div>

          {/* Prodigal AI */}
          <div className="bento-cell" style={{ padding: 32 }}>
            <ScrollReveal delay={0.1}>
              <div className="timeline-date">{EXPERIENCES[2].date}</div>
              <div className="timeline-role" style={{ fontSize: "1.0625rem" }}>
                Deep Learning Engineer
              </div>
              <div className="timeline-company" style={{ fontSize: "0.75rem" }}>
                {EXPERIENCES[2].company} — {EXPERIENCES[2].location}
              </div>
              <p className="bento-text" style={{ marginTop: 8 }}>
                92% accuracy CNN classifiers. Fine-tuned NLP transformers. YOLO/SSD pipelines.
              </p>
            </ScrollReveal>
          </div>

          {/* Hiraeth Tech */}
          <div className="bento-cell" style={{ padding: 32 }}>
            <ScrollReveal delay={0.15}>
              <div className="timeline-date">{EXPERIENCES[1].date}</div>
              <div className="timeline-role" style={{ fontSize: "1.0625rem" }}>
                Full Stack Developer
              </div>
              <div className="timeline-company" style={{ fontSize: "0.75rem" }}>
                {EXPERIENCES[1].company} — {EXPERIENCES[1].location}
              </div>
              <p className="bento-text" style={{ marginTop: 8 }}>
                NestJS + Next.js + PostgreSQL. Scalable full-stack products.
              </p>
            </ScrollReveal>
          </div>

          {/* Sparks To Ideas */}
          <div className="bento-cell pattern-circuit" style={{ padding: 32 }}>
            <ScrollReveal delay={0.2}>
              <div className="timeline-date" style={{ color: "var(--accent)" }}>{EXPERIENCES[3].date}</div>
              <div className="timeline-role" style={{ fontSize: "1.0625rem", color: "var(--ink)" }}>
                AI / ML Engineer
              </div>
              <div className="timeline-company" style={{ fontSize: "0.75rem", color: "var(--ink)" }}>
                {EXPERIENCES[3].company} — {EXPERIENCES[3].location}
              </div>
              <p style={{ marginTop: 8, fontFamily: "var(--font-mono)", fontSize: "0.75rem", color: "var(--ink)", letterSpacing: "0.04em" }}>
                XGBoost churn model at 95%. FAISS HNSW multilingual dedup pipeline.
              </p>
            </ScrollReveal>
          </div>

          {/* Pattern visual cell */}
          <div className="bento-cell pattern-concentric">
            <ScrollReveal direction="none">
              <div style={{ textAlign: "center" }}>
                <div style={{
                  fontFamily: "var(--font-mono)", fontSize: "0.6875rem",
                  fontWeight: 700, letterSpacing: "0.14em", color: "var(--ink)",
                  textTransform: "uppercase",
                }}>
                  [ BUILT ACROSS 4 ROLES ]
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* CTA cell */}
          <div className="bento-cell col-span-4 ink" style={{ textAlign: "center", padding: 56 }}>
            <ScrollReveal direction="up">
              <div className="bento-stat" style={{ color: "var(--paper)", fontSize: "clamp(1.75rem, 3vw, 3rem)" }}>
                Ready to ship.
              </div>
              <p className="bento-text" style={{ color: "var(--paper-muted)", maxWidth: 420, margin: "14px auto 0", fontSize: "0.8125rem" }}>
                Looking for full-time AI/ML or full-stack engineering roles
                where I can build production systems that matter.
              </p>
              <div style={{ marginTop: 28, display: "flex", gap: 0, justifyContent: "center" }}>
                <MagneticBtn href="/about#contact" className="btn" style={{
                  background: "var(--paper)", color: "var(--ink)", borderColor: "var(--paper)",
                }}>
                  [ GET IN TOUCH ]
                </MagneticBtn>
                <MagneticBtn href="/projects" className="btn" style={{
                  background: "transparent", color: "var(--paper)", borderColor: "var(--paper)",
                }}>
                  [ VIEW ALL PROJECTS ]
                </MagneticBtn>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ═══════════ REVERSE MARQUEE ═══════════ */}
      <div className="marquee-wrap">
        <div className="marquee-track fast" style={{ animationDirection: "reverse" }}>
          {doubled.map((t, i) => (
            <span key={`r-${t}-${i}`}>
              {i > 0 && i % 5 === 0 && <span className="marquee-sep"> /// </span>}
              <span className={`marquee-item${i % 5 === 0 ? " highlight" : ""}`}>
                {t}
              </span>
            </span>
          ))}
        </div>
      </div>

      {/* ═══════════ CONTACT FOOTER BENTO ═══════════ */}
      <section>
        <div className="bento">
          <div className="bento-cell col-span-4" style={{ padding: 48, textAlign: "center" }}>
            <ScrollReveal>
              <div className="section-eyebrow" style={{ marginBottom: 16 }}>[ CONNECT ]</div>
              <h2 style={{
                fontSize: "clamp(1.5rem, 3vw, 2.5rem)", fontWeight: 900,
                letterSpacing: "-0.04em", textTransform: "uppercase", lineHeight: 1,
              }}>
                Let&apos;s build together.
              </h2>
              <div style={{ display: "flex", gap: 0, justifyContent: "center", marginTop: 28, flexWrap: "wrap" }}>
                <MagneticBtn href="mailto:vatsajoshi2@gmail.com" className="btn">
                  [ EMAIL ]
                </MagneticBtn>
                <MagneticBtn href="https://linkedin.com/in/vatsa-joshi" className="btn">
                  [ LINKEDIN ]
                </MagneticBtn>
                <MagneticBtn href="https://github.com/Vatsa10" className="btn">
                  [ GITHUB ]
                </MagneticBtn>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  );
}
