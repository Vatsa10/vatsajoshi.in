import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { INK, MUTED, FAINT, LINE, MONO } from "@/lib/tokens";
import { POSTS, getPost } from "@/lib/posts";

const BASE = "https://www.vatsajoshi.in";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  const url = `${BASE}/blog/${post.slug}`;
  return {
    title: post.title,
    description: post.description,
    keywords: post.tags,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      url,
      title: post.title,
      description: post.description,
      publishedTime: post.date,
      authors: ["Vatsa Joshi"],
      tags: post.tags,
    },
    twitter: { card: "summary_large_image", title: post.title, description: post.description },
  };
}

export default async function BlogPost({ params }: Params) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    author: { "@type": "Person", name: "Vatsa Joshi", url: BASE },
    publisher: { "@type": "Person", name: "Vatsa Joshi", url: BASE },
    keywords: post.tags.join(", "),
    url: `${BASE}/blog/${post.slug}`,
    mainEntityOfPage: `${BASE}/blog/${post.slug}`,
  };

  return (
    <div style={{ paddingTop: 66 }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article>
        <section style={{ padding: "80px 40px 40px", maxWidth: 820, margin: "0 auto" }}>
          <Link href="/blog" style={{ fontFamily: MONO, fontSize: 12, letterSpacing: "0.08em", color: FAINT, textDecoration: "none" }}>
            ← WRITING
          </Link>
          <div style={{ fontFamily: MONO, fontSize: 12, letterSpacing: "0.08em", color: FAINT, margin: "30px 0 22px", display: "flex", gap: 14, flexWrap: "wrap" }}>
            <span>{post.category}</span>
            <span>·</span>
            <span>{post.dateLabel}</span>
            <span>·</span>
            <span>{post.readMins} MIN READ</span>
          </div>
          <h1 style={{ fontSize: "clamp(32px,5.4vw,60px)", fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1.04 }}>{post.title}</h1>
          <p style={{ fontSize: "clamp(17px,1.8vw,21px)", color: MUTED, lineHeight: 1.55, marginTop: 24 }}>{post.description}</p>
        </section>

        <section style={{ padding: "10px 40px 70px", maxWidth: 820, margin: "0 auto" }}>
          <div className="prose" dangerouslySetInnerHTML={{ __html: post.html }} />
          <div style={{ marginTop: 44, display: "flex", gap: 10, flexWrap: "wrap", fontFamily: MONO, fontSize: 12, color: MUTED }}>
            {post.tags.map((t) => (
              <span key={t} style={{ border: "1px solid rgba(23,21,15,.2)", padding: "6px 12px" }}>{t}</span>
            ))}
          </div>
        </section>

        <section style={{ padding: "0 40px 120px", maxWidth: 820, margin: "0 auto", borderTop: `1px solid ${LINE}` }}>
          <Link href="/contact" style={{ display: "block", paddingTop: 40, fontSize: "clamp(26px,4vw,48px)", fontWeight: 700, letterSpacing: "-0.03em", color: INK, textDecoration: "none" }}>
            Got a post you want me to wire in? Get in touch ↗
          </Link>
        </section>
      </article>
    </div>
  );
}
