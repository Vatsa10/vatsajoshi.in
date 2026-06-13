import type { Metadata } from "next";
import "./globals.css";

const SITE = "https://vatsajoshi.in";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: "Vatsa Joshi — AI / ML Engineer | LLM Agents, RAG & Deep Learning",
    template: "%s | Vatsa Joshi",
  },
  description:
    "Vatsa Joshi is an AI/ML engineer in Bengaluru, India, building production LLM pipelines, multi-agent systems, RAG, and deep-learning models. Cut legal NER cost 25x at 80-lakh scale, fine-tuned transformers, IEEE-published deepfake detection.",
  keywords: [
    "Vatsa Joshi",
    "AI Engineer",
    "ML Engineer",
    "Machine Learning Engineer",
    "LLM Engineer",
    "AI Agents",
    "Multi-Agent Systems",
    "RAG",
    "LangGraph",
    "PyTorch",
    "Generative AI",
    "Deep Learning",
    "Fine-tuning",
    "Bengaluru",
    "India",
    "AI Engineer India",
    "Vatsa Joshi portfolio",
  ],
  authors: [{ name: "Vatsa Joshi", url: SITE }],
  creator: "Vatsa Joshi",
  publisher: "Vatsa Joshi",
  applicationName: "Vatsa Joshi Portfolio",
  category: "technology",
  alternates: {
    canonical: SITE,
  },
  openGraph: {
    type: "profile",
    siteName: "Vatsa Joshi",
    title: "Vatsa Joshi — AI / ML Engineer",
    description:
      "AI/ML engineer building production LLM agents, RAG, and deep-learning systems. 20+ shipped projects, IEEE publication, 4 engineering roles.",
    url: SITE,
    locale: "en_IN",
    firstName: "Vatsa",
    lastName: "Joshi",
    username: "Vatsa10",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vatsa Joshi — AI / ML Engineer",
    description:
      "AI/ML engineer building production LLM agents, RAG, and deep-learning systems. 20+ shipped projects, IEEE publication.",
    creator: "@Vatsa10",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE}/#person`,
      name: "Vatsa Joshi",
      givenName: "Vatsa",
      familyName: "Joshi",
      url: SITE,
      image: `${SITE}/opengraph-image`,
      jobTitle: "AI / ML Engineer",
      email: "mailto:vatsajoshi2@gmail.com",
      description:
        "AI/ML engineer building production LLM pipelines, multi-agent systems, RAG, and deep-learning models.",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Bengaluru",
        addressRegion: "Karnataka",
        addressCountry: "IN",
      },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Navrachana University",
        address: { "@type": "PostalAddress", addressLocality: "Vadodara", addressCountry: "IN" },
      },
      knowsAbout: [
        "Large Language Models",
        "AI Agents",
        "Multi-Agent Systems",
        "Retrieval-Augmented Generation",
        "Deep Learning",
        "PyTorch",
        "LangGraph",
        "Computer Vision",
        "Model Fine-tuning",
        "MLOps",
      ],
      sameAs: [
        "https://github.com/Vatsa10",
        "https://linkedin.com/in/vatsa-joshi",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE}/#website`,
      url: SITE,
      name: "Vatsa Joshi — AI / ML Engineer",
      publisher: { "@id": `${SITE}/#person` },
      inLanguage: "en",
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE}/#profilepage`,
      url: SITE,
      name: "Vatsa Joshi — AI / ML Engineer",
      isPartOf: { "@id": `${SITE}/#website` },
      about: { "@id": `${SITE}/#person` },
      inLanguage: "en",
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin=""
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Bangers&family=Archivo:wght@400;500;600;700;900&family=JetBrains+Mono:wght@300;400;500&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
