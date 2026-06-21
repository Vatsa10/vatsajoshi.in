import type { Metadata } from "next";
import { INK, TAUPE, MUTED, FAINT, LINE, MONO } from "@/lib/tokens";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Notes & field reports on shipping AI systems — architecture decisions, cost trade-offs, and what broke. Coming soon.",
  alternates: { canonical: "/blog" },
};

const DRAFTS: [string, string, string][] = [
  ["ENGINEERING", "Cutting an LLM pipeline 25% on 80-lakh judgments", "Why seven model calls became two — and what it cost in accuracy."],
  ["ARCHITECTURE", "Grounded extraction: getting to 98% zero-failure", "DB/CSV grounding and windowed precedent extraction at scale."],
  ["ML", "Fine-tuning Qwen for low-resource translation", "ZeRO distributed training notes for Hindi→Gujarati."],
  ["SYSTEMS", "Writing a transformer from scratch in Rust", "What you learn when there's no autograd to lean on."],
];

export default function Blog() {
  return (
    <div style={{ paddingTop: 66 }}>
      <section style={{ padding: "96px 40px 50px", maxWidth: 1280, margin: "0 auto" }}>
        <div data-reveal style={{ fontFamily: MONO, fontSize: 12, letterSpacing: "0.14em", color: FAINT, marginBottom: 30 }}>WRITING — COMING SOON</div>
        <h1 style={{ fontSize: "clamp(40px,9vw,140px)", fontWeight: 700, letterSpacing: "-0.04em", lineHeight: 0.88 }}>
          Notes &amp;<br />field reports.
        </h1>
        <p data-reveal style={{ fontSize: 18, color: MUTED, maxWidth: 640, marginTop: 28, lineHeight: 1.6 }}>
          Essays on shipping AI systems — the architecture decisions, the cost trade-offs, the things that broke. Drafts below; full posts landing soon.
        </p>
      </section>

      <section style={{ padding: "20px 40px 120px", maxWidth: 1280, margin: "0 auto", borderTop: `1.5px solid ${INK}` }}>
        {DRAFTS.map(([cat, title, desc], i) => (
          <div data-stack key={title} data-reveal data-delay={i % 2 ? 60 : undefined} style={{ padding: "36px 0", borderBottom:`1px solid ${LINE}`, display: "grid", gridTemplateColumns: "120px 1fr 130px", gap: 24, alignItems: "baseline" }}>
            <span style={{ fontFamily: MONO, fontSize: 12, color: FAINT }}>{cat}</span>
            <div>
              <h3 style={{ fontSize: "clamp(22px,2.6vw,36px)", fontWeight: 600, letterSpacing: "-0.02em", lineHeight: 1.15 }}>{title}</h3>
              <p style={{ color: MUTED, fontSize: 15, marginTop: 8 }}>{desc}</p>
            </div>
            <span style={{ fontFamily: MONO, fontSize: 11, color: TAUPE, textAlign: "right", border: "1px solid rgba(23,21,15,.2)", padding: "6px 10px", justifySelf: "end" }}>DRAFT</span>
          </div>
        ))}
        <p data-reveal style={{ fontFamily: MONO, fontSize: 12, color: FAINT, marginTop: 40 }}>↳ Real posts coming soon — send them over and I&apos;ll wire them in.</p>
      </section>
    </div>
  );
}
