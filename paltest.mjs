import puppeteer from "puppeteer-core";
const OUT = process.argv[2] || ".";
const b = await puppeteer.launch({ executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe", headless: false, args: ["--no-sandbox", "--window-size=1440,900", "--window-position=-2000,0"] });
const p = await b.newPage();
p.on("pageerror", (e) => console.log("PAGEERROR:", e.message));
await p.setViewport({ width: 1440, height: 900 });
await p.goto("http://localhost:3000/", { waitUntil: "networkidle2", timeout: 90000 });
await new Promise((s) => setTimeout(s, 4000));
const fps = async () => p.evaluate(async () => { const L = window.__lab; const f0 = L.frame, t0 = performance.now(); await new Promise((r) => setTimeout(r, 1500)); return +((L.frame - f0) / ((performance.now() - t0) / 1000)).toFixed(0); });
console.log("lobby fps", await fps());
for (const id of ["vj-about", "vj-pipeline", "vj-work"]) {
  await p.evaluate((id) => { const el = document.getElementById(id); const r = el.getBoundingClientRect(); window.scrollTo(0, r.top + scrollY + r.height * 0.5 - innerHeight * 0.5); }, id);
  await new Promise((s) => setTimeout(s, 2600));
  const st = await p.evaluate(() => document.body.dataset.station);
  await p.screenshot({ path: `${OUT}/walk-${id}.png` });
  console.log(id, "station", st, "fps", await fps());
}
await p.close();
// mobile
const m = await b.newPage();
await m.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
await m.goto("http://localhost:3000/", { waitUntil: "networkidle2", timeout: 90000 });
await new Promise((s) => setTimeout(s, 4000));
await m.screenshot({ path: `${OUT}/mob-0.png` });
for (const id of ["vj-about", "vj-focus", "vj-projects"]) {
  await m.evaluate((id) => { const el = document.getElementById(id); const r = el.getBoundingClientRect(); window.scrollTo(0, r.top + scrollY + r.height * 0.5 - innerHeight * 0.5); }, id);
  await new Promise((s) => setTimeout(s, 2600));
  await m.screenshot({ path: `${OUT}/mob-${id}.png` });
}
console.log("mobile overflow:", await m.evaluate(() => document.documentElement.scrollWidth > innerWidth));
await b.close();
console.log("done");
