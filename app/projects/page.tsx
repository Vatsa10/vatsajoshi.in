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

      <section style={{ padding: 0 }}>
        <div className="project-grid">
          {PROJECTS.map((p) => (
            <ProjectCard key={p.title} project={p} />
          ))}
        </div>
      </section>
    </>
  );
}
