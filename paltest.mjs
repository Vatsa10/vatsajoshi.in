import puppeteer from "puppeteer-core";
const OUT = process.argv[2] || ".";
const b = await puppeteer.launch({ executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe", headless: "new", args: ["--no-sandbox", "--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
for (const [name, vp] of [["mobile", { width: 390, height: 844, isMobile: true, hasTouch: true, deviceScaleFactor: 2 }], ["desktop", { width: 1440, height: 900 }]]) {
  const p = await b.newPage();
  p.on("pageerror", (e) => console.log(name, "PAGEERROR:", e.message));
  await p.setViewport(vp);
  await p.evaluateOnNewDocument(() => { window.__lcp = 0; new PerformanceObserver((l) => { for (const e of l.getEntries()) window.__lcp = e.startTime; }).observe({ type: "largest-contentful-paint", buffered: true }); });
  const t0 = Date.now();
  await p.goto("http://localhost:3010/", { waitUntil: "domcontentloaded", timeout: 90000 });
  await p.waitForFunction(() => !!window.__lab, { timeout: 90000 });
  const roomMs = Date.now() - t0;
  await new Promise((s) => setTimeout(s, 2500));
  const m = await p.evaluate(() => { const n = performance.getEntriesByType("navigation")[0]; const fcp = performance.getEntriesByName("first-contentful-paint")[0]; const js = performance.getEntriesByType("resource").filter((r) => r.name.endsWith(".js")).reduce((a, r) => a + (r.transferSize || 0), 0); return { ttfb: Math.round(n.responseStart), domContentLoaded: Math.round(n.domContentLoadedEventEnd), fcp: Math.round(fcp?.startTime || 0), lcp: Math.round(window.__lcp), jsKB: Math.round(js / 1024), scripts: performance.getEntriesByType("resource").filter((r) => r.name.endsWith(".js")).length }; });
  console.log(name, JSON.stringify({ ...m, roomReadyMs: roomMs }));
  if (name === "mobile") { await new Promise((s) => setTimeout(s, 2500)); await p.screenshot({ path: `${OUT}/m0-hero.png` }); }
  await p.close();
}
await b.close();
console.log("done");
