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
          background: "#0d1116",
          color: "#ffffff",
          padding: 80,
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 26, color: "#60a5fa", letterSpacing: 3 }}>
          AI / ML ENGINEER · AGENTS · LLMS
        </div>
        <div style={{ display: "flex", fontSize: 150, fontWeight: 700, letterSpacing: -6, lineHeight: 0.9 }}>
          VATSA JOSHI
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#9aa2ad" }}>vatsajoshi.in</div>
      </div>
    ),
    { ...size }
  );
}
