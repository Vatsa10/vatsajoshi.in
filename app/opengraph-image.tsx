import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Vatsa Joshi — AI / ML Engineer";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#17150F",
          color: "#F3F0E9",
          padding: 80,
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 26, color: "#a39d8e", letterSpacing: 3 }}>
          AI / ML ENGINEER · AGENTS · LLMS
        </div>
        <div style={{ display: "flex", fontSize: 150, fontWeight: 700, letterSpacing: -6, lineHeight: 0.9 }}>
          VATSA JOSHI
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#cfc9ba" }}>vatsajoshi.in</div>
      </div>
    ),
    { ...size }
  );
}
