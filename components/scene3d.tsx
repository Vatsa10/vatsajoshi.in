"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * THE INSTRUMENT — Orchestrator Teardown.
 * One machined, faceted orbital core (~1280 instanced shards, GLSL-driven):
 *   hero      — sealed shell, fresnel rim, dents itself around VATSA JOSHI
 *   intro     — first cut: shell splits into 4 latitudinal bands, motes leak out
 *   focus     — exploded diagram; hovering a focus row brightens its band
 *   pipeline  — full teardown: shards fly to 4 bench clusters under the DOM
 *               pipeline columns, swept stage-by-stage by the pinned scrub
 *   featured  — recedes small + dim to the corner behind the content panels
 *   CTA       — reseals dead-center behind "Get in touch", rim flash, spin-up on hover
 * 3 draw calls (shards / motes / gimbal). All animation lives in uniforms.
 */

const NOISE = /* glsl */ `
vec3 mod289(vec3 x){return x - floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x - floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159 - 0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C = vec2(1.0/6.0, 1.0/3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
  vec3 i = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);
  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;
  i = mod289(i);
  vec4 p = permute(permute(permute(i.z + vec4(0.0, i1.z, i2.z, 1.0)) + i.y + vec4(0.0, i1.y, i2.y, 1.0)) + i.x + vec4(0.0, i1.x, i2.x, 1.0));
  float n_ = 0.142857142857;
  vec3 ns = n_ * D.wyz - D.xzx;
  vec4 j = p - 49.0*floor(p*ns.z*ns.z);
  vec4 x_ = floor(j*ns.z);
  vec4 y_ = floor(j - 7.0*x_);
  vec4 x = x_*ns.x + ns.yyyy;
  vec4 y = y_*ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);
  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);
  vec4 s0 = floor(b0)*2.0 + 1.0;
  vec4 s1 = floor(b1)*2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));
  vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww;
  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);
  vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3)));
  p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
  vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
  m = m*m;
  return 42.0*dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
}
`;

const SHARD_VERT = /* glsl */ `
attribute vec3 aCenter;
attribute vec3 aTangent;
attribute vec3 aBitangent;
attribute float aBand;
attribute float aStage;
attribute float aRand;
uniform float uTime;
uniform float uAssembly;
uniform float uSplit;
uniform float uFlatten;
uniform float uStageSweep;
uniform float uNoiseAmp;
uniform vec4 uTypeRect;   // ndc minx,miny,maxx,maxy
uniform float uTypeOn;
uniform vec4 uStageX;     // bench cluster x (object space)
uniform float uBenchY;
varying float vBand;
varying float vStage;
varying float vFade;
varying vec3 vNormalV;
varying vec3 vViewV;
${NOISE}
void main(){
  vec3 axis = normalize(vec3(0.3, 1.0, 0.12));
  float breath = snoise(aCenter*2.1 + uTime*0.15) * 0.06 * uNoiseAmp;
  float gap = (aBand - 1.5) * 0.35 * uSplit;
  vec3 dir = normalize(aCenter);
  vec3 spherePos = dir * (2.4 + breath) + axis * gap + dir * (1.0 - uAssembly) * aRand * 1.6;

  // bench slot: cluster by pipeline stage, jittered strip
  float h2 = fract(aRand * 57.31);
  float h3 = fract(aRand * 91.7);
  float sx = aStage < 0.5 ? uStageX.x : (aStage < 1.5 ? uStageX.y : (aStage < 2.5 ? uStageX.z : uStageX.w));
  // stage sweep: active cluster rises + jitters, passed clusters settle
  float act = clamp(uStageSweep - aStage, 0.0, 2.0);
  float actv = smoothstep(0.0, 0.35, act) * (1.0 - smoothstep(1.0, 1.9, act));
  vec3 benchPos = vec3(
    sx + (aRand - 0.5) * 1.35,
    uBenchY + (h2 - 0.5) * 0.55 + actv * (0.5 + snoise(vec3(aRand*8.0, uTime*1.4, 0.0))*0.18),
    (h3 - 0.5) * 0.7
  );
  float fl = smoothstep(aRand * 0.3, 1.0, uFlatten);
  vec3 center = mix(spherePos, benchPos, fl);

  vec3 pos = center + aTangent * position.x + aBitangent * position.y;
  vec4 mv = modelViewMatrix * vec4(pos, 1.0);

  // type dent: shards behind the projected name/CTA rect recede + fade
  float fade = 1.0;
  if (uTypeOn > 0.5) {
    vec4 cClip = projectionMatrix * modelViewMatrix * vec4(center, 1.0);
    vec2 ndc = cClip.xy / cClip.w;
    vec2 feather = vec2(0.06);
    vec2 inMin = smoothstep(uTypeRect.xy - feather, uTypeRect.xy + feather, ndc);
    vec2 inMax = 1.0 - smoothstep(uTypeRect.zw - feather, uTypeRect.zw + feather, ndc);
    float inside = inMin.x * inMin.y * inMax.x * inMax.y;
    mv.z -= inside * 1.2;
    fade = mix(1.0, 0.15, inside);
  }
  vFade = fade;
  vBand = aBand;
  vStage = aStage;
  float pass = smoothstep(1.0, 1.9, clamp(uStageSweep - aStage, 0.0, 2.0));
  vStage = aStage + pass * 100.0 + actv * 1000.0; // encode state; decoded in frag
  vNormalV = normalize(normalMatrix * dir);
  vViewV = -mv.xyz;
  gl_Position = projectionMatrix * mv;
}
`;

