import puppeteer from "puppeteer-core";

const OUT = process.argv[2] || ".";
const browser = await puppeteer.launch({
  executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  headless: "new",
  args: ["--no-sandbox"],
});
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900 });
await page.goto("http://localhost:3000/", { waitUntil: "networkidle2", timeout: 60000 });
await new Promise((r) => setTimeout(r, 3500));
const total = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
for (let i = 0; i <= 20; i++) {
  await page.evaluate((y) => window.scrollTo(0, y), Math.round((total * i) / 20));
  await new Promise((r) => setTimeout(r, 1200));
  await page.screenshot({ path: `${OUT}/f-${String(i).padStart(2, "0")}.png` });
}
console.log("done", total);
await browser.close();
