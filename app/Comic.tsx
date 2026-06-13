"use client";

import { useEffect, useState } from "react";
import * as THREE from "three";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const ICONS: Record<string, React.ReactNode> = {
  scale: (
    <svg viewBox="0 0 24 24">
      <path d="M12 3v17" /><path d="M7 20h10" /><path d="M4 7l8-2 8 2" />
      <path d="M4 7l-2 5a2.5 2.5 0 0 0 4 0L4 7" />
      <path d="M20 7l-2 5a2.5 2.5 0 0 0 4 0L20 7" />
    </svg>
  ),
  brain: (
    <svg viewBox="0 0 24 24">
      <path d="M12 5a3 3 0 0 0-5 2 3 3 0 0 0-1 4 3 3 0 0 0 3 4h3z" />
      <path d="M12 5a3 3 0 0 1 5 2 3 3 0 0 1 1 4 3 3 0 0 1-3 4h-3z" />
      <path d="M12 5v14" />
    </svg>
  ),
  hub: (
    <svg viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="2.5" /><circle cx="12" cy="3.5" r="1.8" />
      <circle cx="12" cy="20.5" r="1.8" /><circle cx="3.5" cy="12" r="1.8" />
      <circle cx="20.5" cy="12" r="1.8" />
      <path d="M12 9.5V5M12 19v-4.5M9.5 12H5M19 12h-4.5" />
    </svg>
  ),
  search: (
    <svg viewBox="0 0 24 24">
      <circle cx="11" cy="11" r="6" /><path d="M20 20l-4.5-4.5" />
    </svg>
  ),
  sliders: (
    <svg viewBox="0 0 24 24">
      <path d="M4 7h10M18 7h2M4 12h2M10 12h10M4 17h7M15 17h5" />
      <circle cx="16" cy="7" r="2" /><circle cx="8" cy="12" r="2" />
      <circle cx="13" cy="17" r="2" />
    </svg>
  ),
  cube: (
    <svg viewBox="0 0 24 24">
      <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z" />
      <path d="M12 3v18M4 7.5l8 4.5 8-4.5" />
    </svg>
  ),
  gear: (
    <svg viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="3.2" />
      <path d="M12 2v3M12 19v3M22 12h-3M5 12H2M19 5l-2 2M7 17l-2 2M19 19l-2-2M7 7L5 5" />
    </svg>
  ),
  bolt: (
    <svg viewBox="0 0 24 24">
      <path d="M13 3 4 14h6l-1 7 9-11h-6z" />
    </svg>
  ),
  flow: (
    <svg viewBox="0 0 24 24">
      <rect x="3" y="4" width="6" height="5" rx="1" />
      <rect x="15" y="9" width="6" height="5" rx="1" />
      <rect x="3" y="15" width="6" height="5" rx="1" />
      <path d="M9 6.5h3a2 2 0 0 1 2 2v3M9 17.5h3a2 2 0 0 0 2-2v-3" />
    </svg>
  ),
  doc: (
    <svg viewBox="0 0 24 24">
      <path d="M6 3h8l4 4v14H6z" /><path d="M14 3v4h4" />
      <path d="M9 12h6M9 16h6" />
    </svg>
  ),
  layers: (
    <svg viewBox="0 0 24 24">
      <path d="M12 3 3 8l9 5 9-5z" /><path d="M3 13l9 5 9-5" />
    </svg>
  ),
  eye: (
    <svg viewBox="0 0 24 24">
      <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12z" />
      <circle cx="12" cy="12" r="2.5" />
    </svg>
  ),
  terminal: (
    <svg viewBox="0 0 24 24">
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M7 9l3 3-3 3M13 15h4" />
    </svg>
  ),
  network: (
    <svg viewBox="0 0 24 24">
      <circle cx="6" cy="6" r="2" /><circle cx="18" cy="6" r="2" />
      <circle cx="6" cy="18" r="2" /><circle cx="18" cy="18" r="2" />
      <circle cx="12" cy="12" r="2.4" />
      <path d="M7.5 7.5l3 3M16.5 7.5l-3 3M7.5 16.5l3-3M16.5 16.5l-3-3" />
    </svg>
  ),
  translate: (
    <svg viewBox="0 0 24 24">
      <path d="M4 5h7M7.5 5v1.5C7.5 10 5.5 13 3 14M5 9c.5 2.5 3 4.5 5.5 5" />
      <path d="M13 20l3.5-9 3.5 9M14.2 17h4.6" />
    </svg>
  ),
  chat: (
    <svg viewBox="0 0 24 24">
      <path d="M4 5h16v10H9l-4 4V5z" /><circle cx="9" cy="10" r="1.3" />
      <path d="M13 12l2-2 2 2.5" />
    </svg>
  ),
  chart: (
    <svg viewBox="0 0 24 24">
      <path d="M4 4v16h16" /><path d="M8 14l3-4 3 3 4-6" />
    </svg>
  ),
  mic: (
    <svg viewBox="0 0 24 24">
      <rect x="9" y="3" width="6" height="11" rx="3" />
      <path d="M5 11a7 7 0 0 0 14 0M12 18v3M9 21h6" />
    </svg>
  ),
  people: (
    <svg viewBox="0 0 24 24">
      <circle cx="9" cy="8" r="3" />
      <path d="M3 20c0-3.5 3-5 6-5s6 1.5 6 5" />
      <circle cx="17" cy="9" r="2.2" />
      <path d="M16 14c3 .3 5 1.8 5 6" />
    </svg>
  ),
  mail: (
    <svg viewBox="0 0 24 24">
      <rect x="3" y="6" width="13" height="12" rx="2" />
      <path d="M3 8l6.5 5L16 8" />
      <path d="M19 9a4 4 0 0 1 0 6M21.5 7a7 7 0 0 1 0 10" />
    </svg>
  ),
  play: (
    <svg viewBox="0 0 24 24">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M10 9l5 3-5 3z" />
    </svg>
  ),
  chip: (
    <svg viewBox="0 0 24 24">
      <rect x="7" y="7" width="10" height="10" rx="1.5" />
      <path d="M10 3v3M14 3v3M10 18v3M14 18v3M3 10h3M3 14h3M18 10h3M18 14h3" />
    </svg>
  ),
  headset: (
    <svg viewBox="0 0 24 24">
      <path d="M5 13v-1a7 7 0 0 1 14 0v1" />
      <rect x="3" y="13" width="4" height="6" rx="1.5" />
      <rect x="17" y="13" width="4" height="6" rx="1.5" />
      <path d="M19 19a4 4 0 0 1-4 3h-2" />
    </svg>
  ),
};

