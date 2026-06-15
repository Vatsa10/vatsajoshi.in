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
            University, Vadodara.
          </p>
        </div>
      </section>

      {/* Bio */}
      <section className="section">
        <div className="container" style={{ maxWidth: 720 }}>
          <div
            style={{
              display: "flex",
              alignItems: "flex-start",
              gap: 12,
              marginBottom: 40,
              fontFamily: "var(--font-mono)",
              fontSize: "0.6875rem",
              fontWeight: 600,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "var(--accent)",
              padding: "12px 16px",
              border: "var(--border-w) solid var(--ink)",
            }}
          >
            [ LOC ] BENGALURU, KARNATAKA, INDIA
          </div>

          <p style={{ fontSize: "1rem", marginBottom: 16, lineHeight: 1.6 }}>
            I am a final-year B.Tech Computer Science student at Navrachana
            University (Vadodara, graduating 2026) and an AI/ML engineer who
            has shipped across four engineering teams. My work spans
            production LLM pipelines, multi-agent orchestration,
            retrieval-augmented generation, computer vision, and systems
            programming in Rust.
          </p>
          <p style={{ fontSize: "1rem", marginBottom: 16, lineHeight: 1.6 }}>
            At Promact, I built BharatLaw.ai — a legal-AI platform serving
            Indian courts — where I reduced NER extraction cost 25x on an
            80-lakh judgment corpus and achieved 98% document-level
            zero-failure across 40-lakh test rows. Before that, I trained
            deep learning models at Prodigal AI, built full-stack products at
            Hiraeth Tech, and engineered ML pipelines at Sparks To Ideas.
          </p>
          <p style={{ fontSize: "1rem", marginBottom: 16, lineHeight: 1.6 }}>
            I have 20+ open-source projects on GitHub — spanning Rust
            transformers, agent orchestration frameworks, on-device AI
            routers, multimodal RAG pipelines, and voice-first assistants.
            One of my deep learning projects earned 2nd place at Tinkerthon
            3.0, a year-long SSIP Gujarat research grant, and an IEEE Xplore
            publication.
          </p>
          <p style={{ fontSize: "1rem", lineHeight: 1.6 }}>
            I care about building AI systems that are reliable, efficient, and
            useful in production — not just impressive in a demo. Looking for
            full-time AI/ML or full-stack engineering roles where I can ship
            meaningful work.
          </p>
        </div>
      </section>

      <hr />

      {/* Skills */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div className="section-eyebrow">[ TOOLKIT ]</div>
            <h2 className="section-title">Skills.</h2>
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

      {/* Contact */}
      <section className="section" id="contact">
        <div className="container" style={{ maxWidth: 600 }}>
          <div className="contact-block">
            <h2
              style={{
                fontSize: "1.5rem",
                fontWeight: 900,
                letterSpacing: "-0.03em",
                textTransform: "uppercase",
                marginBottom: 8,
              }}
            >
              Get in touch.
            </h2>
            <p
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.75rem",
                color: "var(--ink-muted)",
                letterSpacing: "0.04em",
                textTransform: "uppercase",
              }}
            >
              Open to full-time AI/ML and engineering roles. Reach out by
              email or find me on LinkedIn and GitHub.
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
