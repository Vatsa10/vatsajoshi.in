"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Full-page 3D scroll scene (home only). A fixed WebGL canvas paints the ink
 * background and a cream particle universe that MORPHS between shapes as the
 * page scrolls: galaxy disc (hero) -> torus knot -> wave grid -> sphere ->
 * converging column (CTA). Mouse orbits the camera. Content renders above it.
 */
export default function Scene3D() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x17150f, 1);
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x17150f, 0.028);
    const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 100);
    camera.position.z = 16;

    const isMobile = window.innerWidth < 768;
    const COUNT = isMobile ? 4500 : 12000;
    const R = () => Math.random() * 2 - 1;

    // ---- shape targets --------------------------------------------------
    const targets: Float32Array[] = [];
    const mk = (fn: (i: number) => [number, number, number]) => {
      const a = new Float32Array(COUNT * 3);
      for (let i = 0; i < COUNT; i++) {
        const [x, y, z] = fn(i);
        a[i * 3] = x;
        a[i * 3 + 1] = y;
        a[i * 3 + 2] = z;
      }
      targets.push(a);
    };
    // 0 — galaxy disc (hero)
    mk(() => {
      const r = Math.pow(Math.random(), 0.5) * 11;
      const a = Math.random() * Math.PI * 2;
      return [Math.cos(a) * r, R() * 1.4 + Math.sin(r * 0.8) * 0.7, Math.sin(a) * r - 2];
    });
    // 1 — torus knot
    mk((i) => {
      const t = (i / COUNT) * Math.PI * 2 * 3;
      const p = 2, q = 3;
      const r = 2 + Math.cos(q * t);
      const j = 0.38;
      return [
        r * Math.cos(p * t) * 1.6 + R() * j,
        r * Math.sin(p * t) * 1.6 + R() * j,
        -Math.sin(q * t) * 1.6 + R() * j,
      ];
    });
    // 2 — wave grid
    mk((i) => {
      const g = Math.ceil(Math.sqrt(COUNT));
      const x = (i % g) / g - 0.5;
      const z = Math.floor(i / g) / g - 0.5;
      return [x * 22, Math.sin(x * 9) * Math.cos(z * 9) * 1.6 - 2, z * 22];
    });
    // 3 — sphere shell
    mk(() => {
      const th = 2 * Math.PI * Math.random();
      const ph = Math.acos(2 * Math.random() - 1);
      const r = 6.5;
      return [r * Math.sin(ph) * Math.cos(th), r * Math.sin(ph) * Math.sin(th), r * Math.cos(ph)];
    });
    // 4 — converging column (finale)
    mk(() => [R() * 0.9, R() * 9, R() * 0.9]);

    const pos = new Float32Array(targets[0]);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const mat = new THREE.PointsMaterial({
      color: 0xf3f0e9,
      size: isMobile ? 0.055 : 0.038,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const pts = new THREE.Points(geo, mat);
    scene.add(pts);

    // ---- interaction ----------------------------------------------------
    let mx = 0, my = 0;
    const onMouse = (e: MouseEvent) => {
      mx = (e.clientX / window.innerWidth) * 2 - 1;
      my = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("mousemove", onMouse);

    const fit = () => {
      const w = window.innerWidth, h = window.innerHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    fit();
    window.addEventListener("resize", fit);

    const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

    let raf = 0;
    const tick = (now: number) => {
      const t = now / 1000;
      const doc = document.documentElement;
      const total = Math.max(1, doc.scrollHeight - window.innerHeight);
      const sp = Math.min(1, Math.max(0, (window.pageYOffset || doc.scrollTop) / total));

      // morph between adjacent shape targets by scroll segment
      const segs = targets.length - 1;
      const f = sp * segs;
      const si = Math.min(segs - 1, Math.floor(f));
      const p = ease(f - si);
      const A = targets[si], B = targets[si + 1];
      for (let i = 0; i < pos.length; i++) pos[i] += (A[i] + (B[i] - A[i]) * p - pos[i]) * 0.08;
      geo.attributes.position.needsUpdate = true;

      pts.rotation.y = t * 0.05 + sp * Math.PI * 1.5;
      pts.rotation.x = Math.sin(t * 0.1) * 0.08 + sp * 0.35;
      camera.position.x += (mx * 1.6 - camera.position.x) * 0.04;
      camera.position.y += (-my * 1.2 - camera.position.y) * 0.04;
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMouse);
      window.removeEventListener("resize", fit);
      geo.dispose();
      mat.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden
      style={{ position: "fixed", inset: 0, width: "100%", height: "100%", zIndex: 0, pointerEvents: "none", background: "#17150F" }}
    />
  );
}
