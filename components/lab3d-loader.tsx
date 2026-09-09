"use client";

import dynamic from "next/dynamic";

/* The room (three.js + the scene builder) is the heaviest chunk on the site.
   Loading it client-side after hydration keeps the HTML, fonts and hero copy on
   the critical path only; the canvas container is dark, so nothing flashes. */
const Lab3D = dynamic(() => import("./lab3d"), { ssr: false, loading: () => <div id="vj-lab" style={{ position: "fixed", inset: 0, height: "100vh", zIndex: 0, background: "#07080c" }} /> });

export default function Lab3DLoader() {
  return <Lab3D />;
}
