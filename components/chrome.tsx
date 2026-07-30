"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { INK, CREAM, MONO, EMBER } from "@/lib/tokens";

// [href, label, page-key]
const LINKS: [string, string, string][] = [
  ["/", "Home", "home"],
  ["/about", "About", "about"],
  ["/experience", "Experience", "experience"],
  ["/projects", "Projects", "projects"],
  ["/blog", "Blog", "blog"],
  ["/contact", "Contact", "contact"],
];
const PAGE: Record<string, string> = Object.fromEntries(LINKS.map(([h, , k]) => [h, k]));

/**
 * Single client island that drives every scroll-based behaviour in the design.
 * Mounted once in the layout; re-binds on route change. Page components are
 * plain server-rendered markup carrying the ids / data-attrs this hooks into —
 * exactly how support.js drove the original single-page version.
 * Also owns the responsive nav: full bar on desktop, floating pill + menu on mobile.
 */
export default function Chrome() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const page = PAGE[path] ?? (path.startsWith("/blog") ? "blog" : "home");
  // v2 landing owns its header + scroll engine (GSAP) — chrome stays out entirely
  const isHome = path === "/";

  // close the mobile menu whenever the route changes
  useEffect(() => setOpen(false), [path]);

  useEffect(() => {
    if (isHome) return;
    window.scrollTo(0, 0);

    const raf: number[] = [];
    let tickId = 0;
    const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
    const mq = window.matchMedia("(max-width: 768px)");
    let heroScroll = 0; // 0..1 progress through the hero — drives the terrain dive

    // ---- reveals + count-up ------------------------------------------------
    const reveals = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const count = (el: HTMLElement & { _counted?: boolean }) => {
      if (!el || el._counted) return;
      el._counted = true;
      const target = parseInt(el.getAttribute("data-count") || "0", 10) || 0;
      const dur = 1300;
      const t0 = performance.now();
      const step = (now: number) => {
        const p = Math.min(1, (now - t0) / dur);
        const e = 1 - Math.pow(1 - p, 3);
        el.textContent = String(Math.round(target * e));
        if (p < 1) raf.push(requestAnimationFrame(step));
      };
      raf.push(requestAnimationFrame(step));
    };
    // decode-scramble for text swaps (pipeline stage word)
    const SCRAMBLE_CHARS = "#/|=+*<>%";
    const scramble = (el: HTMLElement & { _sid?: number }, target: string) => {
      const t0 = performance.now();
      el._sid = t0;
      const dur = 420;
      const step = (now: number) => {
        if (el._sid !== t0) return; // superseded by a newer scramble
        const p = Math.min(1, (now - t0) / dur);
        const solved = Math.floor(p * target.length);
        let out = target.slice(0, solved);
        for (let i = solved; i < target.length; i++)
          out += target[i] === " " ? " " : SCRAMBLE_CHARS[(Math.random() * SCRAMBLE_CHARS.length) | 0];
        el.textContent = out;
        if (p < 1) raf.push(requestAnimationFrame(step));
      };
      raf.push(requestAnimationFrame(step));
    };

    const tilts = Array.from(document.querySelectorAll<HTMLElement>("[data-tilt3d]"));
    const glyphs = Array.from(document.querySelectorAll<HTMLElement>("[data-glyph]"));
    const revealPass = (vh: number) => {
      const trigger = vh * 0.9;
      for (const el of reveals) {
        if (el.hasAttribute("data-in")) continue;
        if (el.getBoundingClientRect().top < trigger) {
          if (el.dataset.delay) el.style.transitionDelay = el.dataset.delay + "ms";
          el.setAttribute("data-in", "1");
          const c = el.matches("[data-count]")
            ? el
            : el.querySelector<HTMLElement>("[data-count]");
          if (c) count(c);
        }
      }
    };

    // ---- nav theme + active marker ----------------------------------------
    const navTheme = (dark: boolean) => {
      const nav = document.getElementById("nav");
      if (!nav) return;
      const mobile = mq.matches;
      const fg = dark ? CREAM : INK;
      nav.style.color = fg;
      // On mobile the bar is a floating pill, so it always needs a visible
      // translucent fill (never fully transparent over the hero).
      nav.style.background = dark
        ? mobile
          ? "rgba(23,21,15,0.55)"
          : "transparent"
        : "rgba(243,240,233,0.82)";
      const blur = dark && !mobile ? "none" : "blur(10px)";
      nav.style.backdropFilter = blur;
      (nav.style as CSSStyleDeclaration & { webkitBackdropFilter?: string }).webkitBackdropFilter = blur;
      // Desktop draws a bottom hairline; the pill's full border is owned by CSS.
      if (!mobile) nav.style.borderBottomColor = dark ? "transparent" : "rgba(23,21,15,0.1)";
      const logo = document.getElementById("logo");
      if (logo) logo.style.color = fg;
      const prog = document.getElementById("prog");
      if (prog) prog.style.background = EMBER;
      for (const [, , key] of LINKS) {
        const el = document.getElementById("nav-" + key);
        if (!el) continue;
        const active = key === page;
        el.style.color = fg;
        el.style.borderBottomColor = active ? EMBER : "transparent";
        el.style.opacity = active ? "1" : "0.7";
        el.style.fontWeight = active ? "700" : "400";
      }
    };

    // ---- hero flow-field canvas (home only) -------------------------------
    let onResize: (() => void) | null = null;
    let onMouse: ((e: MouseEvent) => void) | null = null;
    const cv = document.getElementById("flow") as HTMLCanvasElement | null;
    if (cv) {
      const ctx = cv.getContext("2d")!;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const fit = () => {
        const r = cv.getBoundingClientRect();
        cv.width = Math.max(1, r.width * dpr);
        cv.height = Math.max(1, r.height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.fillStyle = "#17150F";
        ctx.fillRect(0, 0, r.width, r.height);
      };
      fit();
      onResize = fit;
      window.addEventListener("resize", fit);
      const W = () => cv.width / dpr;
      const H = () => cv.height / dpr;
      // ---- 3D wireframe terrain: perspective projection + depth fog + mouse parallax ----
      const COLS = 96;
      const ROWS = 40;
      const SPACING = 52;
      const FOCAL = 360;
      const RAMP = "·:=+*#%@"; // glyph by ridge height — ASCII-rendered terrain
      const monoFam =
        getComputedStyle(document.documentElement).getPropertyValue("--font-mono").trim() || "monospace";
      let mxT = 0; // raw mouse -1..1
      let smx = 0; // smoothed
      let off = 0; // integrated forward distance (rows) — speed can change without jumps
      let lastNow = 0;
      onMouse = (e: MouseEvent) => {
        mxT = (e.clientX / window.innerWidth) * 2 - 1;
      };
      window.addEventListener("mousemove", onMouse);
      // layered sines: stable per world-row k, slow morph over t, big ridges from the c-term
      const height = (c: number, k: number, t: number) =>
        Math.sin(c * 0.32 + t * 0.5) * 10 +
        Math.cos(k * 0.45 - t * 0.35) * 16 +
        Math.sin((c + k) * 0.18 + t * 0.2) * 20 +
        Math.sin(c * 0.07) * 26;
      const loop = (now: number) => {
        const t = now / 1000,
          w = W(),
          h = H();
        ctx.fillStyle = "#17150F";
        ctx.fillRect(0, 0, w, h);
        smx += (mxT - smx) * 0.06;
        const camX = smx * 140;
        if (!lastNow) lastNow = now;
        off += ((now - lastNow) / 1000) * (1.1 + heroScroll * 5); // scrolling accelerates the flight
        lastNow = now;
        const horizon = h * (0.4 - heroScroll * 0.22); // pitch down into the terrain as you scroll
        const base = Math.floor(off);
        ctx.textAlign = "center";
        const cStep = w < 700 ? 2 : 1; // thin the glyph field on phones
        for (let i = ROWS; i >= 1; i--) {
          const k = base + i; // fixed world row index -> terrain features ride toward the camera
          const z = (k - off) * SPACING;
          const s = FOCAL / (FOCAL + z);
          // fade in at the horizon, fade out before the camera plane -> rows never pop in/out
          const fadeFar = Math.max(0, 1 - z / (ROWS * SPACING));
          const fadeNear = Math.min(1, z / (SPACING * 1.5));
          const alpha = 0.8 * fadeFar * fadeNear;
          if (alpha <= 0.005) continue;
          ctx.fillStyle = `rgba(243,240,233,${alpha.toFixed(3)})`;
          ctx.font = Math.max(6, 16 * s).toFixed(1) + "px " + monoFam;
          for (let c = 0; c <= COLS; c += cStep) {
            const hv = height(c, k, t);
            const x = (c - COLS / 2) * SPACING - camX;
            const px = w / 2 + x * s;
            if (px < -20 || px > w + 20) continue;
            const py = horizon + (120 + hv) * s;
            const gi = Math.max(0, Math.min(RAMP.length - 1, (((hv + 72) / 144) * RAMP.length) | 0));
            ctx.fillText(RAMP[gi], px, py);
          }
        }
        raf.push(requestAnimationFrame(loop));
      };
      raf.push(requestAnimationFrame(loop));
    }

    // ---- master scroll handler --------------------------------------------
    let pipeIdx = -1;
    const onScroll = () => {
      const st = window.pageYOffset || document.documentElement.scrollTop;
      const vh = window.innerHeight;
      const dh = document.documentElement.scrollHeight - vh;
      const prog = document.getElementById("prog");
      if (prog) prog.style.width = (dh > 0 ? (st / dh) * 100 : 0) + "%";

      revealPass(vh);

      // 3D scrub: tagged sections tip up out of the depth as they enter — reversible
      for (const el of tilts) {
        const r = el.getBoundingClientRect();
        const p = clamp(1 - (r.top - vh * 0.12) / (vh * 0.7), 0, 1);
        el.style.transformOrigin = "50% 100%";
        el.style.transform =
          "perspective(1000px) rotateX(" + (1 - p) * 12 + "deg) translateY(" + (1 - p) * 28 + "px)";
        el.style.opacity = String(0.5 + 0.5 * p);
      }

      if (page === "home") {
        const hero = document.getElementById("hero");
        const hb = hero ? hero.offsetHeight - 80 : 600;
        heroScroll = clamp(st / Math.max(1, hero ? hero.offsetHeight : vh), 0, 1);
        void hb;
        navTheme(true); // home is a dark full-page 3D scene
      } else if (page === "contact") {
        navTheme(true);
      } else {
        navTheme(false);
      }

      const hn = document.getElementById("heroName");
      if (hn) {
        hn.style.transformOrigin = "0% 100%";
        hn.style.transform =
          "perspective(900px) translateY(" + st * 0.18 + "px) rotateX(" +
          Math.min(55, st * 0.05) + "deg) scale(" + Math.max(0.82, 1 - st * 0.00022) + ")";
      }
      // per-letter 3D scatter of the hero name as it leaves — capped + faded so
      // exiting letters never litter the next section
      if (hn) hn.style.opacity = String(Math.max(0, 1 - st / 520));
      for (let i = 0; i < glyphs.length; i++) {
        const dir = i % 2 ? 1 : -1;
        const rot = Math.min(38, st * 0.06) * dir;
        const ty = Math.sin(i * 1.7) * Math.min(40, st * 0.07);
        glyphs[i].style.transform = "perspective(600px) rotateY(" + rot + "deg) translateY(" + ty + "px)";
      }

      // Experience — pinned panel stepper
      const ew = document.getElementById("expWrap");
      if (ew) {
        const total = ew.offsetHeight - vh;
        const p = clamp(-ew.getBoundingClientRect().top / total, 0, 1);
        const fill = document.getElementById("expFill");
        if (fill) fill.style.height = p * 100 + "%";
        const ghost = document.getElementById("expGhost");
        const panels = document.querySelectorAll("[data-exp-panel]");
        const idx = clamp(Math.floor(p * panels.length - 0.0001), 0, panels.length - 1);
        if (ghost) ghost.textContent = "0" + (idx + 1);
        panels.forEach((pan, i) => pan.toggleAttribute("data-on", i === idx));
      }

      // Pipeline — frame-scrubbed stage word + rail
      const piw = document.getElementById("pipeWrap");
      if (piw) {
        const total = piw.offsetHeight - vh;
        const p = clamp(-piw.getBoundingClientRect().top / total, 0, 1);
        const fill = document.getElementById("pipeFill");
        if (fill) fill.style.width = p * 100 + "%";
        const pct = document.getElementById("pipePct");
        if (pct) pct.textContent = String(Math.round(p * 100)).padStart(2, "0");
        const nodes = document.querySelectorAll("[data-pipe-node]");
        const stages = ["INGEST", "FINE-TUNE", "ORCHESTRATE", "SHIP"];
        const idx = clamp(Math.floor(p * nodes.length - 0.0001), 0, nodes.length - 1);
        nodes.forEach((n, i) => n.toggleAttribute("data-on", i <= idx));
        const stage = document.getElementById("pipeStage");
        if (stage && pipeIdx !== idx) {
          pipeIdx = idx;
          scramble(stage, stages[idx]);
        }
      }

      // Projects — horizontal pinned gallery
      const pw = document.getElementById("projWrap");
      if (pw) {
        const total = pw.offsetHeight - vh;
        const p = clamp(-pw.getBoundingClientRect().top / total, 0, 1);
        const track = document.getElementById("projTrack");
        if (track) {
          const maxX = Math.max(0, track.scrollWidth - window.innerWidth + 40);
          track.style.transform = "translateX(" + -p * maxX + "px)";
        }
        const track2 = document.getElementById("projTrack2");
        if (track2) {
          // opposite direction: starts shifted left, slides back right as you scroll
          const maxX2 = Math.max(0, track2.scrollWidth - window.innerWidth + 40);
          track2.style.transform = "translateX(" + (-maxX2 + p * maxX2) + "px)";
        }
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    // rAF tick re-asserts scroll-driven transforms every frame so they stay
    // smooth and survive any stray re-render. Matches the original runtime.
    const tick = () => {
      onScroll();
      tickId = requestAnimationFrame(tick);
    };
    tickId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (onResize) window.removeEventListener("resize", onResize);
      if (onMouse) window.removeEventListener("mousemove", onMouse);
      cancelAnimationFrame(tickId);
      raf.forEach(cancelAnimationFrame);
    };
  }, [path, page]);

  const bar: React.CSSProperties = {
    width: 20,
    height: 2,
    background: "currentColor",
    borderRadius: 2,
    transition: "transform .3s cubic-bezier(.16,1,.3,1), opacity .2s ease",
  };

  if (isHome) return null;

  return (
    <>
      <div id="prog" style={{ position: "fixed", top: 0, left: 0, height: 3, width: "0%", background: EMBER, zIndex: 90 }} />
      <nav
        id="nav"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          height: 66,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 40px",
          zIndex: 80,
          transition: "background .4s, color .4s, border-color .4s",
          borderBottom: "1px solid transparent",
        }}
      >
        <Link
          href="/"
          id="logo"
          style={{ fontFamily: MONO, fontWeight: 700, fontSize: 15, letterSpacing: "0.04em", color: INK, textDecoration: "none" }}
        >
          VJ<span style={{ opacity: 0.5 }}>/</span>
        </Link>
        <div id="nav-links" style={{ display: "flex", gap: 30, fontFamily: MONO, fontSize: 12.5, letterSpacing: "0.05em" }}>
          {LINKS.map(([href, label, key]) => (
            <Link
              key={href}
              href={href}
              id={"nav-" + key}
              style={{ padding: "4px 0", borderBottom: "1.5px solid transparent", color: INK, textDecoration: "none" }}
            >
              {label}
            </Link>
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <span id="nav-social" style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <a href="https://linkedin.com/in/vatsa-joshi" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" style={{ display: "inline-flex", color: "inherit" }}>
              <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.55V9h3.57v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z" /></svg>
            </a>
            <a href="https://github.com/Vatsa10" target="_blank" rel="noopener noreferrer" aria-label="GitHub" style={{ display: "inline-flex", color: "inherit" }}>
              <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.37.5 0 5.78 0 12.29c0 5.2 3.44 9.6 8.21 11.16.6.11.82-.25.82-.57v-2.02c-3.34.71-4.04-1.6-4.04-1.6-.55-1.36-1.34-1.72-1.34-1.72-1.09-.73.08-.72.08-.72 1.2.08 1.84 1.21 1.84 1.21 1.07 1.79 2.81 1.27 3.5.97.11-.76.42-1.27.76-1.56-2.67-.3-5.47-1.31-5.47-5.83 0-1.29.47-2.34 1.24-3.17-.13-.3-.54-1.52.12-3.16 0 0 1.01-.32 3.3 1.21a11.5 11.5 0 0 1 3-.4c1.02 0 2.05.13 3 .4 2.28-1.53 3.29-1.21 3.29-1.21.66 1.64.25 2.86.12 3.16.77.83 1.24 1.88 1.24 3.17 0 4.53-2.81 5.53-5.49 5.82.43.37.81 1.1.81 2.22v3.29c0 .32.22.69.83.57A12.02 12.02 0 0 0 24 12.29C24 5.78 18.63.5 12 .5z" /></svg>
            </a>
          </span>
          <button
            id="nav-burger"
            type="button"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
            style={{
              display: "none",
              flexDirection: "column",
              justifyContent: "center",
              gap: 5,
              width: 38,
              height: 38,
              background: "transparent",
              border: "none",
              padding: 0,
              color: "inherit",
              cursor: "pointer",
            }}
          >
            <span style={{ ...bar, transform: open ? "translateY(7px) rotate(45deg)" : "none" }} />
            <span style={{ ...bar, opacity: open ? 0 : 1 }} />
            <span style={{ ...bar, transform: open ? "translateY(-7px) rotate(-45deg)" : "none" }} />
          </button>
        </div>
      </nav>

      {open && (
        <>
          <div onClick={() => setOpen(false)} style={{ position: "fixed", inset: 0, zIndex: 78 }} />
          <div
            id="nav-menu"
            style={{
              position: "fixed",
              top: 76,
              left: 12,
              right: 12,
              zIndex: 79,
              background: CREAM,
              color: INK,
              border: "1px solid rgba(23,21,15,0.12)",
              borderRadius: 22,
              padding: "8px 14px 14px",
              boxShadow: "0 20px 54px rgba(23,21,15,0.20)",
              display: "flex",
              flexDirection: "column",
            }}
          >
            {LINKS.map(([href, label, key], i) => {
              const active = key === page;
              return (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setOpen(false)}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "14px 4px",
                    fontFamily: MONO,
                    fontSize: 15,
                    letterSpacing: "0.04em",
                    color: INK,
                    textDecoration: "none",
                    fontWeight: active ? 700 : 400,
                    borderBottom: i === LINKS.length - 1 ? "none" : "1px solid rgba(23,21,15,0.08)",
                  }}
                >
                  {label}
                  <span style={{ opacity: active ? 1 : 0.3 }}>{active ? "●" : "→"}</span>
                </Link>
              );
            })}
          </div>
        </>
      )}
    </>
  );
}
