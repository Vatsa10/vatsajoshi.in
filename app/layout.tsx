import type { Metadata, Viewport } from "next";
import "./globals.css";
import Chrome from "@/components/chrome";

export const metadata: Metadata = {
  title: "Vatsa Joshi — AI / ML Engineer",
  description:
    "AI/ML engineer building agentic systems and fine-tuning models that hold up under real production load — legal AI, multi-agent workflows, vision & low-resource NLP.",
  metadataBase: new URL("https://vatsa.online"),
  openGraph: {
    title: "Vatsa Joshi — AI / ML Engineer",
    description:
      "I design, train & ship intelligent systems — fine-tuned models to multi-agent products in production.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Space+Mono:wght@400;700&display=swap"
          rel="stylesheet"
        />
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
