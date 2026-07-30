import { ImageResponse } from "next/og";
import { getPost, POSTS } from "@/lib/posts";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Vatsa Joshi — article";

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  const title = post?.title ?? "Vatsa Joshi";
  const category = post?.category ?? "WRITING";
  const read = post ? `${post.readMins} MIN READ` : "";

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
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, color: "#60a5fa", letterSpacing: 2 }}>
          <span>VATSA JOSHI</span>
          <span>{category}</span>
        </div>
        <div style={{ display: "flex", fontSize: 66, fontWeight: 700, lineHeight: 1.08, letterSpacing: -2, maxWidth: 1000 }}>
          {title}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, color: "#9aa2ad" }}>
          <span>vatsajoshi.in/blog</span>
          <span>{read}</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
