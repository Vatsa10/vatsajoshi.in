"use client";

import { useEffect, useLayoutEffect } from "react";

// layout effect on the client so the chip's first frame paints before the
// browser's first paint after hydration — no visible "chip pops in later"
const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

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
    let tpsNow = 0, tpsTarget = 120, bitBias = 0.55, frame = 0;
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
      if (hud.bars && frame % 4 === 0) {
        const kids = hud.bars.children as HTMLCollectionOf<HTMLElement>;
        for (let i = 0; i < barVals.length; i++) {
          barVals[i] += (barTargets[i] - barVals[i]) * 0.2;
          if (kids[i]) kids[i].style.height = 8 + barVals[i] * 92 + "%";
        }
      }
      tpsNow += (tpsTarget - tpsNow) * 0.06;
      if (hud.tps && frame % 8 === 0) hud.tps.textContent = Math.round(tpsNow) + " tok/s";
    };

    // the room itself lives in components/lab3d.tsx; it narrates through this event
    let rate = 0.6;
    const onOp = ((e: CustomEvent) => {
      const d = e.detail as { op: string; sub: string; rate: number; tps: number };
      rate = d.rate; tpsTarget = d.tps; bitBias = Math.min(0.5 + d.rate * 0.14, 0.82);
      if (hud.op) { hud.op.textContent = d.op; gsap.fromTo(hud.op, { opacity: 0.2 }, { opacity: 1, duration: 0.4 }); }
      if (hud.sub) hud.sub.textContent = d.sub;
    }) as EventListener;
    on(window, "vj:op", onOp);
    let raf = 0;
    const hudTick = () => { if (!alive) return; updateHud(); raf = requestAnimationFrame(hudTick); };
    raf = requestAnimationFrame(hudTick);
    let mobile = window.innerWidth < 900;
    // ---------------- smooth scroll (one engine: Lenis → GSAP ticker) ----------------
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let lenis: Lenis | null = null;
    const tick = (time: number) => { lenis?.raf(time * 1000); };
    if (!reduced) {
      lenis = new Lenis({ lerp: 0.08, smoothWheel: true, wheelMultiplier: 0.9 });
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }

    // ---------------- station-gated reveals (the room decides when) ----------------
    // Each section reveals when the walk arrives at it (vj:station from lab3d),
    // never on viewport intersection, so copy and camera land together.
    const revealed = new Set<Element>();
    const revealSection = (sec: Element) => {
      if (revealed.has(sec)) return; revealed.add(sec);
      const items = Array.from(sec.querySelectorAll<HTMLElement>("[data-reveal]"));
      const groups = Array.from(sec.querySelectorAll<HTMLElement>("[data-reveal-group]"));
      const kids = groups.flatMap((g) => Array.from(g.children) as HTMLElement[]);
      tweens.push(gsap.to(items, { y: 0, opacity: 1, duration: 0.9, stagger: 0.08, ease: "power3.out", overwrite: "auto" }));
      tweens.push(gsap.to(kids, { y: 0, opacity: 1, duration: 0.8, stagger: 0.07, ease: "power3.out", delay: 0.25, overwrite: "auto" }));
      sec.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
        const end = parseFloat(el.dataset.count || "0"), suf = el.dataset.suffix || ""; const obj = { v: 0 };
        tweens.push(gsap.to(obj, { v: end, duration: 1.4, ease: "power2.out", delay: 0.3, onUpdate: () => { el.textContent = Math.round(obj.v) + suf; } }));
      });
      sec.querySelectorAll<HTMLElement>("[data-words]").forEach((el) => {
        const words = Array.from(el.querySelectorAll<HTMLElement>(".w"));
        tweens.push(gsap.to(words, { yPercent: 0, opacity: 1, duration: 0.85, stagger: 0.072, ease: "expo.out", overwrite: "auto" }));
      });
    };
    gsap.set("[data-reveal]", { y: 28, opacity: 0 });
    gsap.set(Array.from(document.querySelectorAll("[data-reveal-group]")).flatMap((g) => Array.from(g.children)), { y: 32, opacity: 0 });
    gsap.set("[data-words] .w", { yPercent: 110, opacity: 0 });
    const onStation = ((e: CustomEvent) => {
      const i = (e.detail as { index: number }).index;
      const ids = ["vj-hero", "vj-about", "vj-focus", "vj-pipeline", "vj-work", "vj-projects", "vj-cta"];
      for (let k = 1; k <= i; k++) { const sec = document.getElementById(ids[k]); if (sec) revealSection(sec); }
    }) as EventListener;
    on(window, "vj:station", onStation);
    // pipeline rail follows the walk through station 3
    const fillEl = document.getElementById("vj-pipe-fill");
    if (fillEl) {
      const tw = gsap.to(fillEl, { height: "100%", ease: "none", scrollTrigger: { trigger: "#vj-pipeline", start: "top 60%", end: "bottom 70%", scrub: 0.8 } });
      tweens.push(tw); if (tw.scrollTrigger) triggers.push(tw.scrollTrigger);
    }
    // rack cards → the room's racks
    document.querySelectorAll<HTMLElement>("[data-rack]").forEach((el) => {
      const i = parseInt(el.dataset.rack || "0", 10);
      on(el, "pointerenter", (() => window.dispatchEvent(new CustomEvent("vj:rack", { detail: i }))) as EventListener);
      on(el, "pointerleave", (() => window.dispatchEvent(new CustomEvent("vj:rack", { detail: -1 }))) as EventListener);
    });

    // hero entrance — held until the room has painted its first frame (or 4 s), behind the boot screen
    const heroEls = gsap.utils.toArray<HTMLElement>("[data-hero]");
    gsap.set(heroEls, { y: 40, opacity: 0 });
    const lines = gsap.utils.toArray<HTMLElement>("[data-hero-inner]");
    gsap.set(lines, { yPercent: 118, rotate: 4, opacity: 0 });
    const boot = document.getElementById("vj-boot");
    const bootBar = document.getElementById("vj-boot-bar");
    const bootLbl = document.getElementById("vj-boot-lbl");
    const bootT0 = performance.now();
    let booted = false;
    const finishBoot = () => {
      if (booted) return; booted = true;
      if (bootBar) bootBar.style.width = "100%";
      if (bootLbl) bootLbl.textContent = "lab online";
      const hold = Math.max(0, 500 - (performance.now() - bootT0));
      window.setTimeout(() => {
        if (boot) { boot.style.opacity = "0"; boot.style.pointerEvents = "none"; window.setTimeout(() => boot.remove(), 700); }
        tweens.push(gsap.to(heroEls, { y: 0, opacity: 1, duration: 1, stagger: 0.1, ease: "power4.out", delay: 0.2 }));
        tweens.push(gsap.to(lines, { yPercent: 0, rotate: 0, opacity: 1, duration: 1.35, stagger: 0.13, ease: "expo.out" }));
      }, hold);
    };
    on(window, "vj:ready", finishBoot as EventListener);
    const bootFallback = window.setTimeout(finishBoot, 4000);
    // boot labels tick while the room compiles
    const bootSteps = ["loading the lab", "compiling shaders", "waking the racks", "booting monitors"];
    let bootI = 0;
    const bootTick = window.setInterval(() => { if (booted) { window.clearInterval(bootTick); return; } bootI = Math.min(bootSteps.length - 1, bootI + 1); if (bootLbl) bootLbl.textContent = bootSteps[bootI]; }, 700);
    const hardShow = window.setTimeout(() => {
      finishBoot();
      document.querySelectorAll<HTMLElement>("[data-hero-inner], [data-hero]").forEach((el) => {
        if (parseFloat(getComputedStyle(el).opacity) < 0.9 && el.getBoundingClientRect().top < window.innerHeight) {
          el.style.opacity = "1";
          el.style.transform = "none";
        }
      });
      ScrollTrigger.refresh();
    }, 5200);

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
        if (r.target === "top") { if (lenis) lenis.scrollTo(0); else window.scrollTo({ top: 0, behavior: "smooth" }); }
        else {
          const el = document.querySelector(r.target);
          if (el) { const top = el.getBoundingClientRect().top + window.scrollY - 80; if (lenis) lenis.scrollTo(top); else window.scrollTo({ top, behavior: "smooth" }); }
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
      window.clearTimeout(hardShow); window.clearTimeout(bootFallback); window.clearInterval(bootTick);
      window.clearTimeout(respT1);
      gsap.ticker.remove(tick); lenis?.destroy();
      triggers.forEach((t) => t.kill());
      tweens.forEach((t) => t.kill());
      listeners.forEach(([t, ev, fn]) => t.removeEventListener(ev, fn));
      document.body.style.cursor = "";
    };
  }, []);

  return null;
}
