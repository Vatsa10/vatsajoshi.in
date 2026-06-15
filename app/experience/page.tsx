import type { Metadata } from "next";
import { EXPERIENCES, PUBLICATIONS, AWARDS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Vatsa Joshi's engineering experience — 4 roles across AI/ML, deep learning, and full-stack development. IEEE published, award-winning projects.",
  openGraph: {
    title: "Experience — Vatsa Joshi",
    description:
      "4 engineering roles across AI/ML, deep learning, and full-stack development. IEEE published, award-winning projects.",
  },
};

export default function ExperiencePage() {
  return (
    <>
      <section className="page-header">
        <div className="page-header-inner">
          <div className="page-header-eyebrow">[ EXPERIENCE ]</div>
          <h1 className="page-header-title">Where I have worked.</h1>
          <p className="page-header-sub">
            Four engineering roles, three publications, and award-winning
            projects — all in AI/ML and full-stack development.
          </p>
        </div>
      </section>

      {/* Timeline */}
      <section className="section">
        <div className="container" style={{ maxWidth: 720 }}>
          <div className="section-eyebrow">[ WORK HISTORY ]</div>
          <div className="timeline" style={{ marginTop: 32 }}>
            {EXPERIENCES.map((exp, i) => (
              <div key={i} className="timeline-item">
                <div className="timeline-dot" />
                <div className="timeline-date">{exp.date}</div>
                <div className="timeline-role">{exp.role}</div>
                <div className="timeline-company">
                  {exp.company} — {exp.location}
                </div>
                <p className="timeline-desc">{exp.desc}</p>
                <ul style={{ marginTop: 12, paddingLeft: 16, listStyle: "none" }}>
                  {exp.highlights.map((h, j) => (
                    <li
                      key={j}
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "0.6875rem",
                        color: "var(--ink-muted)",
                        marginBottom: 6,
                        lineHeight: 1.5,
                        letterSpacing: "0.02em",
                      }}
                    >
                      — {h}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <hr />

      {/* Awards */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div className="section-eyebrow">[ RECOGNITION ]</div>
            <h2 className="section-title">Awards.</h2>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            }}
          >
            {AWARDS.map((a, i) => (
              <div key={i} className="pub-card">
                <div className="pub-title">{a.title}</div>
                <div className="pub-venue">
                  {a.event} — {a.date}
                </div>
                <p
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.6875rem",
                    color: "var(--ink-muted)",
                    marginTop: 8,
                    letterSpacing: "0.02em",
                  }}
                >
                  {a.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <hr />

      {/* Publications */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div className="section-eyebrow">[ RESEARCH ]</div>
            <h2 className="section-title">Publications.</h2>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            }}
          >
            {PUBLICATIONS.map((p, i) => (
              <div key={i} className="pub-card">
                <div className="pub-title">{p.title}</div>
                <div className="pub-venue">
                  {p.venue} — {p.year}
                </div>
                <div className="pub-doi">DOI: {p.doi}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
