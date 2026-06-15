import { ImageResponse } from "next/og";

export const alt = "Vatsa Joshi — AI / ML Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#F4F4F0",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* Halftone dot pattern */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "radial-gradient(circle, rgba(10,10,10,0.08) 1px, transparent 1px)",
            backgroundSize: "14px 14px",
          }}
        />
        {/* Top + bottom borders */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 10,
            background: "#0A0A0A",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: 10,
            background: "#1A56DB",
          }}
        />
        <div
          style={{
            fontFamily: "monospace",
            fontSize: 18,
            letterSpacing: 6,
            color: "#1A56DB",
            fontWeight: 700,
            marginBottom: 24,
            textTransform: "uppercase",
          }}
        >
          [ AI / ML ENGINEER · BENGALURU, INDIA ]
        </div>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            fontSize: 140,
            lineHeight: 0.85,
            fontWeight: 900,
            letterSpacing: -5,
            color: "#0A0A0A",
            textTransform: "uppercase",
          }}
        >
          <span>VATSA&nbsp;</span>
          <span style={{ color: "#1A56DB" }}>JOSHI</span>
        </div>
        <div
          style={{
            marginTop: 36,
            fontFamily: "monospace",
            fontSize: 24,
            fontWeight: 600,
            color: "#5A5A5A",
            maxWidth: 940,
            letterSpacing: 2,
            textTransform: "uppercase",
          }}
        >
          Production LLM agents, multi-agent systems, RAG, and deep-learning
          models. 20+ shipped projects / IEEE published.
        </div>
        <div
          style={{
            position: "absolute",
            bottom: 60,
            left: 80,
            display: "flex",
            gap: 20,
            fontFamily: "monospace",
            fontSize: 18,
            color: "#0A0A0A",
            fontWeight: 700,
            letterSpacing: 3,
            textTransform: "uppercase",
          }}
        >
          <span>[ vatsajoshi.in ]</span>
          <span style={{ color: "#1A56DB" }}>[ github.com/Vatsa10 ]</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
