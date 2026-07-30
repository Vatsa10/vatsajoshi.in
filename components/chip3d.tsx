"use client";

import { useEffect, useLayoutEffect } from "react";

// layout effect on the client so the chip's first frame paints before the
// browser's first paint after hydration — no visible "chip pops in later"
const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * v2 landing engine — the AI accelerator chip (NPU) scene + HUD + ⌘K palette +
 * GSAP ScrollTrigger state machine. Ported from the Claude Design v2 file:
 * the chip re-positions/re-orients per section (Igloo-style states), the die
 * "explodes" during FORWARD PASS, 0/1 bit tokens rise off the silicon, and a
 * live HUD narrates the inference op per section. Bloom intentionally off
 * (light theme). HUD kept subtle: dimmed, behind content, auto-docked/hidden
 * when it would collide with the hero name.
 */

type Route = { label: string; hint: string; icon: string; kind: "section" | "link" | "route"; target: string; kw?: string };

const ROUTES: Route[] = [
  // pages — same destinations as the header nav
  { label: "Home", hint: "back to top", icon: "⌂", kind: "section", target: "top" },
  { label: "About", hint: "who I am · capabilities", icon: "→", kind: "route", target: "/about", kw: "about bio skills capabilities education" },
  { label: "Experience", hint: "full CV · 8 roles", icon: "→", kind: "route", target: "/experience", kw: "resume cv career jobs roles asu promact" },
  { label: "Projects", hint: "all builds", icon: "→", kind: "route", target: "/projects", kw: "work portfolio builds autosteer chemrag" },
  { label: "Blog", hint: "deep dives · writing", icon: "→", kind: "route", target: "/blog", kw: "posts articles writing graphrag rag" },
  { label: "Contact", hint: "let's build", icon: "✉", kind: "route", target: "/contact", kw: "mail email hire reach out message" },
  // on-page sections
  { label: "What I do", hint: "this page · intro", icon: "01", kind: "section", target: "#vj-about", kw: "intro summary stats" },
  { label: "Focus areas", hint: "this page · three things", icon: "02", kind: "section", target: "#vj-focus", kw: "skills expertise focus" },
  { label: "Pipeline", hint: "this page · data → deployed", icon: "03", kind: "section", target: "#vj-pipeline", kw: "process how workflow" },
  { label: "Recent work", hint: "this page · health assistant", icon: "04", kind: "section", target: "#vj-work", kw: "asu recent featured" },
  // elsewhere
  { label: "GitHub", hint: "@Vatsa10", icon: "↗", kind: "link", target: "https://github.com/Vatsa10", kw: "code repo source" },
  { label: "LinkedIn", hint: "connect", icon: "↗", kind: "link", target: "https://linkedin.com/in/vatsa-joshi", kw: "connect social profile" },
];

