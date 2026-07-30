import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Space_Mono, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import Chrome from "@/components/chrome";

// Self-hosted at build time — no render-blocking Google request, swap + size-adjust.
const grotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-grotesk",
  display: "swap",
});
const mono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-mono",
  display: "swap",
});
const plex = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-plex",
  display: "swap",
});

const DESCRIPTION =
  "AI/ML engineer in Bengaluru focused on LLM evaluation, fine-tuning and agentic systems — 2+ years shipping production LLM systems, from eval harnesses and red-teaming to retrieval and memory infrastructure.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.vatsajoshi.in"),
  title: {
    default: "Vatsa Joshi — AI / ML Engineer",
    template: "%s · Vatsa Joshi",
  },
  description: DESCRIPTION,
  keywords: [
    "Vatsa Joshi",
    "AI engineer",
    "ML engineer",
    "agentic AI",
    "LLM fine-tuning",
    "multi-agent systems",
    "RAG",
    "LangGraph",
    "computer vision",
    "Bengaluru",
  ],
  authors: [{ name: "Vatsa Joshi", url: "https://www.vatsajoshi.in" }],
  creator: "Vatsa Joshi",
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  openGraph: {
    type: "website",
    url: "https://www.vatsajoshi.in",
    siteName: "Vatsa Joshi",
    title: "Vatsa Joshi — AI / ML Engineer",
    description: DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: "Vatsa Joshi — AI / ML Engineer",
    description: DESCRIPTION,
  },
};

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Vatsa Joshi",
  url: "https://www.vatsajoshi.in",
  jobTitle: "AI / ML Engineer",
  email: "mailto:vatsajoshi2@gmail.com",
  address: { "@type": "PostalAddress", addressLocality: "Bengaluru", addressCountry: "IN" },
  sameAs: ["https://github.com/Vatsa10", "https://linkedin.com/in/vatsa-joshi"],
  knowsAbout: ["Agentic AI", "LLM fine-tuning", "Multi-agent systems", "RAG", "Computer Vision", "NLP"],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${grotesk.variable} ${mono.variable} ${plex.variable}`}>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} />
        <link rel="alternate" type="application/rss+xml" title="Vatsa Joshi — Writing" href="/feed.xml" />
        {/* Safety net: if JS never runs, don't leave reveal content invisible. */}
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body>
        <Chrome />
        {children}
      </body>
    </html>
  );
}
