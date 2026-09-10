"use client";

import { useEffect, useLayoutEffect } from "react";
import * as THREE from "three";

/**
 * THE LAB — one procedural room, one camera, scroll is the walk.
 * Station 0 is the lobby (click targets → camera states, ESC returns).
 * Every page section after it is a station on a Catmull-Rom path through
 * the room; arriving powers that part of the room up: board spot, racks
 * booting, monitors switching content, the lamp, the window, the neon.
 * Conductor: exact progress drives the DOM (station class + events),
 * damped progress drives the camera. Renders every frame, DPR steps down
 * when frames run long.
 */

const useIso = typeof window !== "undefined" ? useLayoutEffect : useEffect;
type Mode = "home" | "desk" | "chip" | "rack" | "board";
const STATIONS = ["vj-hero", "vj-about", "vj-focus", "vj-pipeline", "vj-work", "vj-projects", "vj-cta"];
const PROJECTS = [
  { title: "AutoSteer", kind: "Agents · Orchestration", desc: "Routes each request to the right specialist — 42 agents, config-driven." },
  { title: "ChemRAG", kind: "RAG · Compliance", desc: "Hybrid retrieval with grounding guardrails and LLM-as-judge evaluation." },
  { title: "Eval Harness", kind: "LLM Evaluation", desc: "Golden sets, regression gates and groundedness scoring for a 4M-row corpus." },
];