export default function Comic() {
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    gsap.registerPlugin(ScrollTrigger);

    const ac = new AbortController();
    const signal = ac.signal;
    let killed = false;
    let rafId = 0;
    const intervals: number[] = [];

    /* ============================================================
       3D SCENE — CITY + HERO ON ROOFTOP + SCROLL-FIRED WEB
    ============================================================ */
    const canvas = document.getElementById("gl") as HTMLCanvasElement;
    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
    });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.setSize(innerWidth, innerHeight);
    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0xfbfaf5, 26, 60);
    const camera = new THREE.PerspectiveCamera(
      55,
      innerWidth / innerHeight,
      0.1,
      200
    );
    camera.position.set(-2, 3.5, 14);

    const INK = 0x15151c,
      RED = 0xe0202f;

    /* ---------- CITY SKYLINE ---------- */
    function windowTexture(w: number, h: number) {
      const c = document.createElement("canvas");
      c.width = 64;
      c.height = 128;
      const x = c.getContext("2d")!;
      x.fillStyle = "#EFEBDE";
      x.fillRect(0, 0, 64, 128);
      x.fillStyle = "rgba(21,21,28,.8)";
      for (let r = 8; r < 124; r += 14)
        for (let col = 8; col < 60; col += 14) {
          if (Math.random() < 0.72) x.fillRect(col, r, 7, 8);
          else {
            x.fillStyle = "rgba(255,196,0,.9)";
            x.fillRect(col, r, 7, 8);
            x.fillStyle = "rgba(21,21,28,.8)";
          }
        }
      const t = new THREE.CanvasTexture(c);
      t.repeat.set(
        Math.max(1, Math.round(w / 1.4)),
        Math.max(1, Math.round(h / 2.4))
      );
      t.wrapS = t.wrapT = THREE.RepeatWrapping;
      return t;
    }
    const city = new THREE.Group();
    const buildingDefs = [
      [-13, 3, 7, -6],
      [-9.5, 2.6, 10, -5],
      [-6, 3.4, 14, -4.5],
      [-2.4, 2.4, 8, -6.5],
      [0.8, 3, 11, -5.5],
      [4.4, 2.8, 9, -6],
      [8.2, 3.6, 12.5, -2.6],
      [12.6, 3, 8, -6.2],
      [16.2, 3.4, 10.5, -5.4],
      [-17, 3, 9, -7],
      [19.8, 2.8, 7.5, -7],
    ];
    const HERO_BIDX = 6,
      HERO_BH = 12.5;
    let heroBuilding: THREE.Mesh = null!;
    buildingDefs.forEach((d, i) => {
      const [bx, bw, bh, bz] = d;
      const g = new THREE.BoxGeometry(bw, bh, bw);
      const m = new THREE.Mesh(
        g,
        new THREE.MeshBasicMaterial({ map: windowTexture(bw, bh) })
      );
      m.position.set(bx, bh / 2 - 4.5, bz);
      city.add(m);
      const edges = new THREE.LineSegments(
        new THREE.EdgesGeometry(g),
        new THREE.LineBasicMaterial({
          color: INK,
          transparent: true,
          opacity: 0.9,
        })
      );
      edges.position.copy(m.position);
      city.add(edges);
      const ledge = new THREE.Mesh(
        new THREE.BoxGeometry(bw + 0.3, 0.22, bw + 0.3),
        new THREE.MeshBasicMaterial({ color: INK })
      );
      ledge.position.set(bx, bh - 4.5 + 0.11, bz);
      city.add(ledge);
      if (i === HERO_BIDX) heroBuilding = m;
    });
    scene.add(city);

    /* distant skyline */
    const farRow = new THREE.Group();
    for (let i = 0; i < 16; i++) {
      const w = 2 + Math.random() * 2.5,
        h = 4 + Math.random() * 8;
      const m = new THREE.Mesh(
        new THREE.PlaneGeometry(w, h),
        new THREE.MeshBasicMaterial({
          color: 0xd9d4c4,
          transparent: true,
          opacity: 0.55,
        })
      );
      m.position.set(-22 + i * 3, h / 2 - 4.5, -16);
      farRow.add(m);
    }
    scene.add(farRow);

    /* comic clouds */
    const clouds = new THREE.Group();
    for (let i = 0; i < 4; i++) {
      const cg = new THREE.Group();
      for (let b = 0; b < 4; b++) {
        const s = new THREE.Mesh(
          new THREE.SphereGeometry(0.7 + Math.random() * 0.5, 10, 10),
          new THREE.MeshBasicMaterial({ color: 0xffffff })
        );
        s.position.set(b * 0.9 - 1.3, Math.random() * 0.3, 0);
        cg.add(s);
        const o = new THREE.LineSegments(
          new THREE.EdgesGeometry(s.geometry),
          new THREE.LineBasicMaterial({
            color: INK,
            transparent: true,
            opacity: 0.12,
          })
        );
        o.position.copy(s.position);
        cg.add(o);
      }
      cg.position.set(-14 + i * 9, 6.5 + Math.random() * 3, -10 - Math.random() * 4);
      cg.userData = { sp: 0.08 + Math.random() * 0.12 };
      clouds.add(cg);
    }
    scene.add(clouds);

    /* ---------- HERO: EXTRUDED VECTOR SILHOUETTE (paper-cut comic hero) ----------
       Real 2D shapes (capsule limbs, circle joints) extruded with a clean bevel,
       assembled into a crouched web-firing pose, then stood up facing the camera. */
    const BLUE = 0x2342d6;
    const hero = new THREE.Group();
    const inkMat = new THREE.MeshBasicMaterial({ color: INK });
    const blueMat = new THREE.MeshBasicMaterial({ color: BLUE });
    const redMat = new THREE.MeshBasicMaterial({ color: RED });

    function roundRect(w: number, h: number, r: number) {
      const s = new THREE.Shape();
      const x = -w / 2,
        y = -h / 2;
      s.moveTo(x + r, y);
      s.lineTo(x + w - r, y);
      s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0, false);
      s.lineTo(x + w, y + h - r);
      s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2, false);
      s.lineTo(x + r, y + h);
      s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI, false);
      s.lineTo(x, y + r);
      s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5, false);
      return s;
    }
    function circleShape(r: number) {
      const s = new THREE.Shape();
      s.absarc(0, 0, r, 0, Math.PI * 2, false);
      return s;
    }
    function ringShape(ro: number, ri: number) {
      const s = circleShape(ro);
      const h = new THREE.Path();
      h.absarc(0, 0, ri, 0, Math.PI * 2, true);
      s.holes.push(h);
      return s;
    }
    const EX = {
      depth: 0.26,
      bevelEnabled: true,
      bevelThickness: 0.04,
      bevelSize: 0.04,
      bevelSegments: 2,
    };
    const FLAT = { depth: 0.06, bevelEnabled: false };
    function piece(
      shape: THREE.Shape,
      x: number,
      y: number,
      rz = 0,
      mat: THREE.Material = inkMat,
      zoff = 0,
      flat = false
    ) {
      const g = new THREE.ExtrudeGeometry(shape, flat ? FLAT : EX);
      g.translate(0, 0, -(flat ? FLAT.depth : EX.depth) / 2);
      const m = new THREE.Mesh(g, mat);
      m.position.set(x, y, zoff);
      m.rotation.z = rz;
      hero.add(m);
      return m;
    }
    // a limb = vertical capsule (rounded rect), centred, rotated into place
    const limb = (len: number, r: number) => roundRect(2 * r, len + 2 * r, r);

    // ---- body (ink) ----
    piece(limb(0.62, 0.28), 0.01, 1.28, 0.02); // torso
    piece(limb(0.32, 0.16), 0, 0.9, Math.PI / 2); // hips
    // firing arm (raised toward emitter, upper-right)
    piece(limb(0.36, 0.11), 0.475, 1.66, -1.345); // upper
    piece(limb(0.36, 0.09), 0.8, 1.8, -0.983); // fore
    piece(circleShape(0.16), 0.3, 1.62); // shoulder R
    piece(circleShape(0.11), 0.65, 1.7); // elbow R
    // support arm (lowered, left)
    piece(limb(0.42, 0.1), -0.39, 1.4, 2.64); // upper
    piece(limb(0.26, 0.085), -0.52, 1.07, 2.94); // fore
    piece(circleShape(0.16), -0.28, 1.6); // shoulder L
    piece(circleShape(0.11), -0.5, 1.2); // elbow L
    piece(circleShape(0.1), -0.55, 0.95); // hand L
    // right leg (forward, planted)
    piece(limb(0.34, 0.13), 0.24, 0.67, -2.81); // thigh
    piece(limb(0.4, 0.11), 0.3, 0.28, Math.PI); // shin
    piece(circleShape(0.13), 0.3, 0.5); // knee R
    piece(limb(0.3, 0.09), 0.42, 0.05, Math.PI / 2); // foot R
    // left leg (braced back)
    piece(limb(0.34, 0.13), -0.27, 0.67, 2.76); // thigh
    piece(limb(0.4, 0.11), -0.4, 0.28, 3.0); // shin
    piece(circleShape(0.13), -0.34, 0.5); // knee L
    piece(limb(0.3, 0.09), -0.5, 0.05, Math.PI / 2); // foot L
    // head
    piece(circleShape(0.33), 0.08, 1.92); // head
    // ---- accents: clean eye-visor + the meaningful firing emitter only ----
    piece(roundRect(0.28, 0.07, 0.035), 0.1, 1.97, -0.06, blueMat, 0.2, true); // eye visor slit
    piece(circleShape(0.14), 0.95, 1.9, 0, redMat, 0.2, true); // emitter
    piece(ringShape(0.22, 0.16), 0.95, 1.9, 0, blueMat, 0.14, true); // emitter ring
    hero.scale.setScalar(1.8);
    const perch = new THREE.Vector3(
      heroBuilding.position.x - 0.4,
      heroBuilding.position.y + HERO_BH / 2 + 0.25,
      heroBuilding.position.z + 1.2
    );
    hero.position.copy(perch);
    const HERO_BASE_ROT = 0.18; // face the camera (cutout reads as a clean silhouette)
    hero.rotation.y = HERO_BASE_ROT;
    scene.add(hero);
    const handLocal = new THREE.Vector3(0.95, 1.9, 0.16);
    function handWorld() {
      return hero.localToWorld(handLocal.clone());
    }

    /* ---------- GIANT COMIC MOON ---------- */
    const moon = new THREE.Group();
    const moonDisc = new THREE.Mesh(
      new THREE.CircleGeometry(4.6, 48),
      new THREE.MeshBasicMaterial({ color: 0xffe9a8 })
    );
    const moonRing = new THREE.Mesh(
      new THREE.RingGeometry(4.6, 4.78, 48),
      new THREE.MeshBasicMaterial({ color: INK })
    );
    const moonRing2 = new THREE.Mesh(
      new THREE.RingGeometry(5.1, 5.16, 48),
      new THREE.MeshBasicMaterial({ color: INK, transparent: true, opacity: 0.35 })
    );
    moon.add(moonDisc, moonRing, moonRing2);
    for (let i = 0; i < 7; i++) {
      const cr = new THREE.Mesh(
        new THREE.CircleGeometry(0.22 + Math.random() * 0.4, 20),
        new THREE.MeshBasicMaterial({ color: 0xf3d67c })
      );
      const a = Math.random() * Math.PI * 2,
        r = Math.random() * 3.4;
      cr.position.set(Math.cos(a) * r, Math.sin(a) * r, 0.01);
      moon.add(cr);
    }
    moon.position.set(perch.x + 0.6, perch.y + 2.6, perch.z - 6.5);
    scene.add(moon);

    /* ---------- THE WEB ---------- */
    const WEB_SEGS = 900,
      RADIAL = 6;
    function buildWebCurve() {
      const h = handWorld();
      const pts = [
        h,
        h.clone().add(new THREE.Vector3(-3.2, 2.6, 1.2)),
        new THREE.Vector3(3.5, 8, -1),
        new THREE.Vector3(-1, 5, 2.5),
        new THREE.Vector3(-6, 9, -2),
        new THREE.Vector3(-11, 5.5, 3),
        new THREE.Vector3(-16, 10, -3),
        new THREE.Vector3(-21, 6.5, 2),
        new THREE.Vector3(-27, 10.5, -4),
        new THREE.Vector3(-33, 7.5, 1),
      ];
      return new THREE.CatmullRomCurve3(pts);
    }
    const webCurve = buildWebCurve();
    const webGeo = new THREE.TubeGeometry(webCurve, WEB_SEGS, 0.045, RADIAL, false);
    const web = new THREE.Mesh(webGeo, new THREE.MeshBasicMaterial({ color: INK }));
    web.geometry.setDrawRange(0, 0);
    scene.add(web);
    const web2 = new THREE.Mesh(
      new THREE.TubeGeometry(webCurve, WEB_SEGS, 0.016, RADIAL, false),
      new THREE.MeshBasicMaterial({ color: RED })
    );
    web2.position.y = 0.09;
    web2.geometry.setDrawRange(0, 0);
    scene.add(web2);

    const tip = new THREE.Mesh(
      new THREE.SphereGeometry(0.14, 10, 10),
      new THREE.MeshBasicMaterial({ color: RED })
    );
    const tipRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.3, 0.02, 6, 24),
      new THREE.MeshBasicMaterial({ color: INK, transparent: true, opacity: 0.7 })
    );
    scene.add(tip, tipRing);

    const checkpoints: THREE.Group[] = [];
    [0.22, 0.45, 0.68, 0.9].forEach((at) => {
      const grp = new THREE.Group();
      const SP = 10;
      for (let s = 0; s < SP; s++) {
        const a = (s / SP) * Math.PI * 2;
        const g = new THREE.BufferGeometry().setFromPoints([
          new THREE.Vector3(0, 0, 0),
          new THREE.Vector3(Math.cos(a) * 0.9, Math.sin(a) * 0.9, 0),
        ]);
        grp.add(
          new THREE.Line(
            g,
            new THREE.LineBasicMaterial({ color: INK, transparent: true, opacity: 0.8 })
          )
        );
      }
      for (let r = 0.25; r <= 0.85; r += 0.2) {
        const ringPts: THREE.Vector3[] = [];
        for (let s = 0; s <= SP; s++) {
          const a = (s / SP) * Math.PI * 2;
          ringPts.push(new THREE.Vector3(Math.cos(a) * r, Math.sin(a) * r, 0));
        }
        grp.add(
          new THREE.Line(
            new THREE.BufferGeometry().setFromPoints(ringPts),
            new THREE.LineBasicMaterial({ color: INK, transparent: true, opacity: 0.6 })
          )
        );
      }
      const p = webCurve.getPointAt(at);
      grp.position.copy(p);
      grp.scale.setScalar(0);
      grp.userData = { at, shown: false };
      scene.add(grp);
      checkpoints.push(grp);
    });

    /* ---------- scroll drives the web ---------- */
    let webProgress = 0,
      webTarget = 0;
    function setHud(p: number) {
      const el = document.getElementById("hudWeb");
      if (el) el.textContent = String(Math.round(p * 100)).padStart(3, "0") + "%";
    }
    addEventListener(
      "scroll",
      () => {
        const h = document.documentElement;
        const p = h.scrollTop / (h.scrollHeight - h.clientHeight);
        webTarget = p;
        const pf = document.getElementById("progFill");
        if (pf) pf.style.width = p * 100 + "%";
        const hs = document.getElementById("hudScroll");
        if (hs) hs.textContent = String(Math.round(p * 100)).padStart(3, "0") + "%";
      },
      { passive: true, signal }
    );

    const camBase = { x: 0, y: 5, z: 14 };
    const mouse = { x: 0, y: 0 };
    addEventListener(
      "pointermove",
      (e) => {
        mouse.x = e.clientX / innerWidth - 0.5;
        mouse.y = e.clientY / innerHeight - 0.5;
      },
      { signal }
    );

    /* ---------- CLICK = hero fires a quick web ---------- */
    const shots: { mesh: THREE.Mesh; seg: number; t: number }[] = [];
    const WORDS = ["THWACK!", "BAM!", "ZAP!", "GOTCHA!", "SNAP!"];
    function comicBurst(x: number, y: number) {
      const el = document.createElement("div");
      el.className = "burst";
      el.style.left = x + "px";
      el.style.top = y + "px";
      const word = WORDS[Math.floor(Math.random() * WORDS.length)];
      const col = Math.random() < 0.5 ? "#E0202F" : "#2342D6";
      el.innerHTML = `<svg viewBox="0 0 100 100"><polygon points="50,2 58,30 88,12 70,38 98,46 70,56 86,84 56,68 50,98 42,68 14,86 30,56 2,48 30,40 12,12 42,30" fill="${col}" stroke="#15151C" stroke-width="3"/></svg><b>${word}</b>`;
      document.body.appendChild(el);
      gsap.fromTo(el, { scale: 0, rotate: -20 }, { scale: 1, rotate: 6, duration: 0.35, ease: "back.out(3)" });
      gsap.to(el, { scale: 0, opacity: 0, duration: 0.3, delay: 0.55, ease: "back.in(2)", onComplete: () => el.remove() });
    }
    function webSplat(x: number, y: number) {
      const el = document.createElement("div");
      el.className = "websplat";
      el.style.left = x + "px";
      el.style.top = y + "px";
      let spokes = "",
        rings = "";
      for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2;
        spokes += `<line x1="60" y1="60" x2="${60 + Math.cos(a) * 56}" y2="${60 + Math.sin(a) * 56}"/>`;
      }
      for (let r = 14; r <= 52; r += 13) {
        let d = "";
        for (let i = 0; i <= 10; i++) {
          const a = (i / 10) * Math.PI * 2;
          d += (i === 0 ? "M" : "L") + (60 + Math.cos(a) * r) + "," + (60 + Math.sin(a) * r);
        }
        rings += `<path d="${d}Z" fill="none"/>`;
      }
      el.innerHTML = `<svg width="120" height="120" viewBox="0 0 120 120" stroke="#15151C" stroke-width="1.6" opacity=".75">${spokes}${rings}</svg>`;
      document.body.appendChild(el);
      gsap.fromTo(el, { scale: 0.2, opacity: 1, rotate: Math.random() * 40 - 20 }, { scale: 1, duration: 0.3, ease: "back.out(2)" });
      gsap.to(el, { opacity: 0, scale: 1.15, duration: 0.6, delay: 0.5, onComplete: () => el.remove() });
    }
    addEventListener(
      "pointerdown",
      (e) => {
        const v = new THREE.Vector3(
          (e.clientX / innerWidth) * 2 - 1,
          -(e.clientY / innerHeight) * 2 + 1,
          0.5
        ).unproject(camera);
        const dir = v.sub(camera.position).normalize();
        const target = camera.position.clone().add(dir.multiplyScalar(13));
        const start = handWorld();
        const mid = start.clone().lerp(target, 0.5).add(new THREE.Vector3(0, 1.2, 0));
        const curve = new THREE.CatmullRomCurve3([start, mid, target]);
        const SEG = 60;
        const g = new THREE.TubeGeometry(curve, SEG, 0.03, 5, false);
        g.setDrawRange(0, 0);
        const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: RED }));
        scene.add(m);
        shots.push({ mesh: m, seg: SEG, t: 0 });
        gsap.fromTo(hero.rotation, { z: 0 }, { z: -0.06, duration: 0.08, yoyo: true, repeat: 1 });
        comicBurst(e.clientX, e.clientY);
        webSplat(e.clientX, e.clientY);
      },
      { signal }
    );

    /* ---------- render loop ---------- */
    const clock = new THREE.Clock();
    function tick() {
      const dt = clock.getDelta(),
        t = clock.getElapsedTime();

      // visible idle: bob, balance-sway, and a slow aim drift so the droid clearly moves
      hero.position.y = perch.y + Math.sin(t * 1.5) * 0.13 - 0.04;
      hero.position.x = perch.x + Math.sin(t * 0.7) * 0.06;
      hero.rotation.y = HERO_BASE_ROT + Math.sin(t * 0.6) * 0.13 + mouse.x * 0.2;
      hero.rotation.z = Math.sin(t * 0.9) * 0.035;
      moon.lookAt(camera.position);
      const mp = 1 + Math.sin(t * 1.2) * 0.015;
      moon.scale.set(mp, mp, mp);

      webProgress += (webTarget - webProgress) * 0.08;
      const segsOn = Math.floor(webProgress * WEB_SEGS);
      web.geometry.setDrawRange(0, Math.max(0, segsOn * RADIAL * 6));
      web2.geometry.setDrawRange(0, Math.max(0, segsOn * RADIAL * 6));
      setHud(webProgress);

      const tp = webCurve.getPointAt(Math.max(0.001, Math.min(0.999, webProgress)));
      tip.position.copy(tp);
      tip.scale.setScalar(1 + Math.sin(t * 8) * 0.18);
      tipRing.position.copy(tp);
      tipRing.rotation.z = t * 3;
      tipRing.rotation.y = t * 2;
      tipRing.scale.setScalar(1 + Math.sin(t * 5) * 0.12);

      web.rotation.z = Math.sin(t * 0.8) * 0.012 + mouse.y * 0.02;
      web2.rotation.z = web.rotation.z;

      checkpoints.forEach((cp) => {
        if (!cp.userData.shown && webProgress > cp.userData.at) {
          cp.userData.shown = true;
          gsap.to(cp.scale, { x: 1, y: 1, z: 1, duration: 0.6, ease: "back.out(2.5)" });
        }
        if (cp.userData.shown && webProgress < cp.userData.at - 0.03) {
          cp.userData.shown = false;
          gsap.to(cp.scale, { x: 0, y: 0, z: 0, duration: 0.3 });
        }
        cp.lookAt(camera.position);
      });

      const followX = THREE.MathUtils.lerp(camBase.x, tp.x * 0.55, webProgress);
      const followY = THREE.MathUtils.lerp(camBase.y, 2.5 + tp.y * 0.35, webProgress);
      const followZ = THREE.MathUtils.lerp(camBase.z, 15.5, webProgress);
      camera.position.x += (followX + mouse.x * 1.6 - camera.position.x) * 0.05;
      camera.position.y += (followY - mouse.y * 1.0 - camera.position.y) * 0.05;
      camera.position.z += (followZ - camera.position.z) * 0.05;
      const lookStart = new THREE.Vector3(perch.x - 4.6, perch.y - 2.2, perch.z);
      const look = new THREE.Vector3().lerpVectors(lookStart, tp, Math.min(1, webProgress * 1.25 + 0.05));
      camera.lookAt(look);

      clouds.children.forEach((c) => {
        c.position.x += (c.userData.sp as number) * dt;
        if (c.position.x > 22) c.position.x = -22;
      });

      for (let i = shots.length - 1; i >= 0; i--) {
        const s = shots[i];
        s.t += dt * 3.2;
        const on = Math.min(1, s.t);
        s.mesh.geometry.setDrawRange(0, Math.floor(on * s.seg) * 5 * 6);
        if (s.t > 1.4) {
          const mat = s.mesh.material as THREE.MeshBasicMaterial;
          mat.transparent = true;
          mat.opacity = Math.max(0, 1 - (s.t - 1.4) * 2);
          if (mat.opacity <= 0) {
            scene.remove(s.mesh);
            s.mesh.geometry.dispose();
            shots.splice(i, 1);
          }
        }
      }

      renderer.render(scene, camera);
      if (!reduceMotion && !killed) rafId = requestAnimationFrame(tick);
    }
    addEventListener(
      "resize",
      () => {
        camera.aspect = innerWidth / innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(innerWidth, innerHeight);
      },
      { signal }
    );

    /* ============================================================
       CURSOR WEB TRAIL (2D)
    ============================================================ */
    const trailC = document.getElementById("webTrail") as HTMLCanvasElement;
    const txc = trailC.getContext("2d")!;
    function sizeTrail() {
      trailC.width = innerWidth;
      trailC.height = innerHeight;
    }
    sizeTrail();
    addEventListener("resize", sizeTrail, { signal });
    const trail: { x: number; y: number }[] = [];
    addEventListener(
      "pointermove",
      (e) => {
        trail.unshift({ x: e.clientX, y: e.clientY });
        if (trail.length > 26) trail.pop();
      },
      { signal }
    );
    (function trailLoop() {
      if (killed) return;
      txc.clearRect(0, 0, trailC.width, trailC.height);
      if (trail.length > 2 && !reduceMotion) {
        for (let i = 1; i < trail.length; i++) {
          const f = 1 - i / trail.length;
          txc.strokeStyle = `rgba(224,32,47,${f * 0.5})`;
          txc.lineWidth = f * 3;
          txc.beginPath();
          txc.moveTo(trail[i - 1].x, trail[i - 1].y);
          txc.lineTo(trail[i].x, trail[i].y);
          txc.stroke();
          if (i % 5 === 0) {
            txc.strokeStyle = `rgba(21,21,28,${f * 0.3})`;
            txc.lineWidth = 1;
            const dx = trail[i].x - trail[i - 1].x,
              dy = trail[i].y - trail[i - 1].y,
              L = Math.hypot(dx, dy) || 1;
            const nx = (-dy / L) * 7 * f,
              ny = (dx / L) * 7 * f;
            txc.beginPath();
            txc.moveTo(trail[i].x - nx, trail[i].y - ny);
            txc.lineTo(trail[i].x + nx, trail[i].y + ny);
            txc.stroke();
          }
        }
      }
      requestAnimationFrame(trailLoop);
    })();

    /* ============================================================
       LOADER → ENTRANCE
    ============================================================ */
    const statuses = [
      "COMPILING MODELS…",
      "LOADING WEIGHTS…",
      "SPINNING UP AGENTS…",
      "INKING THE SKYLINE…",
      "READY TO SHIP!",
    ];
    let progress = 0,
      si = 0;
    const loadFill = document.getElementById("loadFill")!;
    const loadStatus = document.getElementById("loadStatus")!;
    const loadInt = window.setInterval(() => {
      progress = Math.min(100, progress + Math.random() * 14);
      loadFill.style.width = progress + "%";
      if ((progress / 100) * statuses.length > si && si < statuses.length - 1) {
        si++;
        loadStatus.textContent = statuses[si];
      }
      if (progress >= 100) {
        clearInterval(loadInt);
        loadStatus.textContent = statuses[statuses.length - 1];
        setTimeout(launch, 400);
      }
    }, 110);
    intervals.push(loadInt);

    function launch() {
      document.getElementById("loader")?.classList.add("done");
      tick();
      if (reduceMotion) {
        renderer.render(scene, camera);
        return;
      }
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
      tl.to(".hero h1 .row span", { y: 0, rotateX: 0, duration: 1.4, stagger: 0.15, ease: "back.out(1.4)" }, 0.2)
        .to(".hero-tag", { opacity: 1, duration: 1 }, 0.5)
        .to(".hero-sub", { opacity: 1, duration: 1 }, 1)
        .to(".hero-actions", { opacity: 1, duration: 1 }, 1.2)
        .to(".hero-meta", { opacity: 1, duration: 1 }, 1.4)
        .from(camera.position, { z: 24, y: 8, duration: 2.6, ease: "power3.out" }, 0);
      scrambleText(document.getElementById("scrambleTag")!);
    }

    /* ---------- 3D HERO TEXT ---------- */
    const h13d = document.getElementById("h13d")!;
    document.querySelectorAll(".hero h1 .row").forEach((r, i) => {
      (r as HTMLElement).style.transform = `translateZ(${i * 38}px)`;
    });
    addEventListener(
      "pointermove",
      (e) => {
        if (reduceMotion) return;
        const x = e.clientX / innerWidth - 0.5,
          y = e.clientY / innerHeight - 0.5;
        gsap.to(h13d, { rotateY: x * 14, rotateX: -y * 10, duration: 0.8, ease: "power2.out", transformPerspective: 1100 });
      },
      { signal }
    );
    gsap.to(h13d, { y: -8, duration: 2.6, yoyo: true, repeat: -1, ease: "sine.inOut" });

    /* ---------- TEXT SCRAMBLE ---------- */
    const CHARS = "!<>-_\\/[]{}—=+*^?#01";
    function scrambleText(el: HTMLElement) {
      const original = el.dataset.original || el.textContent || "";
      el.dataset.original = original;
      let frame = 0;
      const total = 40;
      const timer = window.setInterval(() => {
        frame++;
        el.textContent = original
          .split("")
          .map((ch, i) => {
            if (ch === " ") return " ";
            if (i < (frame / total) * original.length) return ch;
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join("");
        if (frame >= total) {
          el.textContent = original;
          clearInterval(timer);
        }
      }, 30);
      intervals.push(timer);
    }

    /* ---------- SCROLL FX ---------- */
    gsap.utils.toArray<HTMLElement>(".reveal").forEach((el) => {
      gsap.to(el, { opacity: 1, y: 0, duration: 1.1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%" } });
    });
    gsap.utils.toArray<HTMLElement>(".flip3d").forEach((el) => {
      gsap.to(el, { opacity: 1, rotateX: 0, y: 0, duration: 1.3, ease: "back.out(1.5)", transformPerspective: 900, scrollTrigger: { trigger: el, start: "top 86%" } });
    });
    gsap.utils.toArray<HTMLElement>(".num[data-count]").forEach((el) => {
      const target = +el.dataset.count!;
      const suffix = el.dataset.suffix || "";
      ScrollTrigger.create({
        trigger: el,
        start: "top 90%",
        once: true,
        onEnter: () => {
          gsap.fromTo(
            el,
            { innerText: 0 },
            {
              innerText: target,
              duration: 2,
              ease: "power2.out",
              snap: { innerText: 1 },
              onUpdate() {
                el.textContent = Math.floor(+el.textContent!) + suffix;
              },
              onComplete() {
                el.textContent = target + suffix;
              },
            }
          );
        },
      });
    });
    const skewSet = gsap.quickSetter(".skew-wrap", "skewY", "deg");
    ScrollTrigger.create({
      onUpdate(self) {
        const v = Math.max(-4, Math.min(4, self.getVelocity() / -450));
        skewSet(v);
        gsap.to(".skew-wrap", { skewY: 0, duration: 0.7, ease: "power3.out", overwrite: true });
      },
    });
    gsap.utils.toArray<HTMLElement>(".card").forEach((c, i) => {
      gsap.fromTo(c, { y: 60 * (i % 2 ? 1 : -0.4) }, { y: 0, scrollTrigger: { trigger: ".cards", start: "top 95%", end: "top 30%", scrub: 1 } });
    });

    /* ---------- CURSOR + MAGNETIC + TILT ---------- */
    const dot = document.querySelector(".cursor-dot") as HTMLElement;
    const ring = document.querySelector(".cursor-ring") as HTMLElement;
    const label = document.getElementById("cursorLabel")!;
    let rx = 0,
      ry = 0;
    addEventListener(
      "pointermove",
      (e) => {
        dot.style.transform = `translate(${e.clientX}px,${e.clientY}px) translate(-50%,-50%)`;
        label.style.left = e.clientX + "px";
        label.style.top = e.clientY + "px";
        rx = e.clientX;
        ry = e.clientY;
      },
      { signal }
    );
    (function ringLoop() {
      if (killed) return;
      const cur = ring.getBoundingClientRect();
      const cx = cur.left + cur.width / 2,
        cy = cur.top + cur.height / 2;
      ring.style.transform = `translate(${cx + (rx - cx) * 0.18}px,${cy + (ry - cy) * 0.18}px) translate(-50%,-50%)`;
      requestAnimationFrame(ringLoop);
    })();
    document.querySelectorAll<HTMLElement>(".hoverable,a,button").forEach((el) => {
      el.addEventListener(
        "pointerenter",
        () => {
          ring.classList.add("hovering");
          if (el.dataset.label) {
            label.textContent = el.dataset.label;
            label.style.opacity = "1";
          }
        },
        { signal }
      );
      el.addEventListener(
        "pointerleave",
        () => {
          ring.classList.remove("hovering");
          label.style.opacity = "0";
        },
        { signal }
      );
    });
    document.querySelectorAll<HTMLElement>(".magnetic").forEach((btn) => {
      btn.addEventListener(
        "pointermove",
        (e) => {
          const r = btn.getBoundingClientRect();
          gsap.to(btn, { x: (e.clientX - r.left - r.width / 2) * 0.32, y: (e.clientY - r.top - r.height / 2) * 0.32, duration: 0.4 });
        },
        { signal }
      );
      btn.addEventListener("pointerleave", () => gsap.to(btn, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1,.4)" }), { signal });
    });
    document.querySelectorAll<HTMLElement>(".card").forEach((card) => {
      card.addEventListener(
        "pointermove",
        (e) => {
          const r = card.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width,
            py = (e.clientY - r.top) / r.height;
          card.style.setProperty("--mx", px * 100 + "%");
          card.style.setProperty("--my", py * 100 + "%");
          gsap.to(card, { rotateY: (px - 0.5) * 16, rotateX: (0.5 - py) * 16, duration: 0.5, ease: "power2.out", transformPerspective: 1000 });
        },
        { signal }
      );
      card.addEventListener("pointerleave", () => gsap.to(card, { rotateX: 0, rotateY: 0, duration: 0.8, ease: "elastic.out(1,.5)" }), { signal });
    });

    /* ---------- CLEANUP ---------- */
    return () => {
      killed = true;
      ac.abort();
      cancelAnimationFrame(rafId);
      intervals.forEach((i) => clearInterval(i));
      ScrollTrigger.getAll().forEach((s) => s.kill());
      gsap.globalTimeline.clear();
      renderer.dispose();
      document.querySelectorAll(".burst,.websplat").forEach((e) => e.remove());
    };
  }, []);

  const I = ICONS;
  const PROJECTS = [
    {
      cat: "Context",
      title: "Memori",
      icon: I.brain,
      desc: "Intent-aware context management system that decides what an agent should remember, retrieve, and forget — keeping long-running LLM sessions coherent and cheap.",
      chips: ["Context Eng.", "Memory", "LLM"],
      href: "https://github.com/Vatsa10/memori",
    },
    {
      cat: "Agents",
      title: "AutoSteer",
      icon: I.hub,
      desc: "Multi-agent orchestration that routes every request through the right specialist across 42 agents — dynamic dispatch instead of one monolithic prompt.",
      chips: ["Orchestration", "Routing", "Multi-Agent"],
      href: "https://github.com/Vatsa10/AutoSteer",
    },
    {
      cat: "Research",
      title: "Deep Research",
      icon: I.search,
      desc: "Deep-research-as-a-service: multi-agent investigation with async DAG execution, parallel source gathering, and synthesised long-form answers.",
      chips: ["Async DAG", "Multi-Agent", "RAG"],
      href: "https://github.com/Vatsa10/Deep-Research",
    },
    {
      cat: "SLM Training",
      title: "AutoSLM",
      icon: I.sliders,
      desc: "Implementation of the Pioneer Agent paradigm — continual self-improvement of small language models in production, learning from their own deployment traffic.",
      chips: ["SLM", "Continual", "RL Loop"],
      href: "https://github.com/Vatsa10/autoslm",
    },
    {
      cat: "Infra",
      title: "TurboVecQuant",
      icon: I.cube,
      desc: "A vector index built on TurboQuant, written in Rust with Python bindings — quantised ANN search engineered for throughput and tight memory.",
      chips: ["Rust", "ANN", "Quantization"],
      href: "https://github.com/Vatsa10/turbovecquant",
    },
    {
      cat: "From Scratch",
      title: "Rustformer",
      icon: I.gear,
      desc: "A full transformer architecture implemented from scratch in Rust for inference research — attention, KV cache, and tokenizer, no framework crutches.",
      chips: ["Rust", "Transformer", "Inference"],
      href: "https://github.com/Vatsa10/Rustformer",
    },
    {
      cat: "Automation",
      title: "PersonAI",
      icon: I.bolt,
      desc: "Personal agent automating Gmail, Calendar, and Tasks through Google Workspace APIs with OAuth 2.1 — built on Groq, LangChain, and FastMCP.",
      chips: ["LangChain", "FastMCP", "OAuth 2.1"],
      href: "https://github.com/Vatsa10/PersonAI",
    },
    {
      cat: "Workflows",
      title: "FloWork",
      icon: I.flow,
      desc: "N8N-inspired agentic workflow platform with a visual node builder and AI conditional routing, on a LangGraph + Groq backend.",
      chips: ["LangGraph", "Groq", "Visual Builder"],
      href: "https://github.com/Vatsa10/FloWork",
    },
    {
      cat: "Document AI",
      title: "LegalOCR",
      icon: I.doc,
      desc: "Legal document parser with 22+ language OCR, semantic chunking, and Elasticsearch indexing for fast multilingual retrieval over scanned filings.",
      chips: ["PaddleOCR", "FastAPI", "Elasticsearch"],
      href: "https://github.com/Vatsa10/LegalOCR",
    },
    {
      cat: "Memory",
      title: "Synapse",
      icon: I.layers,
      desc: "Multi-channel AI memory unifying web, WhatsApp, email, and phone conversations into a single recall layer on Qdrant + Redis.",
      chips: ["Qdrant", "Redis", "Next.js"],
      href: "https://github.com/Vatsa10/Synapse",
    },
    {
      cat: "Vision",
      title: "Deepfake Detection",
      icon: I.eye,
      desc: "EfficientNetB7 + Bi-LSTM deepfake video detector. 2nd place at Tinkerthon 3.0, a 1-year SSIP Gujarat grant, and an IEEE Xplore publication.",
      chips: ["EfficientNet", "Bi-LSTM", "IEEE"],
      href: "https://github.com/Vatsa10/Deep-Fake-Video-Detection-System",
    },
    {
      cat: "Dev Tooling",
      title: "claude-multimodel",
      icon: I.terminal,
      desc: "Switch model providers — DeepSeek, Gemini, OpenAI, Groq, Anthropic — from inside Claude Code. One config, any backend, no lock-in.",
      chips: ["TypeScript", "LLM Router", "CLI"],
      href: "https://github.com/Vatsa10/claude-multimodel",
    },
    {
      cat: "Framework",
      title: "RustCrew",
      icon: I.network,
      desc: "Rust-native multi-agent orchestration framework, modelled on CrewAI — typed agents, roles, and task graphs with Rust-grade performance.",
      chips: ["Rust", "Multi-Agent", "Framework"],
      href: "https://github.com/Vatsa10/RustCrew",
    },
    {
      cat: "Fine-Tune",
      title: "Hindi2Guj-Qwen3.5",
      icon: I.translate,
      desc: "Fine-tuned Qwen3.5-0.8B for Hindi-to-Gujarati translation on ai4bharat IN22-Conv, using ZeRO distributed training with DeepSpeed and Accelerate.",
      chips: ["Qwen3.5", "DeepSpeed", "ZeRO"],
      href: "https://github.com/Vatsa10/Hindi2Guj-Qwen3.5",
    },
    {
      cat: "RAG",
      title: "MultiModal-RAG",
      icon: I.chat,
      desc: "Cross-modal retrieval pipeline over text, image, and document inputs — built for complex financial and policy corpora with unified embeddings.",
      chips: ["Multimodal", "RAG", "Embeddings"],
      href: "https://github.com/Vatsa10/MultiModal-RAG",
    },
    {
      cat: "Finance",
      title: "TradeXpert",
      icon: I.chart,
      desc: "Agentic financial intelligence platform with live market data and background analysis pipelines, orchestrated with Inngest on Next.js.",
      chips: ["Agentic AI", "Inngest", "Next.js"],
      href: "https://github.com/Vatsa10/TradeXpert",
    },
    {
      cat: "On-Device",
      title: "Taskify",
      icon: I.mic,
      desc: "High-performance, offline-first desktop app for real-time multilingual meeting transcription — Rust core, fully local, no cloud round-trips.",
      chips: ["Rust", "ASR", "Offline"],
      href: "https://github.com/Vatsa10/Taskify",
    },
    {
      cat: "Edge AI",
      title: "fn-gemma",
      icon: I.chip,
      desc: "Hybrid AI router orchestrating Google's on-device FunctionGemma-270M alongside cloud Gemini — function-calling stays local until a task needs the big model, cutting latency and cost.",
      chips: ["FunctionGemma", "On-Device", "Routing"],
      href: "https://github.com/Vatsa10/fn-gemma",
    },
    {
      cat: "Support Agent",
      title: "Resolve",
      icon: I.headset,
      desc: "Agentic AI support operator that actually resolves tickets — tool-using agents that read context, take action across systems, and close the loop instead of deflecting.",
      chips: ["Agentic AI", "Tool Use", "Support"],
      href: "https://github.com/Vatsa10/Support-Agent",
    },
    {
      cat: "Voice Agent",
      title: "Email Voice AI",
      icon: I.mail,
      desc: "Voice-first inbox assistant that reads, summarises, stars, and composes email hands-free — LangGraph orchestration over Deepgram and the Gmail API.",
      chips: ["LangGraph", "Deepgram", "Gmail API"],
      href: "https://github.com/Vatsa10/email-ai-agent",
    },
  ];
  const badgeClass = ["b-blue", "b-red", "b-yellow", "b-ink"];

  return (
    <>
      <div id="loader">
        <div className="loader-logo">VATSA!</div>
        <div className="loader-bar">
          <i id="loadFill"></i>
        </div>
        <div className="loader-status" id="loadStatus">
          COMPILING MODELS…
        </div>
      </div>

      <div className="cursor-dot"></div>
      <div className="cursor-ring"></div>
      <div className="cursor-label" id="cursorLabel"></div>
      <canvas id="gl"></canvas>
      <canvas id="webTrail"></canvas>
      <div className="halftone"></div>
      <div className="halftone-red"></div>
      <div className="progress">
        <i id="progFill"></i>
      </div>

      <div className="hud hud-br">
        WEB FIRED <b id="hudWeb">000%</b>
        <br />
        SCROLL <b id="hudScroll">000%</b>
      </div>

      <nav>
        <a className="nav-logo hoverable" href="#top">
          Vatsa<span>.Joshi</span>
        </a>
        <div className="nav-links">
          <a className="hoverable" href="#about">
            About
          </a>
          <a className="hoverable" href="#work">
            Projects
          </a>
          <a className="hoverable" href="#process">
            Experience
          </a>
          <a className="hoverable" href="#contact">
            Contact
          </a>
        </div>
        <div className="nav-right">
          {/* desktop: matching LinkedIn + GitHub pills (LinkedIn first) */}
          <a
            className="nav-cta nav-cta-li hoverable"
            href="https://linkedin.com/in/vatsa-joshi"
            target="_blank"
            rel="noopener"
          >
            in/vatsa-joshi ↗
          </a>
          <a
            className="nav-cta hoverable"
            href="https://github.com/Vatsa10"
            target="_blank"
            rel="noopener"
          >
            github.com/Vatsa10 ↗
          </a>
          {/* mobile: small icon buttons + hamburger */}
          <div className="nav-mini">
            <a
              className="icon-btn hoverable"
              href="https://linkedin.com/in/vatsa-joshi"
              target="_blank"
              rel="noopener"
              aria-label="LinkedIn"
            >
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05C20.4 8.65 21 11 21 14.1V21h-4v-6.1c0-1.45-.03-3.3-2-3.3-2 0-2.3 1.56-2.3 3.2V21H9z" />
              </svg>
            </a>
            <a
              className="icon-btn hoverable"
              href="https://github.com/Vatsa10"
              target="_blank"
              rel="noopener"
              aria-label="GitHub"
            >
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.09.66-.22.66-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.46-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.5 9.5 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.69 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85v2.74c0 .27.16.58.67.48A10 10 0 0 0 22 12 10 10 0 0 0 12 2z" />
              </svg>
            </a>
            <button
              className={`hamb${menuOpen ? " open" : ""}`}
              aria-label="Menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
            >
              <i></i>
              <i></i>
              <i></i>
            </button>
          </div>
        </div>
      </nav>
      <div className={`mobile-menu${menuOpen ? " open" : ""}`}>
        <a href="#about" onClick={() => setMenuOpen(false)}>
          About
        </a>
        <a href="#work" onClick={() => setMenuOpen(false)}>
          Projects
        </a>
        <a href="#process" onClick={() => setMenuOpen(false)}>
          Experience
        </a>
        <a href="#contact" onClick={() => setMenuOpen(false)}>
          Contact
        </a>
      </div>

      <main id="top">
        <div className="skew-wrap">
          {/* HERO */}
          <section className="hero">
            <div className="hero-tag" id="scrambleTag">
              // AI / ML ENGINEER · LLM &amp; AGENTS — BENGALURU, INDIA
            </div>
            <div className="h1-3d" id="h13d">
              <h1>
                <span className="row">
                  <span className="t3d-ink">I BUILD</span>
                </span>
                <span className="row">
                  <span className="t3d-red">AI AGENTS</span>
                </span>
                <span className="row">
                  <span className="t3d-blue">&amp; LLM SYSTEMS.</span>
                </span>
              </h1>
            </div>
            <p className="hero-sub">
              Hey, I&apos;m <b>Vatsa Joshi</b> — an <b>AI/ML engineer</b> shipping
              production LLM pipelines, multi-agent systems, and deep-learning
              models. From <b>legal-tech NER at 80-lakh scale</b> to{" "}
              <b>fine-tuned transformers</b> and agentic automation — I build the
              hard parts and make them reliable.
            </p>
            <div className="hero-actions">
              <a
                className="btn btn-primary hoverable magnetic"
                data-label="LET'S TALK!"
                href="#contact"
              >
                <span className="dot"></span> Get In Touch
              </a>
              <a
                className="btn btn-ghost hoverable magnetic"
                data-label="DIVE IN!"
                href="#work"
              >
                See Projects ↓
              </a>
            </div>
            <div className="hero-meta">
              <div>B.TECH CSE — NAVRACHANA UNIV.</div>
              <div className="scroll-hint">
                <div className="wheel"></div>SCROLL TO FIRE THE WEB
              </div>
              <div>BUILD · TRAIN · SHIP</div>
            </div>
          </section>

          {/* DOUBLE MARQUEE */}
          <div className="marquee m-fwd">
            <div className="marquee-track">
              <span>LangGraph</span>
              <span className="hl">★</span>
              <span>PyTorch</span>
              <span className="hl">★</span>
              <span>RAG</span>
              <span className="hl">★</span>
              <span>LLM Agents</span>
              <span className="hl">★</span>
              <span>Fine-Tuning</span>
              <span className="hl">★</span>
              <span>FastAPI</span>
              <span className="hl">★</span>
              <span>LangGraph</span>
              <span className="hl">★</span>
              <span>PyTorch</span>
              <span className="hl">★</span>
              <span>RAG</span>
              <span className="hl">★</span>
              <span>LLM Agents</span>
              <span className="hl">★</span>
              <span>Fine-Tuning</span>
              <span className="hl">★</span>
              <span>FastAPI</span>
              <span className="hl">★</span>
            </div>
          </div>
          <div className="marquee m-rev m2">
            <div className="marquee-track">
              <span>Build</span>
              <span>·</span>
              <span>Train</span>
              <span>·</span>
              <span>Fine-Tune</span>
              <span>·</span>
              <span>Deploy</span>
              <span>·</span>
              <span>Ship</span>
              <span>·</span>
              <span>Build</span>
              <span>·</span>
              <span>Train</span>
              <span>·</span>
              <span>Fine-Tune</span>
              <span>·</span>
              <span>Deploy</span>
              <span>·</span>
              <span>Ship</span>
              <span>·</span>
              <span>Build</span>
              <span>·</span>
              <span>Train</span>
              <span>·</span>
              <span>Fine-Tune</span>
              <span>·</span>
              <span>Deploy</span>
              <span>·</span>
              <span>Ship</span>
              <span>·</span>
            </div>
          </div>

          {/* ABOUT */}
          <section id="about" className="panel">
            <div className="eyebrow reveal">01 — Who is Vatsa</div>
            <h2 className="h2 flip3d">
              CS STUDENT TURNED <span className="accent">AI ENGINEER</span>
            </h2>
            <div className="about-grid">
              <div className="about-text">
                <p className="reveal">
                  I&apos;m a final-year <b>B.Tech CS student</b> at Navrachana
                  University and an AI/ML engineer who has shipped across four
                  teams — <b>Promact, Hiraeth Tech, Prodigal AI</b> and{" "}
                  <b>Sparks To Ideas</b>. I work end-to-end: data, model, agent,
                  API, deploy.
                </p>
                <p className="reveal">
                  At Promact I cut legal NER extraction cost <b>25×</b> on an
                  80-lakh judgment corpus and hit <b>98% zero-failure</b> across
                  40-lakh test rows. I&apos;ve trained CNNs, fine-tuned LLMs, and
                  built multi-agent systems that actually run in production.
                </p>
                <p className="quote reveal">
                  &quot;Models are easy to demo. I build the ones that survive
                  production.&quot;
                </p>
              </div>
              <div className="stats reveal">
                <div className="stat">
                  <div className="num" data-count="20" data-suffix="+">
                    0
                  </div>
                  <div className="lbl">Projects Shipped</div>
                </div>
                <div className="stat">
                  <div className="num" data-count="4" data-suffix="">
                    0
                  </div>
                  <div className="lbl">Engineering Roles</div>
                </div>
                <div className="stat">
                  <div className="num" data-count="3" data-suffix="">
                    0
                  </div>
                  <div className="lbl">Publications</div>
                </div>
                <div className="stat">
                  <div className="num" data-count="98" data-suffix="%">
                    0
                  </div>
                  <div className="lbl">Doc Zero-Failure</div>
                </div>
              </div>
            </div>
          </section>

          {/* PROJECTS */}
          <section id="work" className="panel">
            <div className="eyebrow reveal">02 — Selected Projects</div>
            <h2 className="h2 flip3d">
              FROM RESEARCH TO <span className="accent-b">PRODUCTION</span>
            </h2>
            <div className="cards">
              {PROJECTS.map((p, i) => {
                const Tag = p.href ? "a" : "div";
                const linkProps = p.href
                  ? {
                      href: p.href,
                      target: "_blank",
                      rel: "noopener",
                      "data-label": "VIEW REPO",
                    }
                  : {};
                return (
                  <Tag
                    key={p.title}
                    className="card hoverable reveal"
                    {...(linkProps as Record<string, string>)}
                  >
                    <div className={`badge ${badgeClass[i % badgeClass.length]}`}>
                      {p.cat}
                    </div>
                    <div className="glyph">{p.icon}</div>
                    <h3>{p.title}</h3>
                    <p>{p.desc}</p>
                    <div className="chip-row">
                      {p.chips.map((c) => (
                        <span className="chip" key={c}>
                          {c}
                        </span>
                      ))}
                    </div>
                    {p.href && <span className="repo-arrow">↗</span>}
                  </Tag>
                );
              })}
            </div>
          </section>

          {/* EXPERIENCE */}
          <section id="process" className="panel">
            <div className="eyebrow reveal">03 — Experience</div>
            <h2 className="h2 flip3d">
              FOUR TEAMS, <span className="accent">ONE</span> THROUGH-LINE
            </h2>
            <div className="steps">
              <div className="step reveal">
                <div className="no">PROMACT</div>
                <div>
                  <h4>SWE Trainee (AI)</h4>
                  <div className="role-meta">Jan 2026 — May 2026 · Vadodara</div>
                </div>
                <p>
                  Built BharatLaw.ai: 25× cheaper legal NER, 98% doc zero-failure,
                  and multi-agent systems for petition drafting, judge profiling,
                  and litigation strategy.
                </p>
              </div>
              <div className="step reveal">
                <div className="no">HIRAETH</div>
                <div>
                  <h4>Full Stack Developer</h4>
                  <div className="role-meta">Jun 2025 — Dec 2025 · Vadodara</div>
                </div>
                <p>
                  Shipped scalable products with NestJS, Next.js, and PostgreSQL —
                  API integrations and version-controlled deployments.
                </p>
              </div>
              <div className="step reveal">
                <div className="no">PRODIGAL</div>
                <div>
                  <h4>Deep Learning Engineer</h4>
                  <div className="role-meta">Mar 2025 — May 2025 · Remote</div>
                </div>
                <p>
                  CNN classifiers at 92% accuracy, fine-tuned NLP transformers,
                  and real-time YOLO/SSD detection pipelines for a finance firm.
                </p>
              </div>
              <div className="step reveal">
                <div className="no">SPARKS</div>
                <div>
                  <h4>AI/ML Engineer</h4>
                  <div className="role-meta">Feb 2025 — Apr 2025 · Remote</div>
                </div>
                <p>
                  XGBoost churn model at 95% accuracy and an AI content
                  intelligence pipeline with FAISS HNSW multilingual deduplication.
                </p>
              </div>
            </div>
          </section>

          {/* CONTACT */}
          <section id="contact" className="contact panel">
            <div className="eyebrow reveal" style={{ justifyContent: "center" }}>
              04 — Let&apos;s Build
            </div>
            <h2 className="h2 flip3d">
              READY TO SHIP <span className="accent">SOMETHING REAL?</span>
            </h2>
            <p
              className="hero-sub reveal"
              style={{ opacity: 1, margin: "26px auto 0", textAlign: "center" }}
            >
              Open to AI/ML and full-stack roles. <b>Let&apos;s talk models,
              agents, and shipping to production.</b>
            </p>
            <div className="mega-cta reveal">
              <a
                className="btn btn-primary hoverable magnetic"
                data-label="MAIL ME!"
                href="mailto:vatsajoshi2@gmail.com"
              >
                <span className="dot"></span> Email Me
              </a>
            </div>
            <div className="social-row reveal">
              <a
                className="social li hoverable"
                href="https://linkedin.com/in/vatsa-joshi"
                target="_blank"
                rel="noopener"
              >
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05C20.4 8.65 21 11 21 14.1V21h-4v-6.1c0-1.45-.03-3.3-2-3.3-2 0-2.3 1.56-2.3 3.2V21H9z" />
                </svg>
                LinkedIn
              </a>
              <a
                className="social gh hoverable"
                href="https://github.com/Vatsa10"
                target="_blank"
                rel="noopener"
              >
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.09.66-.22.66-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.46-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.5 9.5 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.69 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85v2.74c0 .27.16.58.67.48A10 10 0 0 0 22 12 10 10 0 0 0 12 2z" />
                </svg>
                GitHub
              </a>
              <a
                className="social ml hoverable"
                href="mailto:vatsajoshi2@gmail.com"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" />
                  <path d="M3 6l9 7 9-7" />
                </svg>
                Email
              </a>
            </div>
          </section>
        </div>
      </main>

      <footer>
        <div>© 2026 VATSA JOSHI — AI / ML ENGINEER</div>
        <div>BENGALURU, INDIA · BUILT WITH NEXT.JS ⚡</div>
      </footer>
    </>
  );
}