const SHARD_FRAG = /* glsl */ `
precision highp float;
uniform float uGlobalOpacity;
uniform float uRimBoost;
uniform vec4 uBandGlow;
uniform float uFlatten;
uniform float uFocusOn;
varying float vBand;
varying float vStage;
varying float vFade;
varying vec3 vNormalV;
varying vec3 vViewV;
void main(){
  vec3 ink2 = vec3(0.125, 0.114, 0.082);      // #201d15
  vec3 cream = vec3(0.953, 0.941, 0.914);     // #F3F0E9
  vec3 taupe = vec3(0.639, 0.616, 0.557);     // #a39d8e
  vec3 ember = vec3(1.0, 0.353, 0.122);       // #FF5A1F
  vec3 n = normalize(vNormalV);
  vec3 v = normalize(vViewV);
  float fr = pow(1.0 - abs(dot(n, v)), 2.2) * (1.0 + uRimBoost * 2.0);
  // rim heats toward ember when boosted (CTA reseal flash + hover spin-up)
  vec3 rimCol = mix(cream, ember, clamp(uRimBoost, 0.0, 1.0) * 0.85);
  vec3 col = mix(ink2, rimCol, clamp(fr, 0.0, 1.0));
  // focus band glow (uBandGlow per band, 1 = lit, low = dimmed taupe)
  float bg = vBand < 0.5 ? uBandGlow.x : (vBand < 1.5 ? uBandGlow.y : (vBand < 2.5 ? uBandGlow.z : uBandGlow.w));
  col = mix(mix(taupe * 0.45, col, 0.35), col, bg);
  // while dissecting (focus hover), the lit band's edges heat up
  col = mix(col, ember, uFocusOn * step(0.9, bg) * clamp(fr, 0.0, 1.0) * 0.7);
  // pipeline state (encoded in vStage): passed -> settle taupe, active -> ember heat
  float actv = step(999.0, vStage);
  float passed = step(99.0, vStage - actv * 1000.0);
  col = mix(col, taupe * 0.55, passed * uFlatten * 0.8);
  col = mix(col, mix(cream, ember, 0.75), actv * uFlatten * 0.6);
  gl_FragColor = vec4(col, vFade * uGlobalOpacity);
}
`;

const MOTE_VERT = /* glsl */ `
attribute float aRand;
uniform float uTime;
uniform float uMoteReveal;
uniform float uFlatten;
varying float vA;
varying float vR;
${NOISE}
void main(){
  vec3 p = position;
  p += vec3(
    snoise(p*0.7 + uTime*0.08),
    snoise(p*0.7 + 31.4 + uTime*0.07),
    snoise(p*0.7 + 77.7 + uTime*0.09)
  ) * 0.35;
  float on = step(aRand, uMoteReveal) * (1.0 - uFlatten);
  vA = on;
  vR = aRand;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_PointSize = on * (90.0 / max(1.0, -mv.z)) * (0.4 + aRand*0.8);
  gl_Position = projectionMatrix * mv;
}
`;

