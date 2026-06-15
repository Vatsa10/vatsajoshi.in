import type { Metadata } from "next";
import { SKILLS } from "@/lib/data";

export const metadata: Metadata = {
  title: "About",
  description:
    "Vatsa Joshi — AI/ML Engineer based in Bengaluru, India. B.Tech CSE from Navrachana University. Building production LLM agents, RAG, and deep-learning systems.",
  openGraph: {
    title: "About — Vatsa Joshi",
    description:
      "AI/ML Engineer based in Bengaluru, India. B.Tech CSE from Navrachana University. Building production LLM agents, RAG, and deep-learning systems.",
  },
};

export default function AboutPage() {
  return (
    <>
      <section className="page-header">
        <div className="page-header-inner">
          <div className="page-header-eyebrow">[ ABOUT ]</div>
          <h1 className="page-header-title">Vatsa Joshi.</h1>
          <p className="page-header-sub">
            AI/ML engineer. Builder. Final-year B.Tech CSE at Navrachana
            University, Vadodara. Based in Bengaluru.
          </p>
        </div>
      </section>

      {/* Bio */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container" style={{ maxWidth: 720 }}>
          {/* Location tag */}
          <div style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            marginBottom: 40,
            padding: "10px 18px",
            border: "var(--border-w) solid var(--ink)",
            fontFamily: "var(--font-mono)",
            fontSize: "0.625rem",
            fontWeight: 700,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: "var(--accent)",
          }}>
            <span style={{
              width: 7, height: 7, background: "var(--alert)", display: "inline-block",
            }} />
            [ LOC ] BENGALURU, KARNATAKA, INDIA
          </div>

          {/* Narrative bio */}
          <p style={{ fontSize: "1.0625rem", marginBottom: 20, lineHeight: 1.65, color: "var(--ink)" }}>
            I started coding because I wanted to understand how intelligence
            works — not just in theory, but in systems you can run, test,
            break, and ship. That curiosity took me through computer vision
            research, deep learning model training, full-stack engineering,
            and eventually into the LLM and multi-agent systems I build today.
          </p>

          <p style={{ fontSize: "1.0625rem", marginBottom: 20, lineHeight: 1.65 }}>
            I am currently a final-year B.Tech Computer Science student at
            Navrachana University in Vadodara, graduated in 2026. Over the
            past two years, I have shipped production AI across four
            engineering teams — each role taught me something different about
            what it takes to build AI that actually works at scale.
          </p>

          <p style={{ fontSize: "1.0625rem", marginBottom: 20, lineHeight: 1.65 }}>
            My most impactful work was at Promact, where I built BharatLaw.ai
            — a legal-AI platform now serving Indian courts and law firms.
            The technical challenge was real: reduce NER extraction cost on
            an 80-lakh judgment corpus without losing accuracy. I shipped a
            staged retrieval-and-distillation pipeline that cut costs 25x
            while maintaining 98% document-level zero-failure across 40-lakh
            test rows. I also built multi-agent systems for automated
            petition drafting, judge profiling, and litigation strategy —
            systems that lawyers use in their daily workflow.
          </p>

          <p style={{ fontSize: "1.0625rem", marginBottom: 20, lineHeight: 1.65 }}>
            Before Promact, I trained CNN classifiers at 92% accuracy and
            fine-tuned NLP transformers at Prodigal AI, built scalable
            full-stack products with NestJS and Next.js at Hiraeth Tech, and
            engineered an XGBoost churn prediction model at 95% accuracy
            alongside a FAISS-based multilingual deduplication pipeline at
            Sparks To Ideas.
          </p>

          <p style={{ fontSize: "1.0625rem", marginBottom: 20, lineHeight: 1.65 }}>
            Outside of work, I have built 20+ open-source projects on GitHub.
            These are not tutorials — they are working systems: a transformer
            implemented from scratch in Rust, a multi-agent orchestration
            framework routing across 42 specialist agents, an on-device AI
            router that keeps function-calling local until a task genuinely
            needs a cloud model, a voice-first email assistant, and a
            continual self-improvement loop for small language models
            following the Pioneer Agent paradigm. Each project answers a real
            question I had about how these systems should work.
          </p>

          <p style={{ fontSize: "1.0625rem", marginBottom: 20, lineHeight: 1.65 }}>
            One of my deep learning projects — an EfficientNetB7 + Bi-LSTM
            deepfake video detector — earned 2nd place at Tinkerthon 3.0, a
            year-long research grant from SSIP Gujarat, and was published in
            IEEE Xplore. I also have two additional publications on
            ResearchGate covering algorithm analysis and blockchain
            technology.
          </p>

          <p style={{ fontSize: "1.0625rem", marginBottom: 0, lineHeight: 1.65 }}>
            I care about one thing above all: building AI systems that are
            reliable, efficient, and genuinely useful in production — not
            just impressive in a demo. I am looking for full-time AI/ML or
            full-stack engineering roles where I can ship meaningful work
            alongside talented teams. If that sounds like what you are
            building, I would like to hear from you.
          </p>
        </div>
      </section>

      <hr />

      {/* Skills */}
      <section className="section-lg">
        <div className="container">
          <div className="section-header">
            <div className="section-eyebrow">[ TOOLKIT ]</div>
            <h2 className="section-title">Skills.</h2>
            <p style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.75rem",
              letterSpacing: "0.04em",
              textTransform: "uppercase",
              color: "var(--ink-muted)",
              marginTop: 12,
            }}>
              Languages, frameworks, and tools I use to build production AI systems.
            </p>
          </div>
          <div className="skills-grid">
            {Object.entries(SKILLS).map(([cat, tags]) => (
              <div key={cat}>
                <div className="skill-cat-title">{cat}</div>
                <div className="skill-tags">
                  {tags.map((t) => (
                    <span key={t} className="skill-tag">{t}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <hr />

      {/* Education */}
      <section className="section-lg">
        <div className="container" style={{ maxWidth: 720 }}>
          <div className="section-header">
            <div className="section-eyebrow">[ EDUCATION ]</div>
            <h2 className="section-title">Academic background.</h2>
          </div>
          <div className="timeline">
            <div className="timeline-item">
              <div className="timeline-dot" />
              <div className="timeline-date">2022 - 2026</div>
              <div className="timeline-role">B.Tech Computer Science & Engineering</div>
              <div className="timeline-company">Navrachana University — Vadodara, Gujarat</div>
              <p className="timeline-desc">
                Final-year undergraduate. Coursework in data structures,
                algorithms, machine learning, deep learning, natural language
                processing, computer vision, distributed systems, and software
                engineering. Active in hackathons and research — 2nd place at
                Tinkerthon 3.0, top 5 of 3300 teams at Odoo x NMIT Hackathon.
              </p>
            </div>
          </div>
        </div>
      </section>

      <hr />

      {/* Research & Publications */}
      <section className="section-lg">
        <div className="container" style={{ maxWidth: 720 }}>
          <div className="section-header">
            <div className="section-eyebrow">[ RESEARCH ]</div>
            <h2 className="section-title">Publications & awards.</h2>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
            <div className="pub-card" style={{ borderBottom: "none" }}>
              <div className="pub-title">
                EfficientNetB7 & Bi-LSTM for Deepfake Detection
              </div>
              <div className="pub-venue">IEEE Xplore — CCIC 2026</div>
              <div className="pub-doi">DOI: 10.1109/CCIC68129.2026.11486188</div>
            </div>
            <div className="pub-card" style={{ borderBottom: "none" }}>
              <div className="pub-title">
                Report & Analysis of Rabin-Karp Algorithm
              </div>
              <div className="pub-venue">ResearchGate — 2025</div>
              <div className="pub-doi">DOI: 10.13140/RG.2.2.24592.01283</div>
            </div>
            <div className="pub-card">
              <div className="pub-title">Blockchain Technology</div>
              <div className="pub-venue">ResearchGate — 2025</div>
              <div className="pub-doi">DOI: 10.13140/RG.2.2.32465.75365</div>
            </div>
          </div>

          <div style={{ marginTop: 40 }}>
            <div className="section-header">
              <div className="section-eyebrow">[ RECOGNITION ]</div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
              <div className="pub-card" style={{ borderBottom: "none" }}>
                <div className="pub-title">2nd Place — Tinkerthon 3.0</div>
                <div className="pub-venue">Feb 2025</div>
                <p style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.6875rem",
                  color: "var(--ink-muted)",
                  marginTop: 6,
                  letterSpacing: "0.02em",
                }}>
                  Deepfake Video Detection System — built and demoed live.
                </p>
              </div>
              <div className="pub-card" style={{ borderBottom: "none" }}>
                <div className="pub-title">1-Year Research Grant — SSIP Gujarat</div>
                <div className="pub-venue">2025</div>
                <p style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.6875rem",
                  color: "var(--ink-muted)",
                  marginTop: 6,
                  letterSpacing: "0.02em",
                }}>
                  Awarded for deepfake detection research and continued development.
                </p>
              </div>
              <div className="pub-card">
                <div className="pub-title">Top 5 of 3300 Teams — Odoo x NMIT Hackathon</div>
                <div className="pub-venue">2024</div>
                <p style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.6875rem",
                  color: "var(--ink-muted)",
                  marginTop: 6,
                  letterSpacing: "0.02em",
                }}>
                  Placed in the top 0.15% of participating teams globally.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <hr />

      {/* Contact */}
      <section className="section-lg" id="contact">
        <div className="container" style={{ maxWidth: 600 }}>
          <div className="contact-block">
            <h2 style={{
              fontSize: "1.75rem",
              fontWeight: 900,
              letterSpacing: "-0.04em",
              textTransform: "uppercase",
              marginBottom: 12,
              lineHeight: 1,
            }}>
              Get in touch.
            </h2>
            <p style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.75rem",
              color: "var(--ink-muted)",
              letterSpacing: "0.04em",
              textTransform: "uppercase",
              lineHeight: 1.6,
            }}>
              I am open to full-time AI/ML and full-stack engineering roles.
              If you are building something interesting, reach out — I respond
              to every genuine email.
            </p>
            <div className="contact-links">
              <a href="mailto:vatsajoshi2@gmail.com" className="contact-link no-line">
                [ EMAIL ] vatsajoshi2@gmail.com
              </a>
              <a
                href="https://linkedin.com/in/vatsa-joshi"
                target="_blank"
                rel="noopener"
                className="contact-link no-line"
              >
                [ LINKEDIN ]
              </a>
              <a
                href="https://github.com/Vatsa10"
                target="_blank"
                rel="noopener"
                className="contact-link no-line"
              >
                [ GITHUB ]
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
