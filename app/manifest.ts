import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Vatsa Joshi — AI / ML Engineer",
    short_name: "Vatsa Joshi",
    description:
      "AI/ML engineer building production LLM agents, RAG, and deep-learning systems.",
    start_url: "/",
    display: "standalone",
    background_color: "#FBFAF5",
    theme_color: "#E0202F",
    icons: [
      { src: "/favicon.svg", sizes: "any", type: "image/svg+xml" },
    ],
  };
}