const MOTE_FRAG = /* glsl */ `
precision highp float;
uniform float uGlobalOpacity;
varying float vA;
varying float vR;
void main(){
  float d = length(gl_PointCoord - 0.5);
  // ~1 in 5 motes are ember sparks, the rest cream signal dust
  vec3 col = mix(vec3(0.953, 0.941, 0.914), vec3(1.0, 0.353, 0.122), step(0.8, vR));
  float a = smoothstep(0.5, 0.1, d) * 0.28 * vA * uGlobalOpacity;
  gl_FragColor = vec4(col, a);
}
`;

type Key = {
  el: string;
  cam: [number, number, number];
  tgt: [number, number, number];
  fov: number;
  assembly: number;
  split: number;
  flatten: number;
  noiseAmp: number;
  mote: number;
  opacity: number;
  obj: [number, number];
  scale: number;
};

const KEYS: Key[] = [
  { el: "#hero",         cam: [2.6, 0.4, 7.5],  tgt: [2.2, 0.3, 0],  fov: 55, assembly: 1,    split: 0, flatten: 0, noiseAmp: 1,   mote: 0,    opacity: 1,    obj: [2.2, 0.3],  scale: 1 },
  { el: "#sec-intro",    cam: [4.2, 0.2, 8.2],  tgt: [3.4, 0, 0],    fov: 55, assembly: 1,    split: 1, flatten: 0, noiseAmp: 1,   mote: 0.4,  opacity: 1,    obj: [3.4, 0],    scale: 1 },
  { el: "#sec-focus",    cam: [3.6, 0.0, 5.8],  tgt: [2.8, 0, 0],    fov: 38, assembly: 0.55, split: 1, flatten: 0, noiseAmp: 0.6, mote: 0.3,  opacity: 1,    obj: [2.8, 0],    scale: 1 },
  { el: "#pipeWrap",     cam: [0, 2.6, 9.0],    tgt: [0, 0.6, 0],    fov: 50, assembly: 0.9,  split: 0, flatten: 1, noiseAmp: 0.4, mote: 0,    opacity: 1,    obj: [0, 0.8],    scale: 1 },
  { el: "#sec-featured", cam: [1.5, 0.5, 16],   tgt: [2.5, 1.5, 0],  fov: 55, assembly: 0.9,  split: 0, flatten: 0, noiseAmp: 0.5, mote: 0,    opacity: 0.25, obj: [3.5, 2],    scale: 0.45 },
  { el: "#sec-cta",      cam: [0, 0, 8.5],      tgt: [0, 0.2, 0],    fov: 55, assembly: 1,    split: 0, flatten: 0, noiseAmp: 1,   mote: 0.2,  opacity: 1,    obj: [0, 0.2],    scale: 1 },
];

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const easeIO = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

