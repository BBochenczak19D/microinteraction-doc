// Zrzuty: strona główna, podstrony i każdy krok formularza w 375 / 768 / 1280 / 1440 px
// → screenshots/v3/ (domyślne strony) i screenshots/v2/. Wymaga działającego `npm run dev` (albo BASE_URL).
import { mkdir } from "node:fs/promises";
import { chromium } from "playwright";
import { BASE, gotoStep } from "./flow.mjs";

const widths = (process.env.WIDTHS ?? "375,768,1280,1440").split(",").map(Number);
const v3 = new URL("../screenshots/v3/", import.meta.url).pathname;
const v2 = new URL("../screenshots/v2/", import.meta.url).pathname;
const v4 = new URL("../screenshots/v4/", import.meta.url).pathname;
const v5 = new URL("../screenshots/v5/", import.meta.url).pathname;
await mkdir(v4, { recursive: true });
await mkdir(v5, { recursive: true });
await mkdir(v3, { recursive: true });
await mkdir(v2, { recursive: true });

const browser = await chromium.launch();
for (const width of widths) {
  const page = await browser.newPage({ viewport: { width, height: 900 }, deviceScaleFactor: 1 });
  for (const [file, path] of [
    [`${v3}home-${width}.png`, "/"],
    [`${v3}referenzen-${width}.png`, "/unsere-referenzen"],
    [`${v3}uber-uns-${width}.png`, "/uber-uns"],
    [`${v3}motorrad-verkaufen-${width}.png`, "/motorrad-verkaufen"],
    [`${v3}motorrad-ankauf-${width}.png`, "/motorrad-ankauf"],
    [`${v3}ablauf-${width}.png`, "/ablauf"],
    [`${v3}kontakt-${width}.png`, "/kontakt"],
    [`${v3}motorrad-${width}.png`, "/motorrad"],
    [`${v2}home-${width}.png`, "/v2"],
    // v4: na razie tylko desktop
    ...(width >= 1280 ? [[`${v4}home-${width}.png`, "/v4"]] : []),
    [`${v5}home-${width}.png`, "/v5"],
  ]) {
    await page.goto(`${BASE}${path}`, { waitUntil: "networkidle" });
    await page.mouse.move(0, 0);
    await page.screenshot({ path: file, fullPage: true });
  }
  if (process.env.ONLY_HOME) {
    await page.close();
    console.log(`✓ ${width}px`);
    continue;
  }
  for (const [dir, path] of [
    [v3, "/ankaufsformular"],
    [v2, "/v2/ankaufsformular"],
  ]) {
    for (let step = 1; step <= 5; step++) {
      await gotoStep(page, step, path);
      await page.mouse.move(0, 0);
      await page.waitForTimeout(150);
      await page.screenshot({ path: `${dir}ankaufsformular-schritt${step}-${width}.png`, fullPage: true });
    }
  }
  await page.close();
  console.log(`✓ ${width}px`);
}
await browser.close();
