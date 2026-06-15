import type { Metadata } from "next";
import { PROJECTS } from "@/lib/data";
import ProjectCard from "@/components/ProjectCard";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "20+ shipped AI/ML projects spanning LLM agents, RAG, computer vision, Rust systems, and full-stack applications. Built by Vatsa Joshi.",
  openGraph: {
    title: "Projects — Vatsa Joshi",
    description:
      "20+ shipped AI/ML projects spanning LLM agents, RAG, computer vision, Rust systems, and full-stack applications.",
  },
};

export default function ProjectsPage() {
  return (
    <>
      <section className="page-header">
        <div className="page-header-inner">
          <div className="page-header-eyebrow">[ PROJECTS ]</div>
          <h1 className="page-header-title">Twenty systems.</h1>
          <p className="page-header-sub">
            Across LLM agents, retrieval, vision, on-device inference, and
            systems programming — every project built and shipped.
          </p>
        </div>
      </section>

      {/* Section intro */}
      <div className="section-spacer" />

      <section className="section-lg" style={{ paddingTop: 64 }}>
        <div className="container">
          <div style={{
            display: "flex",
            alignItems: "flex-start",
            gap: 16,
            marginBottom: 48,
            padding: "16px 20px",
            border: "var(--border-w) solid var(--ink)",
            fontFamily: "var(--font-mono)",
            fontSize: "0.6875rem",
            fontWeight: 600,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: "var(--ink-muted)",
          }}>
            [ FILTER ] LLM Agents · RAG · Vision · Rust/Systems · Full-Stack · On-Device · All Projects
          </div>

          <div className="project-grid">
            {PROJECTS.map((p) => (
              <ProjectCard key={p.title} project={p} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
