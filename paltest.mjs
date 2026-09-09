import puppeteer from "puppeteer-core";
// Visible, on-screen window for ~12s: the only way to get honest rAF numbers (occluded/hidden tabs pause rAF).
const b = await puppeteer.launch({ executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe", headless: false, args: ["--no-sandbox", "--window-size=1440,900", "--window-position=40,40", "--disable-backgrounding-occluded-windows", "--disable-renderer-backgrounding"] });
const p = await b.newPage();
p.on("pageerror", (e) => console.log("PAGEERROR:", e.message));
await p.setViewport({ width: 1440, height: 900 });
await p.goto("http://localhost:3010/", { waitUntil: "networkidle2", timeout: 90000 });
await p.bringToFront();
await p.waitForFunction(() => !!window.__lab, { timeout: 90000 });
await new Promise((s) => setTimeout(s, 3000));
const fps = async () => p.evaluate(async () => { const L = window.__lab; const f0 = L.frame, t0 = performance.now(); await new Promise((r) => setTimeout(r, 2000)); return { fps: +((L.frame - f0) / ((performance.now() - t0) / 1000)).toFixed(0), dpr: +L.renderer.getPixelRatio().toFixed(2), calls: L.renderer.info.render.calls, hidden: document.hidden }; });
console.log("lobby", JSON.stringify(await fps()));
// scroll like a human: 40 wheel ticks, then settle
for (let i = 0; i < 40; i++) { await p.mouse.wheel({ deltaY: 120 }); await new Promise((s) => setTimeout(s, 40)); }
await new Promise((s) => setTimeout(s, 800));
console.log("mid-walk", JSON.stringify(await fps()));
const longTasks = await p.evaluate(async () => new Promise((res) => { const arr = []; const po = new PerformanceObserver((l) => l.getEntries().forEach((e) => arr.push(Math.round(e.duration)))); po.observe({ type: "longtask", buffered: false }); setTimeout(() => { po.disconnect(); res(arr); }, 2500); (async () => { for (let i = 0; i < 25; i++) { window.scrollBy(0, 60); await new Promise((r) => setTimeout(r, 60)); } })(); }));
console.log("long tasks (ms) during scroll:", JSON.stringify(longTasks));
await b.close();
console.log("done");