export default function Scene3D() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const isMobile = window.innerWidth < 768;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setClearColor(0x17150f, 1);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 100);
    camera.position.set(2.6, 0.4, 7.5);

    const group = new THREE.Group();
    scene.add(group);

    // ---- shard instances from icosahedron faces --------------------------
    const ico = new THREE.IcosahedronGeometry(2.4, isMobile ? 2 : 3);
    const posAttr = ico.getAttribute("position");
    const faceCount = posAttr.count / 3;
    const centers = new Float32Array(faceCount * 3);
    const tangents = new Float32Array(faceCount * 3);
    const bitangents = new Float32Array(faceCount * 3);
    const bands = new Float32Array(faceCount);
    const stages = new Float32Array(faceCount);
    const rands = new Float32Array(faceCount);
    const axis = new THREE.Vector3(0.3, 1, 0.12).normalize();
    const va = new THREE.Vector3(), vb = new THREE.Vector3(), vc = new THREE.Vector3();
    const ctr = new THREE.Vector3(), tan = new THREE.Vector3(), bit = new THREE.Vector3(), nrm = new THREE.Vector3();
    let edgeSum = 0;
    for (let f = 0; f < faceCount; f++) {
      va.fromBufferAttribute(posAttr, f * 3);
      vb.fromBufferAttribute(posAttr, f * 3 + 1);
      vc.fromBufferAttribute(posAttr, f * 3 + 2);
      ctr.copy(va).add(vb).add(vc).divideScalar(3);
      nrm.copy(ctr).normalize();
      tan.copy(vb).sub(va);
      edgeSum += tan.length();
      tan.addScaledVector(nrm, -tan.dot(nrm)).normalize();
      bit.crossVectors(nrm, tan);
      const dirN = ctr.clone().normalize();
      centers.set([dirN.x * 2.4, dirN.y * 2.4, dirN.z * 2.4], f * 3);
      tangents.set([tan.x, tan.y, tan.z], f * 3);
      bitangents.set([bit.x, bit.y, bit.z], f * 3);
      const lat = dirN.dot(axis); // -1..1
      bands[f] = Math.min(3, Math.floor(((lat + 1) / 2) * 4));
      const h = Math.abs(Math.sin(f * 12.9898) * 43758.5453) % 1;
      stages[f] = Math.floor(h * 4);
      rands[f] = (Math.abs(Math.sin(f * 78.233) * 12543.21) % 1);
    }
    ico.dispose();
    const shardW = (edgeSum / faceCount) * 0.42;

    const geo = new THREE.InstancedBufferGeometry();
    const quad = new Float32Array([0, -shardW, 0, shardW * 0.7, 0, 0, 0, shardW, 0, -shardW * 0.7, 0, 0]);
    geo.setAttribute("position", new THREE.BufferAttribute(quad, 3));
    geo.setIndex([0, 1, 2, 0, 2, 3]);
    geo.setAttribute("aCenter", new THREE.InstancedBufferAttribute(centers, 3));
    geo.setAttribute("aTangent", new THREE.InstancedBufferAttribute(tangents, 3));
    geo.setAttribute("aBitangent", new THREE.InstancedBufferAttribute(bitangents, 3));
    geo.setAttribute("aBand", new THREE.InstancedBufferAttribute(bands, 1));
    geo.setAttribute("aStage", new THREE.InstancedBufferAttribute(stages, 1));
    geo.setAttribute("aRand", new THREE.InstancedBufferAttribute(rands, 1));
    geo.instanceCount = faceCount;

    const U = {
      uTime: { value: 0 },
      uAssembly: { value: 1 },
      uSplit: { value: 0 },
      uFlatten: { value: 0 },
      uStageSweep: { value: -1 },
      uNoiseAmp: { value: 1 },
      uTypeRect: { value: new THREE.Vector4(2, 2, 3, 3) },
      uTypeOn: { value: isMobile ? 0 : 1 },
      uStageX: { value: new THREE.Vector4(-6, -2, 2, 6) },
      uBenchY: { value: -0.4 },
      uGlobalOpacity: { value: 1 },
      uRimBoost: { value: 0 },
      uBandGlow: { value: new THREE.Vector4(1, 1, 1, 1) },
      uFocusOn: { value: 0 },
    };
    const shardMat = new THREE.ShaderMaterial({
      uniforms: U,
      vertexShader: SHARD_VERT,
      fragmentShader: SHARD_FRAG,
      transparent: true,
      side: THREE.DoubleSide,
    });
    const shards = new THREE.Mesh(geo, shardMat);
    shards.frustumCulled = false;
    group.add(shards);

    // ---- motes -----------------------------------------------------------
    const MOTES = isMobile ? 400 : 1200;
    const mpos = new Float32Array(MOTES * 3);
    const mrand = new Float32Array(MOTES);
    for (let i = 0; i < MOTES; i++) {
      let x = 0, y = 0, z = 0, tries = 0;
      do { x = Math.random() * 2 - 1; y = Math.random() * 2 - 1; z = Math.random() * 2 - 1; tries++; } while (x * x + y * y + z * z > 1 && tries < 8);
      mpos.set([x * 1.8, y * 1.8, z * 1.8], i * 3);
      mrand[i] = Math.random();
    }
    const moteGeo = new THREE.BufferGeometry();
    moteGeo.setAttribute("position", new THREE.BufferAttribute(mpos, 3));
    moteGeo.setAttribute("aRand", new THREE.BufferAttribute(mrand, 1));
    const moteMat = new THREE.ShaderMaterial({
      uniforms: { uTime: U.uTime, uMoteReveal: { value: 0 }, uFlatten: U.uFlatten, uGlobalOpacity: U.uGlobalOpacity },
      vertexShader: MOTE_VERT,
      fragmentShader: MOTE_FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const motes = new THREE.Points(moteGeo, moteMat);
    motes.frustumCulled = false;
    group.add(motes);

    // ---- gimbal rings ----------------------------------------------------
    const ringPts: number[] = [];
    for (let r = 0; r < 3; r++) {
      for (let i = 0; i < 128; i++) {
        const a0 = (i / 128) * Math.PI * 2;
        const a1 = ((i + 1) / 128) * Math.PI * 2;
        const p0 = [Math.cos(a0) * 2.9, Math.sin(a0) * 2.9, 0];
        const p1 = [Math.cos(a1) * 2.9, Math.sin(a1) * 2.9, 0];
        const rot = (p: number[]) =>
          r === 0 ? p : r === 1 ? [p[0], p[2], p[1]] : [p[2], p[0], p[1]];
        ringPts.push(...rot(p0), ...rot(p1));
      }
    }
    const gimbalGeo = new THREE.BufferGeometry();
    gimbalGeo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(ringPts), 3));
    const gimbalMat = new THREE.LineBasicMaterial({ color: 0xa39d8e, transparent: true, opacity: 0.18 });
    const gimbal = new THREE.LineSegments(gimbalGeo, gimbalMat);
    group.add(gimbal);

    // ---- rig state -------------------------------------------------------
    let tops: number[] = [];
    let pipeTop = 0, pipeH = 1;
    let typeRectHero: THREE.Vector4 | null = null;
    let typeRectCta: THREE.Vector4 | null = null;
    const measure = () => {
      tops = KEYS.map((k) => {
        const el = document.querySelector<HTMLElement>(k.el);
        return el ? el.getBoundingClientRect().top + window.scrollY : 0;
      });
      const pw = document.getElementById("pipeWrap");
      if (pw) { pipeTop = pw.getBoundingClientRect().top + window.scrollY; pipeH = pw.offsetHeight; }
      const rectToNdc = (el: HTMLElement | null) => {
        if (!el) return null;
        const r = el.getBoundingClientRect();
        // measured at scroll position of its section; convert to ndc at time-of-view
        return new THREE.Vector4(
          (r.left / window.innerWidth) * 2 - 1,
          1 - ((r.top + r.height) / window.innerHeight) * 2,
          (r.right / window.innerWidth) * 2 - 1,
          1 - (r.top / window.innerHeight) * 2
        );
      };
      typeRectHero = rectToNdc(document.getElementById("heroName"));
      typeRectCta = null; // measured live in tick (CTA only in view near s=5)
      void typeRectCta;
    };
    if (document.fonts?.ready) document.fonts.ready.then(measure);
    measure();
    window.addEventListener("resize", measure);

    // focus rows -> band glow
    const glowTarget = [1, 1, 1, 1];
    let focusHovering = -1;
    const focusRows = Array.from(document.querySelectorAll<HTMLElement>("[data-focus]"));
    focusRows.forEach((row, i) => {
      row.addEventListener("pointerenter", () => { focusHovering = i; });
      row.addEventListener("pointerleave", () => { focusHovering = -1; });
    });

    // CTA hover -> spin up
    let hoverT = 0, hoverTarget = 0;
    const ctaLink = document.getElementById("ctaLink");
    ctaLink?.addEventListener("pointerenter", () => { hoverTarget = 1; });
    ctaLink?.addEventListener("pointerleave", () => { hoverTarget = 0; });

    let mx = 0, my = 0;
    const onMouse = (e: MouseEvent) => {
      mx = (e.clientX / window.innerWidth) * 2 - 1;
      my = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("mousemove", onMouse);

    const fit = () => {
      renderer.setSize(window.innerWidth, window.innerHeight, false);
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      measure();
    };
    fit();
    window.addEventListener("resize", fit);

    // damped values
    const cam = { pos: camera.position.clone(), tgt: new THREE.Vector3(2.2, 0.3, 0), fov: 55 };
    let lastScroll = window.scrollY, velocity = 0;
    let rimPulse = 0, rimFired = false;
    let spin = 0;
    const wv = new THREE.Vector3();

    let raf = 0, last = 0;
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000 || 0.016);
      last = now;
      const t = now / 1000;
      U.uTime.value = t;

      const sy = window.scrollY;
      velocity += ((sy - lastScroll) / Math.max(1, dt * 1000) - velocity) * 0.1;
      lastScroll = sy;

      // continuous section coordinate s
      let s = 0;
      for (let i = 0; i < KEYS.length - 1; i++) {
        const a = tops[i], b = tops[i + 1];
        if (sy >= b) s = i + 1;
        else if (sy >= a) { s = i + easeIO(Math.min(1, (sy - a) / Math.max(1, b - a))); break; }
      }
      const i0 = Math.min(KEYS.length - 1, Math.floor(s));
      const i1 = Math.min(KEYS.length - 1, i0 + 1);
      const f = s - i0;
      const A = KEYS[i0], B = KEYS[i1];

      // params
      let assembly = lerp(A.assembly, B.assembly, f);
      let flatten = lerp(A.flatten, B.flatten, f);
      let sweep = -1;
      const split = lerp(A.split, B.split, f);
      const noiseAmp = lerp(A.noiseAmp, B.noiseAmp, f) + Math.min(0.5, Math.abs(velocity) * 0.18);
      const mote = lerp(A.mote, B.mote, f);
      const opacity = lerp(A.opacity, B.opacity, f);
      const scale = lerp(A.scale, B.scale, f);
      const objX = lerp(A.obj[0], B.obj[0], f);
      const objY = lerp(A.obj[1], B.obj[1], f);

      // pinned pipeline override
      const p = (sy - pipeTop) / Math.max(1, pipeH - window.innerHeight);
      if (p > -0.15 && p < 1.15) {
        const pc = Math.max(0, Math.min(1, p));
        flatten = Math.max(flatten * Math.min(1, Math.max(0, 1 - Math.abs(p - 0.5) * 2 + 0.5)), Math.min(1, pc / 0.25) * (p < 1.05 ? 1 : 0));
        if (pc >= 0.2) sweep = ((pc - 0.25) / 0.75) * 4;
      }

      U.uAssembly.value = assembly;
      U.uSplit.value = split;
      U.uFlatten.value += (flatten - U.uFlatten.value) * (1 - Math.exp(-8 * dt));
      U.uStageSweep.value = sweep;
      U.uNoiseAmp.value = noiseAmp;
      (moteMat.uniforms.uMoteReveal as { value: number }).value = mote;
      U.uGlobalOpacity.value += (opacity - U.uGlobalOpacity.value) * (1 - Math.exp(-6 * dt));
      gimbalMat.opacity = 0.18 * U.uGlobalOpacity.value;

      // CTA reseal rim flash (once, near the end)
      if (s > 4.6 && !rimFired) { rimFired = true; rimPulse = 1; }
      if (s < 4.2) rimFired = false;
      rimPulse = Math.max(0, rimPulse - dt * 1.1);
      hoverT += (hoverTarget - hoverT) * (1 - Math.exp(-8 * dt));
      U.uRimBoost.value = rimPulse + hoverT * 0.8;

      // band glow damping
      for (let i = 0; i < 4; i++) {
        const target = focusHovering < 0 ? 1 : (i === focusHovering + 1 || (focusHovering === 2 && i === 3) ? 1 : 0.2);
        glowTarget[i] += (target - glowTarget[i]) * (1 - Math.exp(-5 * dt));
      }
      U.uBandGlow.value.set(glowTarget[0], glowTarget[1], glowTarget[2], glowTarget[3]);
      U.uFocusOn.value += ((focusHovering >= 0 ? 1 : 0) - U.uFocusOn.value) * (1 - Math.exp(-5 * dt));

      // type dent rect: hero early, CTA late
      if (!isMobile) {
        if (s < 0.7 && typeRectHero) {
          const hn = document.getElementById("heroName");
          if (hn) {
            const r = hn.getBoundingClientRect();
            U.uTypeRect.value.set(
              (r.left / window.innerWidth) * 2 - 1,
              1 - (r.bottom / window.innerHeight) * 2,
              (r.right / window.innerWidth) * 2 - 1,
              1 - (r.top / window.innerHeight) * 2
            );
            U.uTypeOn.value = 1;
          }
        } else if (s > 4.5 && ctaLink) {
          const r = ctaLink.getBoundingClientRect();
          U.uTypeRect.value.set(
            (r.left / window.innerWidth) * 2 - 1,
            1 - (r.bottom / window.innerHeight) * 2,
            (r.right / window.innerWidth) * 2 - 1,
            1 - (r.top / window.innerHeight) * 2
          );
          U.uTypeOn.value = 1;
        } else {
          U.uTypeOn.value = 0;
        }
      }

      // bench cluster positions from DOM pipeline columns
      if (flatten > 0.01) {
        const cols = document.querySelectorAll<HTMLElement>("[data-pipe-node]");
        if (cols.length === 4) {
          const xs: number[] = [];
          cols.forEach((c) => {
            const r = c.getBoundingClientRect();
            const ndcX = ((r.left + r.width / 2) / window.innerWidth) * 2 - 1;
            wv.set(ndcX, -0.1, 0.5).unproject(camera);
            const dir = wv.sub(camera.position).normalize();
            const tt = -camera.position.z / (dir.z || -1e-6);
            const world = camera.position.clone().addScaledVector(dir, tt);
            group.worldToLocal(world);
            xs.push(world.x);
          });
          U.uStageX.value.set(xs[0], xs[1], xs[2], xs[3]);
          U.uBenchY.value = -0.6;
        }
      }

      // object placement + rotation
      group.position.x += (objX - group.position.x) * (1 - Math.exp(-5 * dt));
      group.position.y += (objY - group.position.y) * (1 - Math.exp(-5 * dt));
      const sc = scale;
      group.scale.x += (sc - group.scale.x) * (1 - Math.exp(-5 * dt));
      group.scale.y = group.scale.z = group.scale.x;
      const spinSpeed = (flatten > 0.3 ? 0.004 : s > 4.5 ? 0.05 + hoverT * 0.21 : 0.05 - s * 0.006);
      spin += spinSpeed * dt * 60 * 0.016;
      const rotTarget = flatten > 0.3 ? Math.round(spin / (Math.PI * 2)) * Math.PI * 2 : spin;
      group.rotation.y += (rotTarget - group.rotation.y) * (flatten > 0.3 ? (1 - Math.exp(-3 * dt)) : 1);
      if (flatten <= 0.3) group.rotation.y = spin;
      group.rotation.z = Math.sin(t * 0.1) * 0.03;
      group.rotation.x = mx * 0.03;

      // camera chase
      cam.pos.set(lerp(A.cam[0], B.cam[0], f), lerp(A.cam[1], B.cam[1], f), lerp(A.cam[2], B.cam[2], f));
      cam.tgt.set(lerp(A.tgt[0], B.tgt[0], f), lerp(A.tgt[1], B.tgt[1], f), lerp(A.tgt[2], B.tgt[2], f));
      cam.fov = lerp(A.fov, B.fov, f);
      const k = 1 - Math.exp(-6 * dt);
      camera.position.x += (cam.pos.x + mx * 0.5 - camera.position.x) * k;
      camera.position.y += (cam.pos.y - my * 0.35 - camera.position.y) * k;
      camera.position.z += (cam.pos.z - camera.position.z) * k;
      camera.fov += (cam.fov - camera.fov) * k;
      camera.updateProjectionMatrix();
      camera.lookAt(cam.tgt);

      renderer.render(scene, camera);
      if (!reduced) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMouse);
      window.removeEventListener("resize", fit);
      window.removeEventListener("resize", measure);
      geo.dispose();
      shardMat.dispose();
      moteGeo.dispose();
      moteMat.dispose();
      gimbalGeo.dispose();
      gimbalMat.dispose();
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