export default function Lab3D() {
  useIso(() => {
    const canvas = document.getElementById("vj-gl") as HTMLCanvasElement | null;
    const hintEl = document.getElementById("vj-lab-hint");
    const capEl = document.getElementById("vj-lab-cap");
    const backEl = document.getElementById("vj-lab-back");
    if (!canvas) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = matchMedia("(hover: none)").matches;

    /* ---------------- helpers ---------------- */
    let seed = 1337;
    const rand = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
    const rr = (a: number, b: number) => a + rand() * (b - a);
    const V3 = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
    const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
    const damp = (c: number, t: number, l: number, dt: number) => c + (t - c) * (1 - Math.exp(-l * dt));
    const sm = (a: number, b: number, x: number) => { const u = clamp((x - a) / (b - a), 0, 1); return u * u * (3 - 2 * u); };
    const disposables: Array<{ dispose: () => void }> = [];
    const canvasTex = (w: number, h: number, draw: (g: CanvasRenderingContext2D, w: number, h: number) => void, o: { repeat?: [number, number]; linear?: boolean } = {}) => {
      const c = document.createElement("canvas"); c.width = w; c.height = h;
      const g = c.getContext("2d")!; draw(g, w, h);
      const t = new THREE.CanvasTexture(c);
      t.colorSpace = o.linear ? THREE.NoColorSpace : THREE.SRGBColorSpace;
      if (o.repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(o.repeat[0], o.repeat[1]); }
      t.anisotropy = 8; disposables.push(t); return t;
    };
    const reliefFrom = (src: HTMLCanvasElement, strength = 2.2, size = 512) => {
      const s = document.createElement("canvas"); s.width = s.height = size;
      const sc = s.getContext("2d")!; sc.filter = "blur(1.2px)"; sc.drawImage(src, 0, 0, size, size); sc.filter = "none";
      const d = sc.getImageData(0, 0, size, size).data; const lum = new Float32Array(size * size);
      for (let i = 0, j = 0; i < d.length; i += 4, j++) lum[j] = (d[i] * 0.299 + d[i + 1] * 0.587 + d[i + 2] * 0.114) / 255;
      const out = document.createElement("canvas"); out.width = out.height = size; const oc = out.getContext("2d")!; const img = oc.createImageData(size, size);
      const at = (x: number, y: number) => lum[((y + size) % size) * size + ((x + size) % size)];
      for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) { const gx = (at(x + 1, y) - at(x - 1, y)) * strength, gy = (at(x, y + 1) - at(x, y - 1)) * strength; const l = Math.hypot(gx, gy, 1); const k = (y * size + x) * 4; img.data[k] = (-gx / l * 0.5 + 0.5) * 255; img.data[k + 1] = (-gy / l * 0.5 + 0.5) * 255; img.data[k + 2] = (1 / l * 0.5 + 0.5) * 255; img.data[k + 3] = 255; }
      oc.putImageData(img, 0, 0); const t = new THREE.CanvasTexture(out); t.colorSpace = THREE.NoColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; disposables.push(t); return t;
    };
    const speckle = (g: CanvasRenderingContext2D, w: number, h: number, n: number, cols: string[], r = 1.2) => { for (let i = 0; i < n; i++) { g.fillStyle = cols[(rand() * cols.length) | 0]; const s = r * (0.5 + rand()); g.fillRect(rand() * w, rand() * h, s, s); } };
    const std = (o: THREE.MeshStandardMaterialParameters) => { const m = new THREE.MeshStandardMaterial({ roughness: 0.9, metalness: 0, envMapIntensity: 0.55, ...o }); disposables.push(m); return m; };
    const basic = (o: THREE.MeshBasicMaterialParameters) => { const m = new THREE.MeshBasicMaterial(o); disposables.push(m); return m; };
    const scene = new THREE.Scene();
    const add = (m: THREE.Mesh, parent?: THREE.Object3D) => { (parent || scene).add(m); m.castShadow = true; m.receiveShadow = true; disposables.push(m.geometry); return m; };
    const box = (w: number, h: number, d: number, mat: THREE.Material, x = 0, y = 0, z = 0, parent?: THREE.Object3D) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); return add(m, parent); };
    const plane = (w: number, h: number, mat: THREE.Material, x: number, y: number, z: number, parent?: THREE.Object3D) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.position.set(x, y, z); return add(m, parent); };
    const cyl = (rt: number, rb: number, h: number, mat: THREE.Material, x: number, y: number, z: number, parent?: THREE.Object3D, seg = 24) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), mat); m.position.set(x, y, z); return add(m, parent); };

    /* ---------------- renderer / post ---------------- */
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: "high-performance" });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.0;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    renderer.shadowMap.autoUpdate = false;
    let DPR = Math.min(window.devicePixelRatio || 1, coarse ? 1.25 : 1.4);
    scene.background = new THREE.Color(0x07080c);
    scene.fog = new THREE.FogExp2(0x07080c, 0.034);
    const camera = new THREE.PerspectiveCamera(50, 1.6, 0.08, 60);
    const rt = new THREE.WebGLRenderTarget(2, 2, { type: THREE.HalfFloatType, depthBuffer: true, stencilBuffer: false, samples: coarse ? 2 : 4 });
    /* a quiet bloom: bright pass at quarter res, two blurs, added back at a low weight —
       what makes screens, panels and the neon glow instead of sit flat */
    const rtB = new THREE.WebGLRenderTarget(2, 2, { type: THREE.HalfFloatType, depthBuffer: false });
    const rtB2 = new THREE.WebGLRenderTarget(2, 2, { type: THREE.HalfFloatType, depthBuffer: false });
    const fsQuad = new THREE.PlaneGeometry(2, 2);
    const brightMat = new THREE.ShaderMaterial({ uniforms: { tS: { value: rt.texture } }, vertexShader: "varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }", fragmentShader: "uniform sampler2D tS; varying vec2 vUv; void main(){ vec3 c=texture2D(tS,vUv).rgb; float l=dot(c,vec3(.2126,.7152,.0722)); gl_FragColor=vec4(c*smoothstep(.55,1.3,l),1.); }", depthTest: false, depthWrite: false });
    const blurMat = new THREE.ShaderMaterial({ uniforms: { tS: { value: null }, uDir: { value: new THREE.Vector2() } }, vertexShader: "varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }", fragmentShader: "uniform sampler2D tS; uniform vec2 uDir; varying vec2 vUv; void main(){ vec3 s=texture2D(tS,vUv).rgb*.227; s+=texture2D(tS,vUv+uDir*1.384).rgb*.316; s+=texture2D(tS,vUv-uDir*1.384).rgb*.316; s+=texture2D(tS,vUv+uDir*3.23).rgb*.07; s+=texture2D(tS,vUv-uDir*3.23).rgb*.07; gl_FragColor=vec4(s,1.); }", depthTest: false, depthWrite: false });
    const bScene = new THREE.Scene(); const bMesh = new THREE.Mesh(fsQuad, brightMat); bScene.add(bMesh);
    const postScene = new THREE.Scene();
    const postCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const postMat = new THREE.ShaderMaterial({
      uniforms: { tDiffuse: { value: rt.texture }, tBloom: { value: rtB.texture }, uRes: { value: new THREE.Vector2(2, 2) }, uFade: { value: 0 }, uTime: { value: 0 }, uAber: { value: 0.5 }, uGrain: { value: 0.03 }, uVig: { value: 0.38 }, uDim: { value: 0 } },
      vertexShader: "varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }",
      fragmentShader: `
        uniform sampler2D tDiffuse; uniform sampler2D tBloom; uniform vec2 uRes; uniform float uFade,uTime,uAber,uGrain,uVig,uDim; varying vec2 vUv;
        float hash(vec2 v){ return fract(sin(dot(v,vec2(89.44,19.36)))*22189.22); }
        void main(){
          vec2 uv=vUv; vec2 c=uv-0.5; float r2=dot(c,c); vec2 px=uAber/uRes*c*3.0;
          vec3 col; col.r=texture2D(tDiffuse,uv+px).r; col.g=texture2D(tDiffuse,uv).g; col.b=texture2D(tDiffuse,uv-px).b;
          col+=texture2D(tBloom,uv).rgb*0.32;
          col*=1.0-uVig*smoothstep(0.18,0.75,r2); col*=uFade*(1.0-uDim);
          gl_FragColor=vec4(col,1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
          gl_FragColor.rgb+=(hash(uv*uRes+fract(uTime)*vec2(127.1,311.7))-0.5)*uGrain;
        }`,
      depthTest: false, depthWrite: false,
    });
    postScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), postMat));

    /* ---------------- environment (what the metal and the floor reflect) ---------------- */
    {
      const pm = new THREE.PMREMGenerator(renderer);
      const env = new THREE.Scene();
      env.add(new THREE.Mesh(new THREE.SphereGeometry(30, 16, 12), new THREE.MeshBasicMaterial({ side: THREE.BackSide, color: 0x0b0d13 })));
      for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(2, 0.7), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.6, 1.75, 2.0) })); m.position.set(-4.5 + i * 4.5, 3.6, -3.2 + j * 3.4); m.rotation.x = Math.PI / 2; env.add(m); }
      const win = new THREE.Mesh(new THREE.PlaneGeometry(6, 2.2), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.25, 0.35, 0.6) })); win.position.set(3.5, 2, -5); env.add(win);
      const envRT = pm.fromScene(env, 0.04); scene.environment = envRT.texture; disposables.push(envRT); pm.dispose();
    }

    /* ---------------- textures ---------------- */
    const concreteC = document.createElement("canvas");
    const floorTex = (() => {
      const c = concreteC; c.width = c.height = 1024; const g = c.getContext("2d")!;
      g.fillStyle = "#6f747c"; g.fillRect(0, 0, 1024, 1024);
      speckle(g, 1024, 1024, 9000, ["rgba(255,255,255,0.05)", "rgba(0,0,0,0.18)", "rgba(120,130,150,0.12)"], 2.6);
      for (let i = 0; i < 40; i++) { g.strokeStyle = "rgba(0,0,0,0.16)"; g.lineWidth = rr(0.6, 2); g.beginPath(); g.moveTo(rand() * 1024, rand() * 1024); g.lineTo(rand() * 1024, rand() * 1024); g.stroke(); }
      g.strokeStyle = "rgba(0,0,0,0.5)"; g.lineWidth = 3; for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(i * 256, 0); g.lineTo(i * 256, 1024); g.stroke(); g.beginPath(); g.moveTo(0, i * 256); g.lineTo(1024, i * 256); g.stroke(); }
      const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(4, 5.5); t.anisotropy = 8; disposables.push(t); return t;
    })();
    const floorNormal = reliefFrom(concreteC, 1.6, 256); floorNormal.repeat.set(4, 5.5);
    const wallTex = canvasTex(512, 1024, (g, w, h) => {
      g.fillStyle = "#5f6570"; g.fillRect(0, 0, w, h);
      // soft mottling at a large scale reads as plaster, not noise
      for (let i = 0; i < 60; i++) { const r = g.createRadialGradient(rand() * w, rand() * h, 0, rand() * w, rand() * h, 120 + rand() * 200); r.addColorStop(0, `rgba(${rand() < 0.5 ? "255,255,255" : "0,0,0"},0.035)`); r.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = r; g.fillRect(0, 0, w, h); }
      // baked occlusion: darker toward the floor and the ceiling line
      const ao = g.createLinearGradient(0, 0, 0, h); ao.addColorStop(0, "rgba(0,0,0,0.22)"); ao.addColorStop(0.12, "rgba(0,0,0,0)"); ao.addColorStop(0.8, "rgba(0,0,0,0)"); ao.addColorStop(1, "rgba(0,0,0,0.42)"); g.fillStyle = ao; g.fillRect(0, 0, w, h);
    }, { repeat: [3, 1] });
    const contactTex = canvasTex(256, 256, (g, w, h) => { const r = g.createRadialGradient(128, 128, 10, 128, 128, 128); r.addColorStop(0, "rgba(0,0,0,0.75)"); r.addColorStop(0.55, "rgba(0,0,0,0.28)"); r.addColorStop(1, "rgba(0,0,0,0)"); g.clearRect(0, 0, w, h); g.fillStyle = r; g.fillRect(0, 0, w, h); });
    const contactMat = new THREE.MeshBasicMaterial({ map: contactTex, transparent: true, depthWrite: false, opacity: 0.85 }); disposables.push(contactMat);
    const contact = (w: number, d: number, x: number, z: number, rot = 0) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), contactMat); m.rotation.set(-Math.PI / 2, 0, rot); m.position.set(x, 0.006, z); m.renderOrder = 1; scene.add(m); disposables.push(m.geometry); return m; };
    const ceilTex = canvasTex(512, 512, (g, w, h) => { g.fillStyle = "#4a5059"; g.fillRect(0, 0, w, h); g.strokeStyle = "rgba(0,0,0,0.5)"; g.lineWidth = 4; for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(i * 128, 0); g.lineTo(i * 128, h); g.stroke(); g.beginPath(); g.moveTo(0, i * 128); g.lineTo(w, i * 128); g.stroke(); } }, { repeat: [4, 5.5] });
    const metalTex = canvasTex(256, 256, (g, w, h) => { g.fillStyle = "#4a4f58"; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 2) { g.fillStyle = `rgba(255,255,255,${(rand() * 0.06).toFixed(3)})`; g.fillRect(0, y, w, 1); } });
    const ventTex = canvasTex(256, 128, (g, w, h) => { g.fillStyle = "#0b0c0f"; g.fillRect(0, 0, w, h); g.fillStyle = "#1c1f25"; for (let y = 6; y < h; y += 10) g.fillRect(0, y, w, 4); });
    const cityTex = canvasTex(1024, 512, (g, w, h) => {
      const sky = g.createLinearGradient(0, 0, 0, h); sky.addColorStop(0, "#04060c"); sky.addColorStop(0.6, "#0a1020"); sky.addColorStop(1, "#141a2e"); g.fillStyle = sky; g.fillRect(0, 0, w, h);
      for (let i = 0; i < 180; i++) { g.fillStyle = `rgba(255,255,255,${(rand() * 0.6).toFixed(2)})`; g.fillRect(rand() * w, rand() * h * 0.5, 1, 1); }
      let x = 0; while (x < w) { const bw = rr(18, 70), bh = rr(60, 260); g.fillStyle = "#070a12"; g.fillRect(x, h - bh, bw, bh); for (let wy = h - bh + 8; wy < h - 6; wy += 9) for (let wx = x + 4; wx < x + bw - 4; wx += 7) { if (rand() < 0.42) { g.fillStyle = rand() < 0.75 ? "rgba(255,214,150,0.85)" : "rgba(120,190,255,0.85)"; g.fillRect(wx, wy, 3, 4); } } x += bw + rr(2, 8); }
      const hz = g.createLinearGradient(0, h * 0.55, 0, h); hz.addColorStop(0, "rgba(40,60,110,0)"); hz.addColorStop(1, "rgba(40,60,110,0.35)"); g.fillStyle = hz; g.fillRect(0, 0, w, h);
    });
    const neonTex = canvasTex(1024, 256, (g, w, h) => {
      g.clearRect(0, 0, w, h); g.textAlign = "center"; g.textBaseline = "middle";
      g.font = '600 150px "Geist", "Segoe UI", sans-serif'; g.shadowColor = "#7cc4ff"; g.shadowBlur = 40; g.strokeStyle = "#dff2ff"; g.lineWidth = 6; g.strokeText("VJ/", w / 2, h / 2 + 8);
      g.shadowBlur = 0; g.fillStyle = "#ffffff"; g.font = '600 140px "Geist", "Segoe UI", sans-serif'; g.fillText("VJ/", w / 2, h / 2 + 8);
    });
    const boardTex = canvasTex(1536, 864, (g, w, h) => {
      const S = w / 2048; g.setTransform(S, 0, 0, S, 0, 0); w = 2048; h = 1152;
      g.fillStyle = "#f4f5f2"; g.fillRect(0, 0, w, h); speckle(g, w, h, 4000, ["rgba(0,0,0,0.035)", "rgba(255,255,255,0.5)"], 1.6);
      g.strokeStyle = "rgba(0,0,0,0.05)"; g.lineWidth = 1; for (let x = 0; x < w; x += 64) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); } for (let y = 0; y < h; y += 64) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
      g.lineCap = "round"; g.lineJoin = "round";
      g.fillStyle = "#101317"; g.font = '600 74px "Geist", "Segoe UI", sans-serif'; g.fillText("How the work gets built", 90, 150);
      g.strokeStyle = "#1d4ed8"; g.lineWidth = 9; g.beginPath(); g.moveTo(92, 178); g.lineTo(940, 172); g.stroke();
      const nodes = ["INGEST", "TRAIN", "ORCHESTRATE", "SHIP"], bw = 380, bh = 150, y0 = 300, gap = 96, x0 = (w - (bw * 4 + gap * 3)) / 2;
      g.font = '600 64px "Geist Mono", "Consolas", monospace';
      nodes.forEach((t, i) => { const x = x0 + i * (bw + gap); g.strokeStyle = i === 3 ? "#e2452b" : "#1d4ed8"; g.lineWidth = 10; g.strokeRect(x, y0, bw, bh); g.fillStyle = "#101317"; g.fillText(t, x + (bw - g.measureText(t).width) / 2, y0 + 100); if (i < 3) { g.strokeStyle = "#101317"; g.lineWidth = 9; g.beginPath(); g.moveTo(x + bw + 10, y0 + bh / 2); g.lineTo(x + bw + gap - 12, y0 + bh / 2); g.stroke(); g.beginPath(); g.moveTo(x + bw + gap - 40, y0 + bh / 2 - 26); g.lineTo(x + bw + gap - 12, y0 + bh / 2); g.lineTo(x + bw + gap - 40, y0 + bh / 2 + 26); g.stroke(); } });
      g.font = '500 62px "Geist Mono", "Consolas", monospace'; g.fillStyle = "#101317";
      g.fillText("eval gate  →  96% zero-failure", 110, 640); g.fillText("cost  ₹1 → 4p / doc   (25×)", 110, 750);
      g.fillStyle = "#e2452b"; g.fillText("red-team  ·  OWASP LLM Top 10", 110, 860);
      g.strokeStyle = "#1d4ed8"; g.lineWidth = 7; for (let i = 0; i < 5; i++) { g.beginPath(); g.arc(1420 + i * 120, 640, 26, 0, 6.3); g.stroke(); g.beginPath(); g.arc(1420 + i * 120, 900, 26, 0, 6.3); g.stroke(); }
      g.strokeStyle = "rgba(29,78,216,0.45)"; g.lineWidth = 4; for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) if (rand() < 0.4) { g.beginPath(); g.moveTo(1420 + i * 120, 668); g.lineTo(1420 + j * 120, 872); g.stroke(); }
      g.fillStyle = "#1d4ed8"; g.font = '500 44px "Geist Mono", "Consolas", monospace'; g.fillText("softmax(QKᵀ/√d)·V", 1400, 1020);
    });
    const softTex = canvasTex(128, 128, (g, w, h) => { const r = g.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, "rgba(255,255,255,1)"); r.addColorStop(0.4, "rgba(255,255,255,0.35)"); r.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = r; g.fillRect(0, 0, w, h); });

    /* ---------------- materials ---------------- */
    const matFloor = std({ map: floorTex, normalMap: floorNormal, roughness: 0.62, metalness: 0.08, color: 0x8a9099, envMapIntensity: 0.8 }); matFloor.normalScale.set(0.45, 0.45);
    const matWall = std({ map: wallTex, roughness: 0.96, color: 0xb4b9c2, envMapIntensity: 0.25 });
    const matCeil = std({ map: ceilTex, roughness: 0.95 });
    const matMetal = std({ map: metalTex, roughness: 0.38, metalness: 0.7, color: 0xc4cad4, envMapIntensity: 0.9 });
    const matDark = std({ color: 0x0c0e12, roughness: 0.5, metalness: 0.25, envMapIntensity: 0.7 });
    const matVent = std({ map: ventTex, roughness: 0.7, metalness: 0.3 });
    const matGlass = new THREE.MeshPhysicalMaterial({ color: 0x9fb7d8, roughness: 0.08, metalness: 0, transparent: true, opacity: 0.18 }); disposables.push(matGlass);
    const matWood = std({ color: 0x6b4c33, roughness: 0.42, envMapIntensity: 0.7 });
    const matWhite = std({ color: 0xdfe3ea, roughness: 0.5 });
    const matPanel = basic({ color: 0xaab6ca });
    const matBlue = basic({ color: 0x3b82f6 });

    /* ---------------- room (x: -7..7, z: -5..4, h: 3.6) ---------------- */
    const floor = plane(16, 22, matFloor, 0, 0, 4.5); floor.rotation.x = -Math.PI / 2; floor.castShadow = false;
    const ceil = plane(16, 22, matCeil, 0, 3.6, 4.5); ceil.rotation.x = Math.PI / 2; ceil.castShadow = false;
    plane(16, 3.6, matWall, 0, 1.8, -5);
    const wl = plane(22, 3.6, matWall, -7, 1.8, 5.5); wl.rotation.y = Math.PI / 2;
    const wrt = plane(22, 3.6, matWall, 7, 1.8, 5.5); wrt.rotation.y = -Math.PI / 2;
    box(16, 0.12, 0.04, matDark, 0, 0.06, -4.98);
    const panelLights: THREE.PointLight[] = [];
    for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) {
      const x = -4.5 + i * 4.5, z = -3.2 + j * 3.4;
      const p = plane(1.9, 0.6, matPanel, x, 3.58, z); p.rotation.x = Math.PI / 2; p.castShadow = false;
      box(2.0, 0.05, 0.7, matDark, x, 3.57, z);
      if (j === 0) { const l = new THREE.PointLight(0xe2e9f4, 16, 12, 2); l.position.set(x, 3.3, z + 1.7); scene.add(l); panelLights.push(l); }
    }

    /* window */
    const cityMat = basic({ map: cityTex, toneMapped: false });
    const moon = new THREE.DirectionalLight(0x9db8ff, 1.7);
    (function windowBay() {
      const x0 = 0.6, x1 = 6.4, y0 = 0.95, y1 = 3.05, z = -4.98;
      const city = plane(x1 - x0, y1 - y0, cityMat, (x0 + x1) / 2, (y0 + y1) / 2, z + 0.02); city.castShadow = false; city.receiveShadow = false;
      const g = plane(x1 - x0, y1 - y0, matGlass, (x0 + x1) / 2, (y0 + y1) / 2, z + 0.05); g.castShadow = false;
      box(x1 - x0 + 0.16, 0.08, 0.1, matDark, (x0 + x1) / 2, y0 - 0.04, z + 0.06); box(x1 - x0 + 0.16, 0.08, 0.1, matDark, (x0 + x1) / 2, y1 + 0.04, z + 0.06);
      box(0.08, y1 - y0 + 0.16, 0.1, matDark, x0 - 0.04, (y0 + y1) / 2, z + 0.06); box(0.08, y1 - y0 + 0.16, 0.1, matDark, x1 + 0.04, (y0 + y1) / 2, z + 0.06);
      for (let i = 1; i < 3; i++) box(0.05, y1 - y0, 0.08, matDark, x0 + (x1 - x0) * i / 3, (y0 + y1) / 2, z + 0.06);
      box(x1 - x0, 0.05, 0.08, matDark, (x0 + x1) / 2, (y0 + y1) / 2, z + 0.06);
      box(x1 - x0 + 0.3, 0.06, 0.28, matWhite, (x0 + x1) / 2, y0 - 0.1, z + 0.14);
      moon.position.set(3.5, 3.2, -4.5); moon.target.position.set(1.5, 0.4, 1.5); scene.add(moon, moon.target);
      moon.castShadow = true; moon.shadow.mapSize.set(coarse ? 1024 : 2048, coarse ? 1024 : 2048); moon.shadow.radius = coarse ? 8 : 14; moon.shadow.blurSamples = 16; moon.shadow.camera.left = -8; moon.shadow.camera.right = 8; moon.shadow.camera.top = 6; moon.shadow.camera.bottom = -6; moon.shadow.camera.near = 0.5; moon.shadow.camera.far = 20; moon.shadow.bias = -0.001; moon.shadow.normalBias = 0.04;
    })();

    /* racks */
    const rackHit: THREE.Object3D[] = [];
    const leds: { mesh: THREE.InstancedMesh; ph: Float32Array; n: number }[] = [];
    const rackLights: THREE.PointLight[] = [];
    const rackBoot = [0, 0, 0, 0, 0];
    const ledMat = basic({ color: 0x1d4ed8, toneMapped: false });
    (function racks() {
      const RW = 0.62, RH = 2.3, RD = 0.9;
      for (let r = 0; r < 5; r++) {
        const x = -6.5 + r * 0.74, z = -4.5;
        const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g);
        box(RW, RH, RD, matMetal, 0, RH / 2, 0, g);
        box(RW - 0.06, RH - 0.1, 0.02, matDark, 0, RH / 2, RD / 2 + 0.005, g);
        const units = 11;
        for (let u = 0; u < units; u++) { const y = 0.14 + u * 0.195; box(RW - 0.1, 0.16, 0.06, matVent, 0, y, RD / 2 + 0.035, g); box(RW - 0.1, 0.02, 0.07, matMetal, 0, y + 0.08, RD / 2 + 0.03, g); }
        const N = units * 3, inst = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.02, 0.02), ledMat, N); disposables.push(inst.geometry);
        const m = new THREE.Matrix4(); const ph = new Float32Array(N); let k = 0;
        for (let u = 0; u < units; u++) for (let c = 0; c < 3; c++) { m.makeTranslation(RW / 2 - 0.09 - c * 0.04, 0.14 + u * 0.195, RD / 2 + 0.071); inst.setMatrixAt(k, m); ph[k++] = rand() * 6.28; }
        g.add(inst); leds.push({ mesh: inst, ph, n: N });
        const hit = new THREE.Mesh(new THREE.BoxGeometry(RW, RH, RD), basic({ visible: false })); hit.position.set(0, RH / 2, 0); g.add(hit); rackHit.push(hit);
      }
      for (let k = 0; k < 2; k++) { const l = new THREE.PointLight(0x4f7cff, 6, 4.5, 2); l.position.set(-5.9 + k * 1.6, 1.2, -3.8); scene.add(l); rackLights.push(l); }
      const rackSlab = new THREE.Mesh(new THREE.BoxGeometry(coarse ? 4.8 : 4.0, coarse ? 3.4 : 2.4, coarse ? 2.6 : 1.2), basic({ visible: false })); rackSlab.position.set(-5.0, 1.2, -4.4); scene.add(rackSlab); rackHit.push(rackSlab); disposables.push(rackSlab.geometry);
      box(4.2, 0.06, 0.2, matDark, -4.3, 3.3, -4.4);
      const cableMat = std({ color: 0x0b0d12, roughness: 0.5 });
      for (let i = 0; i < 3; i++) {
        const pts = [V3(-5.5 + i * 0.6, 0.06, -4.0), V3(-3.4 + i * 0.3, 0.03, -3.4 + i * 0.2), V3(-0.8 + i * 0.4, 0.03, -3.0 - i * 0.15), V3(1.4 + i * 0.2, 0.05, -3.2), V3(2.2, 0.72, -3.0)];
        const tube = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 48, 0.014, 8, false), cableMat); add(tube);
      }
    })();

    /* desk + monitors */
    const deskHit: THREE.Object3D[] = [];
    type Mon = { mesh: THREE.Mesh; tex: THREE.CanvasTexture; ctx: CanvasRenderingContext2D; i: number; light: THREE.PointLight; pos: THREE.Vector3; dir: THREE.Vector3; screen: string };
    const monitors: Mon[] = [];
    const DX = 2.6, DZ = -3.5, DH = 0.74;
    const lampL = new THREE.SpotLight(0xffe2b8, 22, 3.5, 0.9, 0.6, 1.5);
    const monLight = new THREE.PointLight(0x9cc8ff, 7, 3.2, 2); monLight.position.set(DX, DH + 0.55, DZ + 0.4); scene.add(monLight);
    (function desk() {
      const DW = 3.0, DD = 0.85;
      box(DW, 0.04, DD, matWood, DX, DH, DZ);
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(0.05, DH, 0.05, matDark, DX + sx * (DW / 2 - 0.08), DH / 2, DZ + sz * (DD / 2 - 0.08));
      box(0.42, 0.018, 0.14, matDark, DX - 0.1, DH + 0.03, DZ + 0.3); box(0.06, 0.02, 0.1, matDark, DX + 0.4, DH + 0.03, DZ + 0.3);
      cyl(0.045, 0.04, 0.1, matWhite, DX + 1.2, DH + 0.07, DZ + 0.15);
      cyl(0.08, 0.1, 0.02, matDark, DX + 1.35, DH + 0.03, DZ - 0.25); cyl(0.012, 0.012, 0.6, matDark, DX + 1.35, DH + 0.33, DZ - 0.25);
      const head = cyl(0.06, 0.09, 0.14, matDark, DX + 1.2, DH + 0.62, DZ - 0.2); head.rotation.z = 0.8;
      lampL.position.set(DX + 1.2, DH + 0.6, DZ - 0.2); lampL.target.position.set(DX + 0.3, DH, DZ + 0.2); scene.add(lampL, lampL.target);
      const specs: [number, number, number, string][] = [[-0.98, -0.32, 0.22, "chemrag"], [0, 0, 0, "router"], [0.98, -0.32, -0.22, "eval"]];
      specs.forEach(([ox, oz, yaw, screen], i) => {
        const g = new THREE.Group(); g.position.set(DX + ox, DH, DZ - 0.15 + oz); g.rotation.y = yaw; scene.add(g);
        box(0.22, 0.02, 0.16, matDark, 0, 0.01, 0.02, g); box(0.03, 0.22, 0.03, matDark, 0, 0.12, 0, g);
        box(0.92, 0.56, 0.035, matDark, 0, 0.5, 0.02, g);
        const c = document.createElement("canvas"); c.width = 640; c.height = 400; const ctx = c.getContext("2d")!;
        const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; disposables.push(tex);
        const scr = plane(0.86, 0.5, basic({ map: tex, toneMapped: false }), 0, 0.5, 0.04, g); scr.castShadow = false; scr.receiveShadow = false;
        const light = monLight;
        deskHit.push(scr); scr.userData.mon = i;
        const pos = g.localToWorld(V3(0, 0.5, 0.04)); const dir = V3(Math.sin(yaw), 0, Math.cos(yaw));
        monitors.push({ mesh: scr, tex, ctx, i, light, pos, dir, screen });
      });
      const deskSlab = new THREE.Mesh(new THREE.BoxGeometry(coarse ? 4.6 : 3.2, coarse ? 2.0 : 1.1, coarse ? 2.2 : 1.0), basic({ visible: false })); deskSlab.position.set(DX, DH + 0.55, DZ - 0.1); deskSlab.userData.mon = 1; scene.add(deskSlab); deskHit.push(deskSlab); disposables.push(deskSlab.geometry);
      const chairMat = std({ color: 0x14161b, roughness: 0.7 });
      cyl(0.03, 0.03, 0.4, matMetal, DX, 0.2, DZ + 0.75); cyl(0.3, 0.3, 0.03, chairMat, DX, 0.02, DZ + 0.75);
      box(0.5, 0.06, 0.5, chairMat, DX, 0.44, DZ + 0.75); box(0.5, 0.55, 0.06, chairMat, DX, 0.72, DZ + 0.98);
    })();

    /* chip on the pedestal */
    const chipHit: THREE.Object3D[] = [];
    const PED = V3(-2.4, 0, -1.5);
    let dustRef: THREE.Points | null = null;
    const bitClouds: { geo: THREE.BufferGeometry; vel: Float32Array; n: number; seed: (i: number, f: boolean) => void; pos: Float32Array }[] = [];
    let die: THREE.Mesh | null = null, dieMat: THREE.MeshStandardMaterial | null = null;
    const chipGroup = new THREE.Group();
    let spin = 0, burst = 0;
    const chipSpot = new THREE.SpotLight(0xdde9ff, 90, 5.5, 0.42, 0.5, 1.4);
    const circuitTexture = () => {
      const S = 512, c = document.createElement("canvas"); c.width = c.height = S; const x = c.getContext("2d")!;
      x.fillStyle = "#0a1424"; x.fillRect(0, 0, S, S); x.strokeStyle = "rgba(120,180,255,0.5)"; x.lineWidth = 4; x.strokeRect(14, 14, S - 28, S - 28);
      x.fillStyle = "#12234a"; x.fillRect(S * 0.3, S * 0.3, S * 0.4, S * 0.4); x.strokeStyle = "rgba(56,189,248,0.9)"; x.lineWidth = 3; x.strokeRect(S * 0.3, S * 0.3, S * 0.4, S * 0.4);
      x.lineWidth = 1.5; for (let i = 0; i < 60; i++) { x.strokeStyle = rand() < 0.35 ? "rgba(56,189,248,0.85)" : "rgba(70,110,180,0.55)"; const p = 30 + rand() * (S - 60); x.beginPath(); if (rand() < 0.5) { x.moveTo(30, p); x.lineTo(S - 30, p); } else { x.moveTo(p, 30); x.lineTo(p, S - 30); } x.stroke(); }
      for (let i = 0; i < 200; i++) { x.fillStyle = rand() < 0.5 ? "rgba(56,189,248,0.95)" : "rgba(90,150,225,0.75)"; x.fillRect(25 + rand() * (S - 50), 25 + rand() * (S - 50), 3, 3); }
      x.fillStyle = "rgba(225,240,255,0.96)"; x.font = "bold 26px monospace"; x.textAlign = "center"; x.fillText("AI", S / 2, S / 2 - 3); x.font = "bold 12px monospace"; x.fillText("NPU", S / 2, S / 2 + 15);
      const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; disposables.push(t); return t;
    };
    (function chip() {
      cyl(0.2, 0.26, 0.9, matDark, PED.x, 0.45, PED.z); cyl(0.3, 0.3, 0.03, matMetal, PED.x, 0.915, PED.z);
      const ring = cyl(0.3, 0.3, 0.01, basic({ color: 0x60a5fa, toneMapped: false }), PED.x, 0.935, PED.z); ring.castShadow = false;
      chipGroup.position.set(PED.x, 1.3, PED.z); chipGroup.scale.setScalar(0.11); chipGroup.rotation.x = 0.55; scene.add(chipGroup);
      const sub = box(6.4, 0.42, 6.4, new THREE.MeshPhysicalMaterial({ color: 0x0c1013, metalness: 0.25, roughness: 0.62, clearcoat: 0.35, clearcoatRoughness: 0.5 }), 0, 0, 0, chipGroup); disposables.push(sub.material as THREE.Material);
      box(4.7, 0.32, 4.7, std({ color: 0x30363f, metalness: 1, roughness: 0.22 }), 0, 0.33, 0, chipGroup);
      const circuit = circuitTexture();
      dieMat = std({ map: circuit, emissiveMap: circuit, emissive: 0xffffff, emissiveIntensity: 1.3, metalness: 0.55, roughness: 0.38 });
      die = box(4.0, 0.34, 4.0, dieMat, 0, 0.5, 0, chipGroup);
      const pins = new THREE.InstancedMesh(new THREE.BoxGeometry(0.16, 0.1, 0.34), std({ color: 0xd9b45a, metalness: 1, roughness: 0.28 }), 52); disposables.push(pins.geometry);
      const m = new THREE.Matrix4(); let k = 0; for (let i = 0; i < 26; i++) { const x = -2.9 + 5.8 * (i / 25); m.setPosition(x, 0.02, 3.15); pins.setMatrixAt(k++, m); m.setPosition(x, 0.02, -3.15); pins.setMatrixAt(k++, m); }
      chipGroup.add(pins);
      const hit = new THREE.Mesh(new THREE.CylinderGeometry(coarse ? 1.3 : 0.75, coarse ? 1.3 : 0.75, coarse ? 2.6 : 1.8, 12), basic({ visible: false })); hit.position.set(PED.x, coarse ? 1.3 : 1.15, PED.z); scene.add(hit); chipHit.push(hit);
      chipSpot.position.set(PED.x + 0.2, 3.5, PED.z + 0.3); chipSpot.target.position.copy(PED); scene.add(chipSpot, chipSpot.target);
      chipSpot.castShadow = false; chipSpot.shadow.bias = -0.0005; chipSpot.shadow.normalBias = 0.02; chipSpot.shadow.camera.near = 0.5; chipSpot.shadow.camera.far = 6;
      const N = coarse ? 120 : 260, pp = new Float32Array(N * 3);
      for (let i = 0; i < N; i++) { pp[i * 3] = PED.x + (rand() - 0.5) * 1.1; pp[i * 3 + 1] = 0.9 + rand() * 2.5; pp[i * 3 + 2] = PED.z + (rand() - 0.5) * 1.1; }
      const pg = new THREE.BufferGeometry(); pg.setAttribute("position", new THREE.BufferAttribute(pp, 3)); disposables.push(pg);
      const dust = new THREE.Points(pg, new THREE.PointsMaterial({ map: softTex, size: 0.014, color: 0xcfe0ff, transparent: true, opacity: 0.45, depthWrite: false, blending: THREE.AdditiveBlending })); scene.add(dust); disposables.push(dust.material as THREE.Material); dustRef = dust;
      const HALF = 60;
      for (const ch of ["0", "1"]) {
        const pos = new Float32Array(HALF * 3), vel = new Float32Array(HALF);
        const sd = (i: number, fresh: boolean) => { pos[i * 3] = (rand() - 0.5) * 3.2; pos[i * 3 + 1] = 0.7 + (fresh ? 0 : rand() * 6); pos[i * 3 + 2] = (rand() - 0.5) * 3.2; vel[i] = 0.4 + rand() * 0.9; };
        for (let i = 0; i < HALF; i++) sd(i, false);
        const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(pos, 3)); disposables.push(g);
        const bt = canvasTex(64, 64, (x) => { x.clearRect(0, 0, 64, 64); x.fillStyle = "#fff"; x.font = 'bold 46px "Geist Mono", monospace'; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(ch, 32, 34); });
        const pm = new THREE.PointsMaterial({ size: 0.05, map: bt, transparent: true, opacity: 0.9, depthWrite: false, color: ch === "1" ? 0x60a5fa : 0x93c5fd, sizeAttenuation: true }); disposables.push(pm);
        chipGroup.add(new THREE.Points(g, pm)); bitClouds.push({ geo: g, vel, n: HALF, seed: sd, pos });
      }
    })();

    /* whiteboard on the back wall */
    const boardHit: THREE.Object3D[] = [];
    const boardSpot = new THREE.SpotLight(0xffffff, 55, 6, 0.75, 0.5, 1.4);
    (function board() {
      const g = new THREE.Group(); g.position.set(-1.05, 2.0, -4.95); scene.add(g);
      box(3.7, 2.14, 0.04, matWhite, 0, 0, 0, g);
      const face = plane(3.6, 2.04, std({ map: boardTex, roughness: 0.35 }), 0, 0, 0.025, g); face.castShadow = false;
      box(3.7, 0.04, 0.12, matMetal, 0, -1.11, 0.05, g);
      box(0.12, 0.02, 0.02, matBlue, -0.6, -1.08, 0.08, g); box(0.12, 0.02, 0.02, basic({ color: 0xe2452b }), -0.4, -1.08, 0.08, g);
      boardHit.push(face);
      if (coarse) { const bigHit = new THREE.Mesh(new THREE.PlaneGeometry(5.2, 3.4), basic({ visible: false })); bigHit.position.set(0, 0.1, 0.03); g.add(bigHit); boardHit.push(bigHit); disposables.push(bigHit.geometry); }
      boardSpot.position.set(-1.05, 3.45, -3.2); boardSpot.target.position.set(-1.05, 1.8, -4.95); scene.add(boardSpot, boardSpot.target);
    })();

    /* right wall: neon, poster, plant · left wall: plant, crates */
    const neon = { plane: null as THREE.Mesh | null, light: null as THREE.PointLight | null, glow: null as THREE.Sprite | null, off: 0 };
    (function walls() {
      const np = plane(2.4, 0.6, basic({ map: neonTex, transparent: true, depthWrite: false, toneMapped: false }), 6.93, 2.5, -1.2); np.rotation.y = -Math.PI / 2; np.castShadow = false; neon.plane = np;
      const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: softTex, color: 0x9fd0ff, transparent: true, opacity: 0.14, blending: THREE.AdditiveBlending, depthWrite: false })); glow.position.set(6.85, 2.5, -1.2); glow.scale.set(3.6, 1.8, 1); scene.add(glow); neon.glow = glow; disposables.push(glow.material);
      const nl = new THREE.PointLight(0x9fd0ff, 16, 8, 2); nl.position.set(6.4, 2.5, -1.2); scene.add(nl); neon.light = nl;
      const poster = canvasTex(512, 700, (g, w, h) => { g.fillStyle = "#f4f4f2"; g.fillRect(0, 0, w, h); g.fillStyle = "#101317"; g.font = '600 30px "Geist", sans-serif'; g.fillText("Deepfake Detection", 40, 80); g.font = '500 20px "Geist Mono", monospace'; g.fillText("EfficientNet-B7 + Bi-LSTM", 40, 120); g.fillStyle = "#1d4ed8"; g.fillText("IEEE · 2026", 40, 152); g.fillStyle = "#c9ccd2"; for (let i = 0; i < 26; i++) g.fillRect(40, 200 + i * 17, 200 + rand() * 230, 6); g.strokeStyle = "#1d4ed8"; g.lineWidth = 3; g.strokeRect(300, 500, 170, 130); });
      const p = plane(0.7, 0.96, std({ map: poster, roughness: 0.8 }), 6.96, 1.5, 1.6); p.rotation.y = -Math.PI / 2;
      cyl(0.16, 0.12, 0.3, std({ color: 0x3b2f2a }), 6.3, 0.15, 3.2);
      const leaf = std({ color: 0x2f6b3a, roughness: 0.8, side: THREE.DoubleSide });
      for (let i = 0; i < 9; i++) { const l = plane(0.22, 0.5, leaf, 6.3 + Math.cos(i) * 0.1, 0.55 + rand() * 0.25, 3.2 + Math.sin(i) * 0.1); l.rotation.set(rr(-0.6, -0.2), i * 0.7, rr(-0.3, 0.3)); }
      cyl(0.2, 0.16, 0.42, std({ color: 0x2a2320 }), -6.4, 0.21, 0.6);
      for (let i = 0; i < 14; i++) { const l = plane(0.26, 0.75, leaf, -6.4 + Math.cos(i * 1.3) * 0.14, 0.75 + rand() * 0.45, 0.6 + Math.sin(i * 1.3) * 0.14); l.rotation.set(rr(-0.7, -0.2), i * 0.9, rr(-0.35, 0.35)); }
      const crate = std({ color: 0x2b2e35, roughness: 0.7 });
      box(0.9, 0.5, 0.6, crate, -6.4, 0.25, -2.2); box(0.9, 0.5, 0.6, crate, -6.4, 0.76, -2.15);
      const lbl = canvasTex(256, 128, (g, w, h) => { g.fillStyle = "#e9ecf1"; g.fillRect(0, 0, w, h); g.fillStyle = "#101317"; g.font = '600 34px "Geist Mono", monospace'; g.fillText("H100 ×8", 18, 58); g.font = '500 18px "Geist Mono", monospace'; g.fillText("FRAGILE · THIS WAY UP", 18, 96); });
      const lp = plane(0.44, 0.22, std({ map: lbl, roughness: 0.8 }), -5.94, 0.76, -2.15); lp.rotation.y = Math.PI / 2;
    })();

    /* contact shadows: the cheapest thing that stops objects floating */
    for (let r = 0; r < 5; r++) contact(1.2, 1.5, -6.5 + r * 0.74, -4.45);
    contact(4.2, 1.9, DX, DZ); contact(1.3, 1.3, DX, DZ + 0.75);
    contact(1.3, 1.3, PED.x, PED.z);
    contact(1.6, 1.3, -6.4, -2.2); contact(1.0, 1.0, -6.4, 0.6); contact(0.9, 0.9, 6.3, 3.2);
    // wall–floor seam
    const seam = new THREE.Mesh(new THREE.PlaneGeometry(16, 0.9), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, opacity: 0.55, map: canvasTex(4, 128, (g, w, h) => { const l = g.createLinearGradient(0, 0, 0, h); l.addColorStop(0, "rgba(0,0,0,0.7)"); l.addColorStop(1, "rgba(0,0,0,0)"); g.clearRect(0, 0, w, h); g.fillStyle = l; g.fillRect(0, 0, w, h); }) }));
    seam.rotation.x = -Math.PI / 2; seam.position.set(0, 0.005, -4.55); seam.renderOrder = 1; scene.add(seam); disposables.push(seam.geometry, seam.material as THREE.Material);

    /* lights */
    scene.add(new THREE.AmbientLight(0x7a8296, 0.28));
    scene.add(new THREE.HemisphereLight(0x8fa3c8, 0x22252c, 0.75));
    const fill = new THREE.PointLight(0xffe9d0, 6, 14, 2); fill.position.set(0.5, 2.6, 2.6); scene.add(fill);
    // portrait sees the front of the room the desktop lens never does: light it
    { const front = new THREE.PointLight(0xdfe7f5, 12, 16, 2); front.position.set(0, 3.2, 7.5); scene.add(front); }

    /* ---------------- the walk: stations, camera path, room state ---------------- */
    const CAM = [
      { p: [1.0, 1.7, 2.9], t: [-0.5, 1.35, -2.6], fov: 50 },       // 00 lobby
      { p: [-0.3, 1.95, -1.55], t: [-2.6, 1.9, -4.95], fov: 44 },    // 01 board on the right
      { p: [-2.6, 1.55, -1.3], t: [-7.4, 1.2, -4.6], fov: 52 },      // 02 racks on the right
      { p: [0.5, 1.35, -0.5], t: [3.0, 1.05, -3.7], fov: 48 },       // 03 desk on the right
      { p: [0.85, 1.34, -2.15], t: [1.35, 1.2, -3.65], fov: 42 },    // 04 centre monitor on the right
      { p: [-1.6, 1.7, 0.8], t: [3.6, 2.0, -4.98], fov: 52 },       // 05 window
      { p: [2.6, 2.3, -0.4], t: [6.9, 2.55, -1.2], fov: 46 },       // 06 neon
    ];
    const CAM_M = [
      { p: [0.2, 1.75, 11.4], t: [-0.1, 1.3, -3.2], fov: 72 },     // 00 lobby: the whole room
      { p: [-1.05, 1.25, -0.5], t: [-1.05, 2.35, -4.95], fov: 62 },  // 01 board in the top half
      { p: [-5.0, 1.4, 0.2], t: [-5.0, 1.95, -4.5], fov: 62 },       // 02 racks
      { p: [2.6, 1.35, -0.2], t: [2.6, 1.6, -3.7], fov: 60 },        // 03 desk
      { p: [2.6, 0.98, -1.7], t: [2.6, 1.8, -3.65], fov: 52 },       // 04 centre monitor
      { p: [3.4, 1.6, 1.0], t: [3.5, 2.45, -4.98], fov: 64 },        // 05 window
      { p: [3.6, 2.0, -1.2], t: [6.9, 2.85, -1.2], fov: 58 },        // 06 neon
    ];
    const curveP = new THREE.CatmullRomCurve3(CAM.map((c) => V3(c.p[0], c.p[1], c.p[2])), false, "catmullrom", 0.4);
    const curvePM = new THREE.CatmullRomCurve3(CAM_M.map((c) => V3(c.p[0], c.p[1], c.p[2])), false, "catmullrom", 0.4);
    const curveTM = new THREE.CatmullRomCurve3(CAM_M.map((c) => V3(c.t[0], c.t[1], c.t[2])), false, "catmullrom", 0.4);
    const _pm = new THREE.Vector3(), _tm = new THREE.Vector3();
    const curveT = new THREE.CatmullRomCurve3(CAM.map((c) => V3(c.t[0], c.t[1], c.t[2])), false, "catmullrom", 0.4);
    const STATE = [
      { board: 0.35, racks: 0.15, lamp: 1, dim: 0, neon: 1, chip: 1, panels: 1 },
      { board: 1.0, racks: 0.15, lamp: 0.6, dim: 0, neon: 1, chip: 0.6, panels: 0.8 },
      { board: 0.3, racks: 1.0, lamp: 0.5, dim: 0, neon: 1, chip: 0.5, panels: 0.7 },
      { board: 0.3, racks: 0.4, lamp: 1.2, dim: 0, neon: 1, chip: 0.5, panels: 0.7 },
      { board: 0.3, racks: 0.3, lamp: 1.4, dim: 0, neon: 1, chip: 0.4, panels: 0.6 },
      { board: 0.2, racks: 0.25, lamp: 0.5, dim: 0.35, neon: 1, chip: 0.4, panels: 0.35 },
      { board: 0.3, racks: 0.3, lamp: 0.8, dim: 0, neon: 1.6, chip: 0.6, panels: 1.3 },
    ];
    type SKey = keyof (typeof STATE)[number];
    const sections = STATIONS.map((id) => document.getElementById(id));
    let anchors: number[] = [];
    const maxScroll = () => Math.max(1, document.documentElement.scrollHeight - innerHeight);
    const measure = () => {
      const max = maxScroll();
      anchors = sections.map((el, i) => { if (i === 0 || !el) return 0; if (i === sections.length - 1) return max; const r = el.getBoundingClientRect(); return clamp(r.top + window.scrollY + r.height * 0.5 - innerHeight * 0.5, 0, max); });
      for (let i = 1; i < anchors.length; i++) anchors[i] = Math.max(anchors[i], anchors[i - 1] + 1);
    };
    const progressAt = (y: number) => { y = clamp(y, 0, maxScroll()); if (y <= anchors[0]) return 0; for (let i = 0; i < anchors.length - 1; i++) if (y <= anchors[i + 1]) return i + clamp((y - anchors[i]) / Math.max(1, anchors[i + 1] - anchors[i]), 0, 1); return anchors.length - 1; };
    measure();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(() => measure()) : null; ro?.observe(document.body);
    const RIG = { exact: 0, smooth: 0, station: -1 };
    const emit = (op: string, sub: string, rate: number, tps: number) => window.dispatchEvent(new CustomEvent("vj:op", { detail: { op, sub, rate, tps } }));
    const OPS: [string, string, number, number][] = [["INIT", "booting inference core", 0.6, 120], ["PLAN", "reading the board", 0.8, 240], ["BOOT", "racks online · 5 nodes", 1.4, 900], ["FORWARD PASS", "ingest → train → orchestrate → ship", 1.6, 1480], ["EVALUATE", "groundedness · hallucination", 1.0, 640], ["ROUTE", "dispatching to 93 repos", 1.3, 1050], ["DEPLOY", "shipping to production", 0.8, 300]];
    let shadowDirty = 2;

    /* ---------------- lobby modes (station 0 only) ---------------- */
    const state = { mode: "home" as Mode, mon: 0, transT: 1, camFrom: new THREE.Vector3(), lookFrom: new THREE.Vector3(), lookCur: V3(-0.5, 1.35, -2.6), hover: null as Mode | null, pickMon: 0 };
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    const aspectFix = () => clamp((1.2 - camera.aspect) / 0.6, 0, 1);
    const modeTargets = (): [THREE.Vector3, THREE.Vector3] | null => {
      if (state.mode === "desk") { const m = monitors[state.mon]; return [m.pos.clone().addScaledVector(m.dir, 0.95).add(V3(0, 0.05, 0)), m.pos.clone()]; }
      if (state.mode === "chip") return [V3(PED.x + 0.5, 1.55, PED.z + 1.25), V3(PED.x, 1.25, PED.z)];
      if (state.mode === "rack") return [V3(-3.6, 1.5, -1.4), V3(-4.9, 1.15, -4.4)];
      if (state.mode === "board") return [V3(-1.05, 2.0, -1.9), V3(-1.05, 2.0, -4.95)];
      return null;
    };
    const HINTS: Record<Mode, string> = {
      home: coarse ? "Tap the monitors · the chip · the racks · the whiteboard" : "Click a monitor to browse projects · the chip to run inference · the racks · the board",
      desk: coarse ? "Swipe to change screen · drag to look · tap empty space to leave" : "← → browse the screens · click another monitor · ESC leave", chip: coarse ? "Tap the chip again to run a batch · drag to look · tap empty space to leave" : "Click the chip again to run a batch · ESC leave", rack: coarse ? "Inference cluster online · drag to look · tap empty space to leave" : "Inference cluster online · ESC leave", board: coarse ? "The pipeline, as drawn · drag to look · tap empty space to leave" : "The pipeline, as drawn · ESC leave",
    };
    const showMon = (i: number) => {
      state.mon = (i + monitors.length) % monitors.length; const p = PROJECTS[state.mon];
      if (capEl) { capEl.querySelector(".idx")!.textContent = `${String(state.mon + 1).padStart(2, "0")} / ${String(monitors.length).padStart(2, "0")} · ${p.kind}`; capEl.querySelector(".ttl")!.textContent = p.title; capEl.querySelector(".desc")!.textContent = p.desc; capEl.hidden = false; }
      state.camFrom.copy(camera.position); state.lookFrom.copy(state.lookCur); state.transT = 0;
    };
    const setMode = (m: Mode, arg?: number) => {
      shadowDirty = 2;
      if (m === "desk" && arg !== undefined && state.mode === "desk") { showMon(arg); return; }
      if (m === state.mode) return;
      state.camFrom.copy(camera.position); state.lookFrom.copy(state.lookCur); state.transT = 0; state.mode = m;
      if (hintEl) { hintEl.textContent = HINTS[m]; hintEl.classList.toggle("show", RIG.station <= 0); }
      if (backEl) backEl.hidden = m === "home";
      document.body.classList.toggle("vj-focus", m !== "home");
      document.documentElement.style.overflow = m === "home" || coarse ? "" : "hidden";
      canvas.style.touchAction = m === "home" ? "pan-y" : "none"; // in a mode a finger drag looks around instead of scrolling
      if (m !== "home") window.scrollTo(0, 0);
      canvas.style.cursor = m === "home" ? "" : "default";
      if (m === "desk") showMon(arg === undefined ? state.mon : arg); else if (capEl) capEl.hidden = true;
      if (m === "rack") emit("INFERENCE", "cluster · 5 nodes · batch 32", 1.8, 1620);
      else if (m === "chip") emit("FORWARD PASS", "propagating 32 layers", 1.6, 1480);
      else if (m === "board") emit("PLAN", "ingest → train → orchestrate → ship", 0.8, 240);
      else if (m === "desk") emit("ROUTE", "dispatching to project screens", 1.2, 900);
      else emit("INIT", "booting inference core", 0.6, 120);
    };
    const setStation = (i: number) => {
      if (i === RIG.station) return;
      RIG.station = i;
      sections.forEach((el, k) => { el?.classList.toggle("is-live", k === i); el?.classList.toggle("is-past", k < i); });
      document.body.classList.toggle("vj-walk", i > 0);
      document.body.dataset.station = String(i);
      window.dispatchEvent(new CustomEvent("vj:station", { detail: { index: i } }));
      const o = OPS[i]; if (o) emit(o[0], o[1], o[2], o[3]);
      shadowDirty = 2;
      if (i > 0 && state.mode !== "home") setMode("home");
      if (hintEl) hintEl.classList.toggle("show", i <= 0 && state.mode === "home");
    };
    const ray = new THREE.Raycaster(); const ndc = new THREE.Vector2();
    const pick = (e: PointerEvent): Mode | null => {
      const r = canvas.getBoundingClientRect(); ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
      ray.setFromCamera(ndc, camera);
      const mi = ray.intersectObjects(deskHit, false); if (mi.length) { state.pickMon = mi[0].object.userData.mon; return "desk"; }
      if (ray.intersectObjects(chipHit, false).length) return "chip";
      if (ray.intersectObjects(rackHit, false).length) return "rack";
      if (ray.intersectObjects(boardHit, false).length) return "board";
      return null;
    };
    const runBatch = () => { burst = 1; spin += Math.PI * 2; bitClouds.forEach((B) => { for (let i = 0; i < B.n; i++) B.seed(i, true); B.geo.attributes.position.needsUpdate = true; }); emit("INFERENCE", "manual trigger → running batch", 2.2, 2100); };
    const atLobby = () => RIG.station <= 0 && (window.scrollY || 0) < 40;
    const drag = { on: false, x0: 0, y0: 0, lx: 0, ly: 0, t0: 0, mx0: 0, my0: 0, moved: 0 };
    const onMove = (e: PointerEvent) => {
      if (coarse) {
        if (!drag.on) return; drag.lx = e.clientX; drag.ly = e.clientY;
        // finger drag = look around the subject (touch has no hover parallax otherwise)
        const dx = e.clientX - drag.x0, dy = e.clientY - drag.y0; drag.moved = Math.max(drag.moved, Math.hypot(dx, dy));
        if (state.mode !== "home") { mouse.tx = clamp(drag.mx0 + dx / innerWidth * 2.4, -1, 1); mouse.ty = clamp(drag.my0 + dy / innerHeight * 2.4, -1, 1); }
        return;
      }
      mouse.tx = (e.clientX / innerWidth) * 2 - 1; mouse.ty = (e.clientY / innerHeight) * 2 - 1;
      if ((state.mode === "home" || state.mode === "desk") && atLobby() && e.target === canvas) { state.hover = pick(e); canvas.style.cursor = state.hover ? "pointer" : ""; } else if (state.mode === "home") canvas.style.cursor = "";
    };
    const act = (e: PointerEvent) => {
      if (state.mode === "home") { if (!atLobby()) return; const h = pick(e); if (h) setMode(h, h === "desk" ? state.pickMon : undefined); return; }
      const h = pick(e);
      if (state.mode === "desk") { if (h === "desk") { showMon(state.pickMon); return; } }
      if (state.mode === "chip" && h === "chip") { runBatch(); return; }
      if (h && h !== state.mode) { setMode(h, h === "desk" ? state.pickMon : undefined); return; } // hop straight to another target
      if (!h && coarse) setMode("home"); // tap on nothing = step back
    };
    const onDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      if (coarse) { drag.on = true; drag.x0 = drag.lx = e.clientX; drag.y0 = drag.ly = e.clientY; drag.t0 = performance.now(); drag.mx0 = mouse.tx; drag.my0 = mouse.ty; drag.moved = 0; return; }
      act(e);
    };
    const onUp = (e: PointerEvent) => {
      if (!coarse || !drag.on) return; drag.on = false;
      const dx = drag.lx - drag.x0, dt = performance.now() - drag.t0;
      if (state.mode === "desk" && Math.abs(dx) > 70 && dt < 600) { showMon(state.mon + (dx < 0 ? 1 : -1)); return; } // swipe between screens
      if (drag.moved < 12) act(e); // a tap (pick uses e.clientX/Y, which equal the start on a tap)
    };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape" && state.mode !== "home") { setMode("home"); return; } if (state.mode === "desk") { if (e.key === "ArrowRight" || e.key === "ArrowDown") { e.preventDefault(); showMon(state.mon + 1); } if (e.key === "ArrowLeft" || e.key === "ArrowUp") { e.preventDefault(); showMon(state.mon - 1); } } if (state.mode === "chip" && (e.key === " " || e.key === "Enter")) { e.preventDefault(); runBatch(); } };
    const onBack = () => setMode("home");
    const onScroll = () => { if (state.mode !== "home" && window.scrollY > 40) setMode("home"); };
    window.addEventListener("pointermove", onMove, { passive: true }); canvas.addEventListener("pointerdown", onDown); canvas.addEventListener("pointerup", onUp); canvas.addEventListener("pointercancel", onUp); window.addEventListener("keydown", onKey); window.addEventListener("scroll", onScroll, { passive: true }); backEl?.addEventListener("click", onBack);
    document.body.classList.add("vj-lab");
    if (hintEl) { hintEl.textContent = HINTS.home; setTimeout(() => { if (atLobby()) hintEl.classList.add("show"); }, 2600); }
    const rackHover = [0, 0, 0, 0, 0];
    const onRackHover = ((e: CustomEvent) => { const i = e.detail as number; for (let k = 0; k < 5; k++) rackHover[k] = 0; if (i >= 0) { rackHover[Math.min(4, i * 2)] = 1; rackHover[Math.min(4, i * 2 + 1)] = 1; } }) as EventListener;
    window.addEventListener("vj:rack", onRackHover);

    /* ---------------- monitor screens ---------------- */
    const stepNames = ["ingest", "train", "orchestrate", "ship"];
    const drawMon = (m: Mon, t: number, stationScreen: string, local: number) => {
      const g = m.ctx, w = 640, h = 400;
      let screen = m.screen;
      if (stationScreen === "pipeline") screen = m.i === 1 ? "pipeline" : m.i === 0 ? "chemrag" : "eval";
      if (stationScreen === "health") screen = m.i === 1 ? "health" : m.i === 0 ? "chemrag" : "eval";
      g.fillStyle = "#0b1020"; g.fillRect(0, 0, w, h);
      g.font = '500 13px "Geist Mono", monospace'; g.textBaseline = "top"; g.textAlign = "left";
      const head = (s: string) => { g.fillStyle = "#60a5fa"; g.fillText(s, 20, 16); g.fillStyle = "#3b4761"; g.fillText(new Date().toISOString().slice(11, 19), w - 96, 16); g.fillStyle = "#1d4ed8"; g.fillRect(20, 40, w - 40, 1); };
      if (screen === "router") {
        head("autosteer · router"); const N = 12, cx = 320, cy = 220;
        for (let k = 0; k < N; k++) { const a = k / N * 6.283 + t * 0.15, x = cx + Math.cos(a) * 130, y = cy + Math.sin(a) * 100; g.strokeStyle = `rgba(96,165,250,${(0.15 + 0.35 * (0.5 + 0.5 * Math.sin(t * 2 + k))).toFixed(2)})`; g.lineWidth = 1.5; g.beginPath(); g.moveTo(cx, cy); g.lineTo(x, y); g.stroke(); g.fillStyle = "#93c5fd"; g.beginPath(); g.arc(x, y, 6, 0, 6.283); g.fill(); }
        g.fillStyle = "#1d4ed8"; g.beginPath(); g.arc(cx, cy, 14, 0, 6.283); g.fill(); g.fillStyle = "#e5edff"; g.fillText("42 agents · routing " + ((t * 7) | 0) % 42, 20, 360);
      } else if (screen === "chemrag") {
        head("chemrag · compliance"); const lines = ["> query: SDS section 8 exposure limits", "  retrieving 12 chunks (hybrid)", "  rerank ▸ top-4 grounded", "  judge: faithful 0.97 · cite ✓", "> drafting compliance note…", "  guardrail: no unsupported claims"]; const vis = Math.min(lines.length, 1 + ((t * 0.9) % lines.length));
        for (let k = 0; k < vis; k++) { g.fillStyle = k % 2 ? "#9fb3d8" : "#e5edff"; g.font = '400 14px "Geist Mono", monospace'; g.fillText(lines[k], 24, 70 + k * 28); }
        g.fillStyle = "#60a5fa"; if (Math.sin(t * 6) > 0) g.fillRect(32, 70 + vis * 28, 8, 14);
      } else if (screen === "eval" || screen === "health") {
        head(screen === "health" ? "public-health-assistant · eval run" : "evals · harness");
        const labels = screen === "health" ? ["groundedness", "faithfulness", "referral recall", "injection block", "latency p95"] : ["groundedness", "faithfulness", "recall@5", "zero-fail", "latency"];
        const vals = screen === "health" ? [0.94, 0.97, 0.99, 0.98, 0.62] : [0.94, 0.97, 0.88, 0.96, 0.7];
        labels.forEach((l, k) => { const v = vals[k] * (0.97 + 0.03 * Math.sin(t * 1.3 + k)); g.fillStyle = "#9fb3d8"; g.font = '400 12px "Geist Mono", monospace'; g.fillText(l, 24, 66 + k * 44); g.fillStyle = "#16213a"; g.fillRect(150, 62 + k * 44, 440, 18); g.fillStyle = k === 4 ? "#e2452b" : "#3b82f6"; g.fillRect(150, 62 + k * 44, 440 * v, 18); g.fillStyle = "#e5edff"; g.fillText((v * 100).toFixed(1) + "%", 556, 66 + k * 44); });
        g.fillStyle = "#60a5fa"; g.fillText(screen === "health" ? "regression gate: PASS · clinician-referral armed" : "regression gate: PASS · 4,000,000 rows", 24, 300);
        for (let x = 0; x < 590; x += 6) { const y = 350 + Math.sin(x * 0.05 + t * 2) * 12 + Math.sin(x * 0.11 - t) * 6; g.fillStyle = "#3b82f6"; g.fillRect(24 + x, y, 3, 3); }
      } else if (screen === "pipeline") {
        const step = clamp(Math.floor(local * 4), 0, 3); head("pipeline · " + stepNames[step]);
        g.font = '500 15px "Geist Mono", monospace';
        stepNames.forEach((s, k) => { g.fillStyle = k === step ? "#e5edff" : k < step ? "#3b82f6" : "#3b4761"; g.fillText((k < step ? "✓ " : k === step ? "▸ " : "  ") + String(k + 1).padStart(2, "0") + " " + s, 24, 66 + k * 30); });
        const logs = [["$ ingest --ocr --ground db,csv", "parsed 8,000,000 judgments", "grounding: 100% rows resolved"], ["$ train --lora r=16 --zero 3", "loss 0.41 → 0.18 · 3 epochs", "eval bleu +9.2"], ["$ route --agents 42 --tools mcp", "p95 1.2s · fallbacks 0.3%", "tool errors: 0"], ["$ gate --golden 4M --redteam", "zero-fail 96.0% · PASS", "deploy → aws · green"]][step];
        logs.forEach((l, k) => { g.fillStyle = k === 0 ? "#93c5fd" : "#9fb3d8"; g.font = '400 14px "Geist Mono", monospace'; g.fillText(l, 24, 210 + k * 26); });
        const pw = 590 * ((local * 4) % 1); g.fillStyle = "#16213a"; g.fillRect(24, 330, 590, 8); g.fillStyle = "#3b82f6"; g.fillRect(24, 330, pw, 8);
        if (step === 1) for (let x = 0; x < 590; x += 4) { const y = 380 - 40 * Math.exp(-x / 250) + Math.sin(x * 0.2) * 3; g.fillStyle = "#3b82f6"; g.fillRect(24 + x, y, 2, 2); }
      }
      g.fillStyle = "rgba(255,255,255,0.03)"; for (let y = 0; y < h; y += 4) g.fillRect(0, y, w, 1);
    };

    /* ---------------- sizing / loop ---------------- */
    let lastW = 0, lastH = 0, lastDPR = 0;
    const resize = () => {
      const w = innerWidth, h = innerHeight; if (w === lastW && h === lastH && DPR === lastDPR) return; lastW = w; lastH = h; lastDPR = DPR;
      renderer.setPixelRatio(DPR); renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
      const rw = Math.max(2, Math.floor(w * DPR)), rh = Math.max(2, Math.floor(h * DPR)); rt.setSize(rw, rh); rtB.setSize(rw >> 2, rh >> 2); rtB2.setSize(rw >> 2, rh >> 2); postMat.uniforms.uRes.value.set(rw, rh); measure();
    };
    window.addEventListener("resize", resize);
    const ease = (x: number) => x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
    const t0 = performance.now(); let frame = 0, lastNow = t0, slowFrames = 0, raf = 0, alive = true, lastY = -1;
    const _p = new THREE.Vector3(), _t = new THREE.Vector3(), _d = new THREE.Vector3();
    let intro = 0;
    state.camFrom.set(1.0, 1.9, 5.5); state.lookFrom.set(-0.5, 1.35, -2.6); state.transT = 0;
    const ledColor = new THREE.Color();
    const render = (now: number) => {
      resize();
      const t = (now - t0) / 1000, dt = Math.min(0.05, (now - lastNow) / 1000); lastNow = now;
      mouse.x += (mouse.tx - mouse.x) * 0.06; mouse.y += (mouse.ty - mouse.y) * 0.06;
      intro = damp(intro, 1, 1.2, dt);
      const y = window.scrollY || 0; if (y !== lastY) { RIG.exact = progressAt(y); lastY = y; }
      RIG.smooth = reduced ? RIG.exact : damp(RIG.smooth, RIG.exact, 3.6, dt);
      setStation(clamp(Math.round(RIG.exact), 0, STATIONS.length - 1));

      /* camera: lobby modes at station 0, the walk everywhere else */
      const nf = aspectFix();
      const mt = modeTargets();
      let fov: number;
      if (mt && RIG.smooth < 0.02) {
        state.transT = Math.min(1, state.transT + dt / 1.15); const e = reduced ? 1 : ease(state.transT);
        _p.lerpVectors(state.camFrom, mt[0], e); _t.lerpVectors(state.lookFrom, mt[1], e); fov = 44;
        _p.x += mouse.x * 0.22; _p.y += -mouse.y * 0.12; _t.x += mouse.x * 0.08; _t.y += -mouse.y * 0.05;
      } else {
        const N = CAM.length - 1, u = clamp(RIG.smooth / N, 0, 1);
        curveP.getPoint(u, _p); curveT.getPoint(u, _t);
        const i = clamp(Math.floor(RIG.smooth), 0, N - 1), f = clamp(RIG.smooth - i, 0, 1); fov = lerp(CAM[i].fov, CAM[i + 1].fov, f);
        if (nf > 0) { curvePM.getPoint(u, _pm); curveTM.getPoint(u, _tm); _p.lerp(_pm, nf); _t.lerp(_tm, nf); fov = lerp(fov, lerp(CAM_M[i].fov, CAM_M[i + 1].fov, f), nf); }
        const par = 1 - sm(0, 1, RIG.smooth) * 0.6;
        _p.x += mouse.x * 0.35 * par; _p.y += -mouse.y * 0.12 * par; _t.x += mouse.x * 0.12 * par;
        const io = (1 - intro) * (1 - sm(0, 0.5, RIG.smooth)); _p.z += io * 2.6; _p.y += io * 0.2; fov += io * 6;
        if (state.mode !== "home") setMode("home");
        state.transT = 1; state.camFrom.copy(_p); state.lookFrom.copy(_t);
      }
      if (nf > 0 && mt && RIG.smooth < 0.02) { _d.subVectors(_p, _t).normalize(); _p.addScaledVector(_d, nf * 1.2); fov *= 1 + nf * 0.18; }
      state.lookCur.copy(_t); camera.position.copy(_p); camera.lookAt(_t); camera.fov = fov; camera.updateProjectionMatrix();

      /* room state crossfade between stations */
      const si = clamp(Math.floor(RIG.smooth), 0, STATE.length - 2), sf = clamp(RIG.smooth - si, 0, 1);
      const A = STATE[si], B = STATE[si + 1];
      const mix = (k: SKey) => lerp(A[k], B[k], sf);
      boardSpot.intensity = 55 * mix("board");
      const rackAmt = mix("racks"); const bootWave = clamp((RIG.smooth - 1.35) * 2.2, 0, 1);
      for (let r = 0; r < 5; r++) rackBoot[r] = damp(rackBoot[r], Math.max(clamp(bootWave * 6 - r, 0, 1) * rackAmt, rackHover[r]), 4, dt);
      lampL.intensity = 22 * mix("lamp");
      chipSpot.intensity = 90 * mix("chip");
      const panels = mix("panels"); panelLights.forEach((l, i) => { l.intensity = 16 * panels + Math.sin(t * 40 + i) * 0.2; });
      const wantDim = mix("dim"); postMat.uniforms.uDim.value = wantDim; cityMat.color.setScalar(1 + wantDim * 0.8); moon.intensity = 1.7 + wantDim * 1.3;
      const neonAmt = mix("neon"); const strike = RIG.smooth > 5.5 ? 0.6 + 0.4 * sm(5.5, 6, RIG.smooth) : 1;
      const stationScreen = RIG.station === 3 ? "pipeline" : RIG.station === 4 ? "health" : "router";
      const local = clamp(RIG.exact - 2.5, 0, 1);

      /* chip idle + burst */
      burst *= 0.94;
      chipGroup.rotation.y += ((0.4 + Math.sin(t * 0.28) * 0.3 + spin) - chipGroup.rotation.y) * 0.05;
      chipGroup.position.y = 1.3 + Math.sin(t * 0.9) * 0.03;
      if (dieMat) { dieMat.emissiveIntensity = 2.2 + 0.7 * (0.5 + 0.5 * Math.sin(t * 1.6)) + burst * 2.4 + (state.mode === "chip" ? 0.5 : 0); if (dieMat.map) { dieMat.map.offset.y = (t * 0.05) % 1; dieMat.emissiveMap!.offset.y = dieMat.map.offset.y; } }
      if (die) die.position.y += (((state.mode === "chip" || burst > 0.2) ? 1.5 : 0.5) - die.position.y) * 0.06;
      const sp = 0.012 * (1 + burst * 3);
      bitClouds.forEach((B) => { const a = B.geo.attributes.position.array as Float32Array; for (let i = 0; i < B.n; i++) { a[i * 3 + 1] += B.vel[i] * sp; if (a[i * 3 + 1] > 7) { B.seed(i, true); a[i * 3] = B.pos[i * 3]; a[i * 3 + 1] = B.pos[i * 3 + 1]; a[i * 3 + 2] = B.pos[i * 3 + 2]; } } B.geo.attributes.position.needsUpdate = true; });
      if (dustRef && frame % 3 === 0) { const a = dustRef.geometry.attributes.position.array as Float32Array; for (let i = 1; i < a.length; i += 3) { a[i] += 0.0012 + Math.sin(t + i) * 0.0006; if (a[i] > 3.4) a[i] = 0.9; } dustRef.geometry.attributes.position.needsUpdate = true; }
      /* racks */
      const surge = state.mode === "rack" ? 1 : 0;
      if (frame % 2 === 0) leds.forEach((L, li) => { const boot = Math.max(rackBoot[li], surge); for (let i = 0; i < L.n; i++) { const on = Math.sin(t * (2 + boot * 6) + L.ph[i] * 3) > (0.72 - boot * 0.7); ledColor.setHex(on ? (i % 7 === 0 ? 0x38bdf8 : 0x1d4ed8) : 0x0a1020); L.mesh.setColorAt(i, ledColor); } L.mesh.instanceColor!.needsUpdate = true; });
      rackLights.forEach((l, k) => { const boot = Math.max(rackBoot[k * 2], rackBoot[Math.min(4, k * 2 + 1)], surge); l.intensity = 2.5 + boot * 8 + Math.sin(t * 5 + k) * 0.5; });
      /* monitors */
      monitors.forEach((m, i) => { const focused = (state.mode === "desk" && state.mon === i) || ((RIG.station === 3 || RIG.station === 4) && i === 1); if (focused || (frame + i) % 5 === 0) { drawMon(m, t, stationScreen, local); m.tex.needsUpdate = true; } });
      monLight.intensity = (state.mode === "desk" || RIG.station === 3 || RIG.station === 4) ? 11 : 7;
      /* neon buzz + dropout; strikes at the last station */
      if (neon.plane) { if (neon.off > 0) neon.off--; else if (Math.random() < 0.005) neon.off = 2 + ((Math.random() * 6) | 0); const buzz = 0.93 + 0.07 * Math.sin(t * 60) * Math.sin(t * 7.3); const lvl = (neon.off ? 0.3 : buzz) * strike; (neon.plane.material as THREE.MeshBasicMaterial).opacity = lvl; neon.light!.intensity = 16 * lvl * neonAmt; (neon.glow!.material as THREE.SpriteMaterial).opacity = 0.14 * lvl * neonAmt; }
      postMat.uniforms.uFade.value = Math.min(1, Math.max(0, (t - 0.2) / 1.3)); postMat.uniforms.uTime.value = t;
      if (shadowDirty > 0) { renderer.shadowMap.needsUpdate = true; shadowDirty--; }
      renderer.setRenderTarget(rt); renderer.render(scene, camera);
      bMesh.material = brightMat; renderer.setRenderTarget(rtB); renderer.render(bScene, postCam);
      bMesh.material = blurMat; blurMat.uniforms.tS.value = rtB.texture; blurMat.uniforms.uDir.value.set(1 / rtB.width, 0); renderer.setRenderTarget(rtB2); renderer.render(bScene, postCam);
      blurMat.uniforms.tS.value = rtB2.texture; blurMat.uniforms.uDir.value.set(0, 1 / rtB.height); renderer.setRenderTarget(rtB); renderer.render(bScene, postCam);
      renderer.setRenderTarget(null); renderer.render(postScene, postCam);
      frame++;
    };
    // dev-only fps log: one sample per second, only while the tab is visible
    const fpsLog: number[] = []; let fpsN = 0, fpsT = performance.now();
    const loop = (now: number) => {
      if (!alive) return;
      if (!document.hidden) { fpsN++; if (now - fpsT >= 1000) { fpsLog.push(Math.round(fpsN * 1000 / (now - fpsT))); if (fpsLog.length > 60) fpsLog.shift(); fpsN = 0; fpsT = now; } } else { fpsN = 0; fpsT = now; }
      const a = performance.now(); render(now); const cost = performance.now() - a;
      if (cost > 22) { if (++slowFrames > 60 && DPR > 1) { DPR = Math.max(1, DPR - 0.3); slowFrames = 0; } } else slowFrames = Math.max(0, slowFrames - 1);
      raf = requestAnimationFrame(loop);
    };
    resize(); renderer.compile(scene, camera); render(t0);
    window.dispatchEvent(new CustomEvent("vj:ready"));
    if (process.env.NODE_ENV !== "production") (window as unknown as { __lab: unknown }).__lab = { renderer, scene, camera, RIG, state, pick, setMode, get frame() { return frame; }, get anchors() { return anchors; }, get fps() { return fpsLog.slice(); } };
    raf = requestAnimationFrame(loop);

    return () => {
      alive = false; cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove); canvas.removeEventListener("pointerdown", onDown); canvas.removeEventListener("pointerup", onUp); canvas.removeEventListener("pointercancel", onUp); window.removeEventListener("keydown", onKey); window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", resize); window.removeEventListener("vj:rack", onRackHover);
      backEl?.removeEventListener("click", onBack); ro?.disconnect();
      document.body.classList.remove("vj-lab", "vj-focus", "vj-walk"); delete document.body.dataset.station; document.documentElement.style.overflow = "";
      disposables.forEach((d) => d.dispose()); rt.dispose(); rtB.dispose(); rtB2.dispose(); brightMat.dispose(); blurMat.dispose(); fsQuad.dispose(); postMat.dispose(); renderer.dispose();
    };
  }, []);

  return (
    <>
      <div id="vj-lab" style={{ position: "fixed", inset: 0, height: "100vh", zIndex: 0, background: "#07080c", overflow: "hidden" }}>
        <canvas id="vj-gl" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", display: "block", touchAction: "pan-y" }} />
      </div>
      {/* the lab's own UI sits above the page scrim; only the button takes pointer events */}
      <div id="vj-lab-ui" style={{ position: "fixed", inset: 0, zIndex: 60, pointerEvents: "none" }}>
        <div id="vj-lab-hint" className="vj-lab-hint" aria-live="polite" />
        <div id="vj-lab-cap" className="vj-lab-cap" hidden><span className="idx" /><span className="ttl" /><span className="desc" /></div>
        <button id="vj-lab-back" className="vj-lab-back" type="button" hidden style={{ pointerEvents: "auto" }}>← BACK TO THE LAB</button>
      </div>
    </>
  );
}