export default function Chip3D() {
  useIsoLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    let alive = true;
    const triggers: ScrollTrigger[] = [];
    const tweens: gsap.core.Tween[] = [];
    const listeners: Array<[EventTarget, string, EventListener]> = [];
    const on = (t: EventTarget, ev: string, fn: EventListener, opts?: AddEventListenerOptions) => {
      t.addEventListener(ev, fn, opts);
      listeners.push([t, ev, fn]);
    };

    // ---------------- HUD ----------------
    let bitStr: string[] = [];
    let barVals: number[] = [], barTargets: number[] = [];
    let tpsNow = 0, tpsTarget = 120, bitBias = 0.55, frame = 0, rate = 0.6;
    const hud = {
      bits: document.getElementById("vj-hud-bits"),
      bars: document.getElementById("vj-hud-bars"),
      tps: document.getElementById("vj-hud-tps"),
      op: document.getElementById("vj-hud-op"),
      sub: document.getElementById("vj-hud-sub"),
    };
    if (hud.bars) {
      hud.bars.innerHTML = "";
      for (let i = 0; i < 16; i++) {
        const b = document.createElement("div");
        b.style.cssText = "flex:1;background:linear-gradient(180deg,#1d4ed8,#0b2f6b);height:10%;";
        hud.bars.appendChild(b);
        barVals.push(0.1);
        barTargets.push(Math.random());
      }
    }
    const updateHud = () => {
      frame++;
      if (hud.bits && frame % Math.max(1, Math.round(5 / rate)) === 0) {
        bitStr.push(Math.random() < bitBias ? "1" : "0");
        if (bitStr.length > 72) bitStr.shift();
        hud.bits.textContent = bitStr.join(" ");
      }
      if (frame % 8 === 0) for (let i = 0; i < barTargets.length; i++) barTargets[i] = Math.random() * (0.4 + rate * 0.4);
      if (hud.bars && frame % 2 === 0) {
        const kids = hud.bars.children as HTMLCollectionOf<HTMLElement>;
        for (let i = 0; i < barVals.length; i++) {
          barVals[i] += (barTargets[i] - barVals[i]) * 0.2;
          if (kids[i]) kids[i].style.height = 8 + barVals[i] * 92 + "%";
        }
      }
      tpsNow += (tpsTarget - tpsNow) * 0.06;
      if (hud.tps && frame % 4 === 0) hud.tps.textContent = Math.round(tpsNow) + " tok/s";
    };

    // ---------------- three.js chip ----------------
    const canvas = document.getElementById("vj-bg") as HTMLCanvasElement | null;
    let renderer: THREE.WebGLRenderer | null = null;
    let raf = 0;
    let hover = 0, burst = 0, spinObj = { v: 0 };
    const mouse = { x: 0, y: 0 }, mLerp = { x: 0, y: 0 };
    let die: THREE.Mesh | null = null;
    let dieMat: THREE.MeshStandardMaterial | null = null;
    let rig: THREE.Group | null = null;
    let chip: THREE.Group | null = null;
    let mobile = window.innerWidth < 900;

    const circuitTexture = () => {
      const S = 1024, c = document.createElement("canvas");
      c.width = c.height = S;
      const x = c.getContext("2d")!;
      x.fillStyle = "#0a1424"; x.fillRect(0, 0, S, S);
      x.strokeStyle = "rgba(120,180,255,0.5)"; x.lineWidth = 8;
      x.strokeRect(28, 28, S - 56, S - 56);
      const g = x.createLinearGradient(0, 0, S, S);
      g.addColorStop(0, "#12234a"); g.addColorStop(1, "#0a1428");
      x.fillStyle = g; x.fillRect(S * 0.3, S * 0.3, S * 0.4, S * 0.4);
      x.strokeStyle = "rgba(56,189,248,0.9)"; x.lineWidth = 5;
      x.strokeRect(S * 0.3, S * 0.3, S * 0.4, S * 0.4);
      x.lineWidth = 2.5;
      for (let i = 0; i < 60; i++) {
        x.strokeStyle = Math.random() < 0.35 ? "rgba(56,189,248,0.85)" : "rgba(70,110,180,0.55)";
        const horiz = Math.random() < 0.5;
        const p = 60 + Math.random() * (S - 120);
        x.beginPath();
        if (horiz) { x.moveTo(60, p); x.lineTo(S - 60, p); } else { x.moveTo(p, 60); x.lineTo(p, S - 60); }
        x.stroke();
      }
      for (let i = 0; i < 200; i++) {
        x.fillStyle = Math.random() < 0.5 ? "rgba(56,189,248,0.95)" : "rgba(90,150,225,0.75)";
        x.fillRect(50 + Math.random() * (S - 100), 50 + Math.random() * (S - 100), 6, 6);
      }
      x.fillStyle = "rgba(225,240,255,0.96)";
      x.font = "bold 46px monospace"; x.textAlign = "center";
      x.fillText("AI", S / 2, S / 2 - 6);
      x.font = "bold 22px monospace";
      x.fillText("NPU", S / 2, S / 2 + 30);
      const tex = new THREE.CanvasTexture(c);
      tex.anisotropy = 4;
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
      return tex;
    };
    const bitTexture = (ch: string) => {
      const S = 64, c = document.createElement("canvas");
      c.width = c.height = S;
      const x = c.getContext("2d")!;
      x.clearRect(0, 0, S, S);
      x.fillStyle = "#ffffff";
      x.font = 'bold 46px "IBM Plex Mono", monospace';
      x.textAlign = "center"; x.textBaseline = "middle";
      x.fillText(ch, S / 2, S / 2 + 2);
      return new THREE.CanvasTexture(c);
    };
    const shadowTexture = () => {
      const S = 512, c = document.createElement("canvas");
      c.width = c.height = S;
      const x = c.getContext("2d")!;
      const g = x.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
      g.addColorStop(0, "rgba(0,0,0,0.85)"); g.addColorStop(0.5, "rgba(0,0,0,0.35)"); g.addColorStop(1, "rgba(0,0,0,0)");
      x.fillStyle = g; x.fillRect(0, 0, S, S);
      return new THREE.CanvasTexture(c);
    };

    type Cloud = { geo: THREE.BufferGeometry; pos: Float32Array; vel: Float32Array; n: number; seed: (i: number, fresh: boolean) => void };
    let bitClouds: Cloud[] = [];

    if (canvas) {
      const w = window.innerWidth, h = window.innerHeight;
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(45, w / h, 0.1, 100);
      camera.position.set(0, 3.6, 12.5);
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(w, h);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.15;
      renderer.outputColorSpace = THREE.SRGBColorSpace;

      rig = new THREE.Group();
      scene.add(rig);

      // studio environment for real reflections
      const pmrem = new THREE.PMREMGenerator(renderer);
      const envScene = new THREE.Scene();
      envScene.add(new THREE.Mesh(new THREE.SphereGeometry(60, 24, 24), new THREE.MeshBasicMaterial({ side: THREE.BackSide, color: 0x14181f })));
      const softPanel = (x: number, y: number, z: number, sx: number, sy: number, c: THREE.Color, i: number) => {
        const p = new THREE.Mesh(new THREE.PlaneGeometry(sx, sy), new THREE.MeshBasicMaterial({ color: c }));
        p.position.set(x, y, z);
        p.lookAt(0, 0, 0);
        p.material.color.multiplyScalar(i);
        envScene.add(p);
      };
      softPanel(-24, 18, 14, 40, 30, new THREE.Color(0xffffff), 1.4);
      softPanel(20, 10, -18, 34, 26, new THREE.Color(0xdfe6ef), 1.0);
      softPanel(6, -16, 20, 30, 22, new THREE.Color(0x38bdf8), 0.5);
      const envRT = pmrem.fromScene(envScene, 0.03);
      scene.environment = envRT.texture;

      // studio lighting
      const key = new THREE.SpotLight(0xffffff, 900, 40, Math.PI / 6, 0.5, 1.6);
      key.position.set(7, 12, 9);
      key.target.position.set(0, 0, 0);
      scene.add(key, key.target);
      const fill = new THREE.DirectionalLight(0x9fb4d8, 2.2);
      fill.position.set(-8, 3, 6);
      scene.add(fill);
      const rim = new THREE.PointLight(0x38bdf8, 400, 40, 2);
      rim.position.set(-6, -1, -7);
      scene.add(rim);
      scene.add(new THREE.AmbientLight(0x223044, 1.2));

      // the chip
      chip = new THREE.Group();
      rig.add(chip);
      chip.add(new THREE.Mesh(
        new THREE.BoxGeometry(6.4, 0.42, 6.4),
        new THREE.MeshPhysicalMaterial({ color: 0x0c1013, metalness: 0.25, roughness: 0.62, clearcoat: 0.35, clearcoatRoughness: 0.5, envMapIntensity: 1.1 })
      ));
      const bezel = new THREE.Mesh(
        new THREE.BoxGeometry(4.7, 0.32, 4.7),
        new THREE.MeshStandardMaterial({ color: 0x30363f, metalness: 1.0, roughness: 0.22, envMapIntensity: 1.4 })
      );
      bezel.position.y = 0.33;
      chip.add(bezel);
      const circuit = circuitTexture();
      dieMat = new THREE.MeshStandardMaterial({
        map: circuit, emissiveMap: circuit, emissive: 0xffffff, emissiveIntensity: 1.3,
        metalness: 0.55, roughness: 0.38, envMapIntensity: 1.0,
      });
      die = new THREE.Mesh(new THREE.BoxGeometry(4.0, 0.34, 4.0), dieMat);
      die.position.y = 0.5;
      chip.add(die);
      // gold pins
      const pinGeo = new THREE.BoxGeometry(0.16, 0.1, 0.34);
      const pinMat = new THREE.MeshStandardMaterial({ color: 0xd9b45a, metalness: 1.0, roughness: 0.28, envMapIntensity: 1.5 });
      const rows = 26;
      const pins = new THREE.InstancedMesh(pinGeo, pinMat, rows * 2);
      const mtx = new THREE.Matrix4();
      let pi = 0;
      for (let i = 0; i < rows; i++) {
        const x = -2.9 + 5.8 * (i / (rows - 1));
        mtx.setPosition(x, 0.02, 3.15); pins.setMatrixAt(pi++, mtx);
        mtx.setPosition(x, 0.02, -3.15); pins.setMatrixAt(pi++, mtx);
      }
      pins.instanceMatrix.needsUpdate = true;
      chip.add(pins);
      // SMD components
      const smdMat = new THREE.MeshStandardMaterial({ color: 0x0a0c0f, metalness: 0.4, roughness: 0.7 });
      for (let i = 0; i < 10; i++) {
        const s = 0.2 + Math.random() * 0.25;
        const c = new THREE.Mesh(new THREE.BoxGeometry(s, 0.14, s * 0.5), smdMat);
        const edge = 2.55 + Math.random() * 0.5;
        if (Math.random() < 0.5) c.position.set((Math.random() - 0.5) * 5.4, 0.24, Math.random() < 0.5 ? edge : -edge);
        else c.position.set(Math.random() < 0.5 ? edge : -edge, 0.24, (Math.random() - 0.5) * 5.4);
        chip.add(c);
      }
      rig.rotation.x = -0.5;
      // contact shadow
      const shadow = new THREE.Mesh(
        new THREE.PlaneGeometry(11, 11),
        new THREE.MeshBasicMaterial({ map: shadowTexture(), transparent: true, opacity: 0.55, depthWrite: false })
      );
      shadow.rotation.x = -Math.PI / 2;
      shadow.position.y = -0.5;
      rig.add(shadow);
      // dust
      const PN = 500, pp = new Float32Array(PN * 3);
      for (let i = 0; i < PN; i++) {
        const r = 8 + Math.random() * 14;
        const th = Math.random() * Math.PI * 2, ph = Math.acos(2 * Math.random() - 1);
        pp[i * 3] = r * Math.sin(ph) * Math.cos(th);
        pp[i * 3 + 1] = r * Math.sin(ph) * Math.sin(th);
        pp[i * 3 + 2] = r * Math.cos(ph);
      }
      const pg = new THREE.BufferGeometry();
      pg.setAttribute("position", new THREE.BufferAttribute(pp, 3));
      const pts = new THREE.Points(pg, new THREE.PointsMaterial({ size: 0.028, color: 0x38bdf8, transparent: true, opacity: 0.3, depthWrite: false }));
      scene.add(pts);

      // 0/1 bit clouds rising from the die
      const HALF = 90;
      const makeCloud = (ch: string): Cloud => {
        const pos = new Float32Array(HALF * 3), vel = new Float32Array(HALF);
        const seed = (i: number, fresh: boolean) => {
          pos[i * 3] = (Math.random() - 0.5) * 3.6;
          pos[i * 3 + 1] = 0.7 + (fresh ? 0 : Math.random() * 7.3);
          pos[i * 3 + 2] = (Math.random() - 0.5) * 3.6;
          vel[i] = 0.4 + Math.random() * 0.9;
        };
        for (let i = 0; i < HALF; i++) seed(i, false);
        const geo = new THREE.BufferGeometry();
        geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
        const mat = new THREE.PointsMaterial({
          size: 0.4, map: bitTexture(ch), transparent: true, opacity: 0.92, depthWrite: false,
          color: ch === "1" ? 0x1d4ed8 : 0x3b82f6, sizeAttenuation: true,
        });
        chip!.add(new THREE.Points(geo, mat));
        return { geo, pos, vel, n: HALF, seed };
      };
      bitClouds = [makeCloud("0"), makeCloud("1")];

      on(window, "mousemove", ((e: MouseEvent) => {
        mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
        mouse.y = (e.clientY / window.innerHeight) * 2 - 1;
      }) as EventListener);
      on(window, "resize", (() => {
        const w2 = window.innerWidth, h2 = window.innerHeight;
        camera.aspect = w2 / h2;
        camera.updateProjectionMatrix();
        renderer!.setSize(w2, h2);
      }) as EventListener);

      // raycast: hover glow + click burst
      const ray = new THREE.Raycaster();
      const ndc = new THREE.Vector2();
      let overChip = false;
      const hitChip = (e: MouseEvent) => {
        ndc.x = (e.clientX / window.innerWidth) * 2 - 1;
        ndc.y = -(e.clientY / window.innerHeight) * 2 + 1;
        ray.setFromCamera(ndc, camera);
        return chip && ray.intersectObject(chip, true).length > 0;
      };
      on(window, "mousemove", ((e: MouseEvent) => {
        const over = !!hitChip(e);
        if (over !== overChip) {
          overChip = over;
          document.body.style.cursor = over ? "pointer" : "";
        }
        hover = over ? 0.6 : 0;
      }) as EventListener);
      on(window, "click", ((e: MouseEvent) => {
        if (!hitChip(e)) return;
        burst = 1;
        bitClouds.forEach((B) => {
          for (let i = 0; i < B.n; i++) B.seed(i, true);
          B.geo.attributes.position.needsUpdate = true;
        });
        tweens.push(gsap.to(spinObj, { v: spinObj.v + Math.PI * 2, duration: 1.1, ease: "power3.out" }));
        if (hud.op) { hud.op.textContent = "INFERENCE"; gsap.fromTo(hud.op, { opacity: 0.2 }, { opacity: 1, duration: 0.4 }); }
        if (hud.sub) hud.sub.textContent = "manual trigger → running batch";
      }) as EventListener);

      const t0 = performance.now();
      const tick = () => {
        if (!alive) return;
        const t = (performance.now() - t0) / 1000;
        if (chip) chip.rotation.y = 0.5 + Math.sin(t * 0.28) * 0.32 + mLerp.x * 0.5 + spinObj.v;
        burst *= 0.94;
        if (dieMat) {
          dieMat.emissiveIntensity = 1.4 + 0.6 * (0.5 + 0.5 * Math.sin(t * 1.6)) + hover * 0.9 + burst * 2.4;
          if (dieMat.map) {
            dieMat.map.offset.y = (t * 0.06 * rate) % 1;
            dieMat.emissiveMap!.offset.y = dieMat.map.offset.y;
          }
        }
        const sp = (0.012 + hover * 0.02) * (0.5 + rate);
        bitClouds.forEach((B) => {
          const arr = B.geo.attributes.position.array as Float32Array;
          for (let i = 0; i < B.n; i++) {
            arr[i * 3 + 1] += B.vel[i] * sp;
            arr[i * 3] += Math.sin(t * 1.5 + arr[i * 3 + 2]) * 0.002;
            if (arr[i * 3 + 1] > 8) {
              B.seed(i, true);
              arr[i * 3] = B.pos[i * 3];
              arr[i * 3 + 1] = B.pos[i * 3 + 1];
              arr[i * 3 + 2] = B.pos[i * 3 + 2];
            }
          }
          B.geo.attributes.position.needsUpdate = true;
        });
        updateHud();
        mLerp.x += (mouse.x - mLerp.x) * 0.05;
        mLerp.y += (mouse.y - mLerp.y) * 0.05;
        camera.position.x += (mLerp.x * 1.6 - camera.position.x) * 0.04;
        camera.position.y += (3.6 - mLerp.y * 1.1 - camera.position.y) * 0.04;
        camera.lookAt(0, 0, 0);
        pts.rotation.y += 0.0004;
        renderer!.render(scene, camera);
        raf = requestAnimationFrame(tick);
      };
      // paint the chip synchronously on mount — no blank frame while RAF spins up
      renderer.render(scene, camera);
      raf = requestAnimationFrame(tick);
    }

    // ---------------- scroll state machine ----------------
    type ChipState = { sel: string | null; x: number; y: number; s: number; rx: number; rz: number; exp: boolean; op: string; sub: string; rate: number; tps: number };
    const STATES: ChipState[] = [
      { sel: null, x: 0, y: -0.2, s: 0.82, rx: 0.72, rz: 0.0, exp: false, op: "INIT", sub: "booting inference core", rate: 0.6, tps: 120 },
      { sel: "#vj-about", x: 3.4, y: 0.3, s: 0.66, rx: 0.55, rz: 0.5, exp: false, op: "TOKENIZE", sub: "encoding input → embeddings", rate: 0.9, tps: 480 },
      { sel: "#vj-focus", x: -3.2, y: 0.4, s: 0.64, rx: 0.95, rz: -0.4, exp: false, op: "ATTENTION", sub: "multi-head self-attention", rate: 1.2, tps: 910 },
      { sel: "#vj-pipeline", x: 3.2, y: 0.0, s: 0.62, rx: 0.68, rz: 0.2, exp: true, op: "FORWARD PASS", sub: "propagating 32 layers", rate: 1.6, tps: 1480 },
      { sel: "#vj-work", x: -3.4, y: 0.0, s: 0.6, rx: 0.55, rz: 0.6, exp: false, op: "EVALUATE", sub: "groundedness · hallucination", rate: 1.0, tps: 640 },
      { sel: "#vj-projects", x: 0, y: 0.5, s: 0.7, rx: 1.2, rz: 0.0, exp: false, op: "ROUTE", sub: "dispatching to 42 agents", rate: 1.3, tps: 1050 },
      { sel: "#vj-cta", x: 3.0, y: 0.2, s: 0.82, rx: 0.7, rz: 0.35, exp: false, op: "DEPLOY", sub: "shipping to production", rate: 0.8, tps: 300 },
    ];
    let reapply: (() => void) | null = null;
    const goToState = (base: ChipState) => {
      if (!rig) return;
      reapply = () => goToState(base);
      const st = mobile ? { ...base, x: 0, y: base.y - 0.3, s: base.s * 0.62 } : base;
      rate = st.rate;
      tpsTarget = st.tps;
      bitBias = Math.min(0.5 + st.rate * 0.14, 0.82);
      if (hud.op) { hud.op.textContent = st.op; gsap.fromTo(hud.op, { opacity: 0 }, { opacity: 1, duration: 0.5 }); }
      if (hud.sub) hud.sub.textContent = st.sub;
      tweens.push(gsap.to(rig.position, { x: st.x, y: st.y, duration: 1.5, ease: "power3.inOut", overwrite: "auto" }));
      tweens.push(gsap.to(rig.scale, { x: st.s, y: st.s, z: st.s, duration: 1.5, ease: "power3.inOut", overwrite: "auto" }));
      tweens.push(gsap.to(rig.rotation, { x: st.rx, z: st.rz, duration: 1.7, ease: "power3.inOut", overwrite: "auto" }));
      if (die) tweens.push(gsap.to(die.position, { y: st.exp ? 1.7 : 0.5, duration: 1.6, ease: "power3.inOut", overwrite: "auto" }));
    };
    STATES.forEach((st) => {
      if (!st.sel) return;
      triggers.push(ScrollTrigger.create({
        trigger: st.sel, start: "top 62%", end: "bottom 40%",
        onEnter: () => goToState(st),
        onEnterBack: () => goToState(st),
      }));
    });
    triggers.push(ScrollTrigger.create({
      trigger: document.body, start: "top top", end: "top -1",
      onLeaveBack: () => goToState(STATES[0]),
    }));
    goToState(STATES[0]);

    // reveals
    gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
      gsap.set(el, { y: 44, opacity: 0 });
      const tw = gsap.to(el, { y: 0, opacity: 1, duration: 1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 90%" } });
      tweens.push(tw);
      if (tw.scrollTrigger) triggers.push(tw.scrollTrigger);
    });
    gsap.utils.toArray<HTMLElement>("[data-reveal-group]").forEach((g) => {
      const kids = Array.from(g.children);
      gsap.set(kids, { y: 52, opacity: 0 });
      const tw = gsap.to(kids, { y: 0, opacity: 1, duration: 0.9, stagger: 0.12, ease: "power3.out", scrollTrigger: { trigger: g, start: "top 86%" } });
      tweens.push(tw);
      if (tw.scrollTrigger) triggers.push(tw.scrollTrigger);
    });
    const fillEl = document.getElementById("vj-pipe-fill");
    if (fillEl) {
      const tw = gsap.to(fillEl, { height: "100%", ease: "none", scrollTrigger: { trigger: "#vj-pipeline", start: "top 55%", end: "bottom 75%", scrub: 1 } });
      tweens.push(tw);
      if (tw.scrollTrigger) triggers.push(tw.scrollTrigger);
    }
    gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
      const end = parseFloat(el.dataset.count || "0"), suf = el.dataset.suffix || "";
      const obj = { v: 0 };
      triggers.push(ScrollTrigger.create({
        trigger: el, start: "top 92%", once: true,
        onEnter: () => { tweens.push(gsap.to(obj, { v: end, duration: 1.6, ease: "power2.out", onUpdate: () => { el.textContent = Math.round(obj.v) + suf; } })); },
      }));
    });

    // hero entrance
    const heroEls = gsap.utils.toArray<HTMLElement>("[data-hero]");
    gsap.set(heroEls, { y: 40, opacity: 0 });
    tweens.push(gsap.to(heroEls, { y: 0, opacity: 1, duration: 1, stagger: 0.1, ease: "power4.out", delay: 0.35 }));
    const lines = gsap.utils.toArray<HTMLElement>("[data-hero-inner]");
    gsap.set(lines, { yPercent: 118, rotate: 4, opacity: 0 });
    tweens.push(gsap.to(lines, { yPercent: 0, rotate: 0, opacity: 1, duration: 1.35, stagger: 0.13, ease: "expo.out", delay: 0.15 }));
    // safety: never leave content hidden (tab loaded in background etc.)
    const hardShow = window.setTimeout(() => {
      document.querySelectorAll<HTMLElement>("[data-hero-inner], [data-hero], [data-reveal]").forEach((el) => {
        if (parseFloat(getComputedStyle(el).opacity) < 0.9 && el.getBoundingClientRect().top < window.innerHeight) {
          el.style.opacity = "1";
          el.style.transform = "none";
        }
      });
      ScrollTrigger.refresh();
    }, 1600);

    // ---------------- responsive: HUD dock/hide ----------------
    const applyResponsive = () => {
      const w = window.innerWidth;
      mobile = w < 900;
      const hudEl = document.getElementById("vj-hud");
      if (hudEl) {
        hudEl.style.display = "block";
        let clash: boolean = mobile;
        if (!mobile) {
          const hb = hudEl.getBoundingClientRect();
          clash = Array.from(document.querySelectorAll("[data-hero-inner]")).some((el) => {
            const r = document.createRange();
            r.selectNodeContents(el);
            const g = r.getBoundingClientRect();
            return g.right > hb.left - 24 && g.left < hb.right && g.bottom > hb.top && g.top < hb.bottom;
          });
        }
        if (mobile) hudEl.style.display = "none";
        else if (clash) {
          hudEl.style.top = "auto";
          hudEl.style.bottom = "26px";
          hudEl.style.transform = "none";
          const h2 = hudEl.getBoundingClientRect();
          const still = Array.from(document.querySelectorAll("[data-hero-inner]")).some((el) => {
            const r = document.createRange();
            r.selectNodeContents(el);
            const g = r.getBoundingClientRect();
            return g.right > h2.left - 24 && g.left < h2.right && g.bottom > h2.top && g.top < h2.bottom;
          });
          if (still) hudEl.style.display = "none";
        } else {
          hudEl.style.top = "50%";
          hudEl.style.bottom = "auto";
          hudEl.style.transform = "translateY(-50%)";
        }
      }
      const kbd = document.getElementById("vj-kbd");
      if (kbd) {
        kbd.style.display = w < 560 ? "none" : "inline-block";
        kbd.textContent = /mac/i.test(navigator.platform) ? "⌘K" : "CTRL K";
      }
      if (reapply) reapply();
    };
    applyResponsive();
    on(window, "resize", applyResponsive as EventListener);
    const respT1 = window.setTimeout(applyResponsive, 2000);
    if (document.fonts?.ready) document.fonts.ready.then(() => { if (alive) setTimeout(applyResponsive, 100); });

    // ---------------- ⌘K palette ----------------
    const pal = document.getElementById("vj-palette");
    const palCard = document.getElementById("vj-palette-card");
    const palInput = document.getElementById("vj-palette-input") as HTMLInputElement | null;
    const palList = document.getElementById("vj-palette-list");
    let palSel = 0;
    let palShown: Route[] = ROUTES;
    const fuzzy = (q: string, t: string) => { let i = 0; for (const c of t) if (c === q[i]) i++; return i === q.length; };
    const execRoute = (r: Route | undefined) => {
      if (!r) return;
      closePalette();
      if (r.kind === "link") { window.open(r.target, "_blank", "noopener"); return; }
      if (r.kind === "route") { window.location.assign(r.target); return; }
      setTimeout(() => {
        if (r.target === "top") window.scrollTo({ top: 0, behavior: "smooth" });
        else {
          const el = document.querySelector(r.target);
          if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 80, behavior: "smooth" });
        }
      }, 180);
    };
    // rows are built once per filter; hover only restyles in place (rebuilding on
    // hover destroyed the node mid-click and swallowed the click event)
    const applySel = () => {
      if (!palList) return;
      Array.from(palList.children).forEach((el, i) => {
        const row = el as HTMLElement;
        const sel = i === palSel;
        row.style.background = sel ? "rgba(29,78,216,0.09)" : "transparent";
        const icon = row.children[0] as HTMLElement | undefined;
        if (icon) {
          icon.style.color = sel ? "#fff" : "#1d4ed8";
          icon.style.background = sel ? "#1d4ed8" : "rgba(29,78,216,0.1)";
        }
      });
    };
    const renderPalette = () => {
      if (!palList) return;
      palList.innerHTML = "";
      if (!palShown.length) {
        palList.innerHTML = "<div style=\"padding:22px;text-align:center;font-family:var(--font-plex),monospace;font-size:13px;color:#7b818b;\">no route matched — try “projects”</div>";
        return;
      }
      palShown.forEach((r, i) => {
        const row = document.createElement("div");
        row.style.cssText = "display:flex;align-items:center;gap:14px;padding:12px 14px;border-radius:11px;cursor:pointer;font-family:var(--font-plex),monospace;";
        row.innerHTML = `
          <span style="width:26px;height:26px;flex-shrink:0;display:flex;align-items:center;justify-content:center;border-radius:7px;font-size:12px;font-weight:600;">${r.icon}</span>
          <span style="flex:1;font-size:14.5px;color:#0d1116;font-family:var(--font-grotesk),sans-serif;font-weight:500;">${r.label}</span>
          <span style="font-size:11.5px;color:#7b818b;">${r.hint}</span>
          <span style="font-size:10px;color:#b6bcc4;letter-spacing:0.08em;">${r.kind === "section" ? "JUMP" : "OPEN ↗"}</span>`;
        row.addEventListener("mouseenter", () => { palSel = i; applySel(); });
        // mousedown (not click): fires before any focus/blur churn can eat it
        row.addEventListener("mousedown", (e) => { e.preventDefault(); execRoute(r); });
        palList.appendChild(row);
      });
      applySel();
    };
    const openPalette = () => {
      if (!pal || !palCard || !palInput) return;
      pal.style.display = "flex";
      setTimeout(() => { palCard.style.opacity = "1"; palCard.style.transform = "translateY(0) scale(1)"; }, 20);
      palInput.value = "";
      palSel = 0;
      palShown = ROUTES;
      renderPalette();
      setTimeout(() => palInput.focus(), 40);
    };
    const closePalette = () => {
      if (!pal || pal.style.display === "none") return;
      if (palCard) { palCard.style.opacity = "0"; palCard.style.transform = "translateY(-8px) scale(0.98)"; }
      setTimeout(() => { if (pal) pal.style.display = "none"; }, 220);
    };
    renderPalette();
    const promptBtn = document.getElementById("vj-prompt");
    if (promptBtn) on(promptBtn, "click", openPalette as EventListener);
    if (pal) on(pal, "click", closePalette as EventListener);
    if (palCard) on(palCard, "click", ((e: Event) => e.stopPropagation()) as EventListener);
    if (palInput) {
      on(palInput, "input", ((e: Event) => {
        const q = (e.target as HTMLInputElement).value.trim().toLowerCase();
        const hay = (r: Route) => (r.label + " " + r.hint + " " + (r.kw || "")).toLowerCase();
        palShown = !q ? ROUTES : ROUTES.filter((r) => hay(r).includes(q));
        if (q && !palShown.length) palShown = ROUTES.filter((r) => fuzzy(q, hay(r)));
        palSel = 0;
        renderPalette();
      }) as EventListener);
      on(palInput, "keydown", ((e: KeyboardEvent) => {
        if (e.key === "ArrowDown") { e.preventDefault(); palSel = Math.min(palSel + 1, palShown.length - 1); renderPalette(); }
        else if (e.key === "ArrowUp") { e.preventDefault(); palSel = Math.max(palSel - 1, 0); renderPalette(); }
        else if (e.key === "Enter") { e.preventDefault(); execRoute(palShown[palSel]); }
      }) as EventListener);
    }
    on(document, "keydown", ((e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); openPalette(); }
      else if (e.key === "Escape") closePalette();
    }) as EventListener);

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      window.clearTimeout(hardShow);
      window.clearTimeout(respT1);
      triggers.forEach((t) => t.kill());
      tweens.forEach((t) => t.kill());
      listeners.forEach(([t, ev, fn]) => t.removeEventListener(ev, fn));
      document.body.style.cursor = "";
      renderer?.dispose();
    };
  }, []);

  return null;
}
