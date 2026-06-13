import { ImageResponse } from "next/og";

export const runtime = "edge";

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
          background: "#FBFAF5",
          backgroundImage:
            "radial-gradient(rgba(21,21,28,.10) 2px, transparent 2.4px)",
          backgroundSize: "26px 26px",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 14,
            background: "#15151C",
          }}
        />
        <div
          style={{
            fontSize: 26,
            letterSpacing: 8,
            color: "#2342D6",
            fontWeight: 700,
            marginBottom: 18,
          }}
        >
          AI / ML ENGINEER · BENGALURU, INDIA
        </div>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            fontSize: 120,
            lineHeight: 1,
            fontWeight: 900,
            letterSpacing: -2,
            color: "#15151C",
          }}
        >
          <span style={{ color: "#E0202F" }}>VATSA&nbsp;</span>
          <span>JOSHI</span>
        </div>
        <div
          style={{
            marginTop: 30,
            fontSize: 34,
            fontWeight: 600,
            color: "#4A4A58",
            maxWidth: 980,
          }}
        >
          Production LLM agents, RAG & deep-learning systems. 20+ shipped
          projects · IEEE published.
        </div>
        <div
          style={{
            position: "absolute",
            bottom: 60,
            left: 80,
            display: "flex",
            gap: 24,
            fontSize: 24,
            color: "#15151C",
            fontWeight: 700,
          }}
        >
          <span>vatsajoshi.in</span>
          <span style={{ color: "#B30E1E" }}>·</span>
          <span>github.com/Vatsa10</span>
        </div>
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: 14,
            background: "#E0202F",
          }}
        />
      </div>
    ),
    { ...size }
  );
}
