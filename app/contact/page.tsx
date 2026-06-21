import type { Metadata } from "next";
import { INK, CREAM, TAUPE, BORDER, MONO } from "@/lib/tokens";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Vatsa Joshi — AI/ML engineer, Bengaluru. Email, phone, LinkedIn and GitHub. Open to AI/ML roles.",
  alternates: { canonical: "/contact" },
};

const SOCIALS: [string, string, string][] = [
  ["LinkedIn", "/in/vatsa-joshi ↗", "https://linkedin.com/in/vatsa-joshi"],
  ["GitHub", "/Vatsa10 ↗", "https://github.com/Vatsa10"],
  ["Website", "vatsa.online ↗", "https://vatsa.online"],
];

export default function Contact() {
  return (
    <div style={{ background: INK, color: CREAM, minHeight: "100vh", paddingTop: 66 }}>
      <section style={{ padding: "90px 40px 30px", maxWidth: 1280, margin: "0 auto" }}>
        <div data-reveal style={{ fontFamily: MONO, fontSize: 12, letterSpacing: "0.14em", color: TAUPE, marginBottom: 30 }}>CONTACT — OPEN TO WORK</div>
      </section>

      <div style={{ overflow: "hidden", padding: "6px 0", borderTop: `1px solid ${BORDER}`, borderBottom: `1px solid ${BORDER}` }}>
        <div style={{ whiteSpace: "nowrap", display: "flex", animation: "mLeft 24s linear infinite", willChange: "transform" }}>
          <span style={{ fontSize: "clamp(60px,12vw,170px)", fontWeight: 700, letterSpacing: "-0.04em", paddingRight: 40 }}>LET&apos;S BUILD SOMETHING — </span>
          <span style={{ fontSize: "clamp(60px,12vw,170px)", fontWeight: 700, letterSpacing: "-0.04em", paddingRight: 40, color: "transparent", WebkitTextStroke: "1.5px #8c8676" }}>LET&apos;S BUILD SOMETHING — </span>
        </div>
      </div>

      <section data-stack style={{ padding: "80px 40px", maxWidth: 1280, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60 }}>
        <div data-reveal>
          <div style={{ fontFamily: MONO, fontSize: 12, color: TAUPE, letterSpacing: "0.1em", marginBottom: 14 }}>EMAIL</div>
          <a href="mailto:vatsajoshi2@gmail.com" style={{ fontSize: "clamp(24px,3vw,44px)", fontWeight: 600, color: CREAM, textDecoration: "none", letterSpacing: "-0.02em", borderBottom: "1px solid #4a463c", display: "inline-block" }}>vatsajoshi2@gmail.com</a>
          <div style={{ fontFamily: MONO, fontSize: 12, color: TAUPE, letterSpacing: "0.1em", margin: "40px 0 14px" }}>PHONE</div>
          <div style={{ fontSize: "clamp(22px,2.6vw,38px)", fontWeight: 600, letterSpacing: "-0.01em" }}>+91 97375 57799</div>
          <div style={{ fontFamily: MONO, fontSize: 12, color: TAUPE, letterSpacing: "0.1em", margin: "40px 0 14px" }}>BASED IN</div>
          <div style={{ fontSize: "clamp(22px,2.6vw,38px)", fontWeight: 600, letterSpacing: "-0.01em" }}>Bengaluru, India</div>
        </div>
        <div data-reveal style={{ alignSelf: "start" }}>
          <div style={{ fontFamily: MONO, fontSize: 12, color: TAUPE, letterSpacing: "0.1em", marginBottom: 20 }}>ELSEWHERE</div>
          {SOCIALS.map(([name, handle, href], i) => (
            <a
              key={name}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "24px 0", borderTop: `1px solid ${BORDER}`, borderBottom: i === SOCIALS.length - 1 ? `1px solid ${BORDER}` : undefined, color: CREAM, textDecoration: "none", fontSize: 22, fontWeight: 500 }}
            >
              {name} <span style={{ color: TAUPE, fontFamily: MONO, fontSize: 13 }}>{handle}</span>
            </a>
          ))}
        </div>
      </section>

      <section data-rowstack style={{ padding: "30px 40px 60px", maxWidth: 1280, margin: "0 auto", display: "flex", justifyContent: "space-between", fontFamily: MONO, fontSize: 12, color: "#8c8676", borderTop:`1px solid ${BORDER}`, paddingTop: 30 }}>
        <span>© 2026 VATSA JOSHI</span>
        <span>DESIGNED &amp; BUILT WITH MOTION</span>
      </section>
    </div>
  );
}
