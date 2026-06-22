import type { Metadata } from "next";
import Link from "next/link";
import { INK, MUTED, FAINT, LINE, MONO } from "@/lib/tokens";
import { POSTS } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Field notes on shipping AI systems — LLM pipeline cost, grounded extraction, fine-tuning low-resource translation, and multi-agent orchestration.",
  alternates: { canonical: "/blog" },
};

export default function Blog() {
  return (
    <div style={{ paddingTop: 66 }}>
      <section style={{ padding: "96px 40px 50px", maxWidth: 1280, margin: "0 auto" }}>
        <div data-reveal style={{ fontFamily: MONO, fontSize: 12, letterSpacing: "0.14em", color: FAINT, marginBottom: 30 }}>WRITING — DEEP DIVES</div>
        <h1 style={{ fontSize: "clamp(40px,9vw,140px)", fontWeight: 700, letterSpacing: "-0.04em", lineHeight: 0.88 }}>
          Teardowns &amp;<br />build notes.
        </h1>
        <p data-reveal style={{ fontSize: 18, color: MUTED, maxWidth: 640, marginTop: 28, lineHeight: 1.6 }}>
          Essays on shipping AI systems — the architecture decisions, the cost trade-offs, and the things that broke.
        </p>
      </section>

      <section style={{ padding: "20px 40px 120px", maxWidth: 1280, margin: "0 auto", borderTop: `1.5px solid ${INK}` }}>
        {POSTS.map((p) => (
          <Link
            key={p.slug}
            href={`/blog/${p.slug}`}
            data-stack
            data-reveal
            style={{ padding: "36px 0", borderBottom: `1px solid ${LINE}`, display: "grid", gridTemplateColumns: "120px 1fr 150px", gap: 24, alignItems: "baseline", color: INK, textDecoration: "none" }}
          >
            <span style={{ fontFamily: MONO, fontSize: 12, color: FAINT }}>{p.category}</span>
            <div>
              <h3 style={{ fontSize: "clamp(22px,2.6vw,36px)", fontWeight: 600, letterSpacing: "-0.02em", lineHeight: 1.15 }}>{p.title}</h3>
              <p style={{ color: MUTED, fontSize: 15, marginTop: 8, maxWidth: 620 }}>{p.description}</p>
            </div>
            <span style={{ fontFamily: MONO, fontSize: 11, color: FAINT, textAlign: "right", justifySelf: "end", lineHeight: 1.8 }}>
              {p.dateLabel}
              <br />
              {p.readMins} MIN READ
            </span>
          </Link>
        ))}
      </section>
    </div>
  );
}
