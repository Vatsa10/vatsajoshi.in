import puppeteer from "puppeteer-core";
const OUT = process.argv[2] || ".";
const b = await puppeteer.launch({ executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe", headless: "new", args: ["--no-sandbox", "--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
const m = await b.newPage();
m.on("pageerror", (e) => console.log("PAGEERROR:", e.message));
await m.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
await m.goto("http://localhost:3010/", { waitUntil: "domcontentloaded", timeout: 90000 });
await new Promise((s) => setTimeout(s, 400));
await m.screenshot({ path: `${OUT}/mb-boot.png` });
await m.waitForFunction(() => !!window.__lab, { timeout: 90000 });
await new Promise((s) => setTimeout(s, 4500));
await m.screenshot({ path: `${OUT}/mb-hero.png` });
const hint = await m.evaluate(() => { const h = document.getElementById("vj-lab-hint"); const r = h.getBoundingClientRect(); return { text: h.textContent, shown: h.classList.contains("show"), top: Math.round(r.top), h: Math.round(r.height), bootGone: !document.getElementById("vj-boot") }; });
console.log("hint", JSON.stringify(hint));
// tap targets in CSS px: probe a grid and report which mode each hits
const hits = await m.evaluate(() => { const L = window.__lab; const out = {}; for (let y = 200; y < 560; y += 40) for (let x = 20; x < 390; x += 30) { const h = L.pick({ clientX: x, clientY: y }); if (h) (out[h] = out[h] || []).push(x + "," + y); } return Object.fromEntries(Object.entries(out).map(([k, v]) => [k, v.length + " pts, first " + v[0]])); });
console.log("targets", JSON.stringify(hits));
const desk = await m.evaluate(() => { const L = window.__lab; for (let y = 200; y < 560; y += 20) for (let x = 20; x < 390; x += 20) { if (L.pick({ clientX: x, clientY: y }) === "desk") return [x, y]; } return null; });
if (desk) { await m.touchscreen.tap(desk[0], desk[1]); await new Promise((s) => setTimeout(s, 2500)); await m.screenshot({ path: `${OUT}/mb-desk.png` }); console.log("desk mode:", await m.evaluate(() => ({ mode: window.__lab.state.mode, cap: document.getElementById("vj-lab-cap").hidden === false }))); }
await m.evaluate(() => window.__lab.setMode("home")); await new Promise((s) => setTimeout(s, 1500));
const rack = await m.evaluate(() => { const L = window.__lab; for (let y = 200; y < 560; y += 20) for (let x = 20; x < 390; x += 20) { if (L.pick({ clientX: x, clientY: y }) === "rack") return [x, y]; } return null; });
if (rack) { await m.touchscreen.tap(rack[0], rack[1]); await new Promise((s) => setTimeout(s, 2500)); await m.screenshot({ path: `${OUT}/mb-rack.png` }); console.log("rack mode:", await m.evaluate(() => window.__lab.state.mode)); }
await b.close();
console.log("done");
