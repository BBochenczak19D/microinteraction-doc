// axe-core (WCAG 2.0/2.1/2.2 A + AA) na home, /ankaufsformular i każdym kroku formularza,
// w 375 i 1280 px, plus stany z otwartymi pomocami i błędami walidacji.
import AxeBuilder from "@axe-core/playwright";
import { chromium } from "playwright";
import { BASE, gotoStep } from "./flow.mjs";

const tags = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];
const browser = await chromium.launch();
let serious = 0;

async function check(page, label) {
  const { violations } = await new AxeBuilder({ page }).withTags(tags).analyze();
  const bad = violations.filter((v) => v.impact === "critical" || v.impact === "serious");
  serious += bad.length;
  const summary = violations.map((v) => `${v.impact}:${v.id}(${v.nodes.length})`).join(", ") || "0 naruszeń";
  console.log(`${bad.length ? "✗" : "✓"} ${label} — ${summary}`);
  for (const v of bad) for (const n of v.nodes) console.log(`    ${v.id}: ${n.target.join(" ")} — ${n.failureSummary?.split("\n")[1] ?? ""}`);
}

for (const width of [375, 1280]) {
  const context = await browser.newContext({ viewport: { width, height: 900 } });
  const page = await context.newPage();
  await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
  await check(page, `home @${width}`);
  await page.goto(`${BASE}/v2`, { waitUntil: "networkidle" });
  await check(page, `v2 home @${width}`);
  // v4: na razie tylko desktop
  if (width === 1280) {
    await page.goto(`${BASE}/v4`, { waitUntil: "networkidle" });
    await check(page, `v4 home @${width}`);
  }
  await page.goto(`${BASE}/v5`, { waitUntil: "networkidle" });
  await check(page, `v5 home @${width}`);
  await page.goto(`${BASE}/unsere-referenzen`, { waitUntil: "networkidle" });
  await check(page, `referenzen @${width}`);
  await page.click("form button[type=submit]");
  await check(page, `referenzen mit Fehlern @${width}`);
  for (const path of ["/uber-uns", "/motorrad-verkaufen", "/motorrad-ankauf", "/ablauf", "/motorrad", "/kontakt"]) {
    await page.goto(`${BASE}${path}`, { waitUntil: "networkidle" });
    await check(page, `${path} @${width}`);
  }
  await page.click("form button[type=submit]");
  await check(page, `/kontakt mit Fehlern @${width}`);
  await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
  if (width === 375) {
    await page.click("header button[aria-label=\"Menü\"]");
    await page.waitForTimeout(400); // koniec animacji wejścia — w jej trakcie tekst ma częściową przezroczystość
    await check(page, `home, menu otwarte @${width}`);
    await page.goto(`${BASE}/v2`, { waitUntil: "networkidle" });
    await page.click("header button[aria-label=\"Menü\"]");
    await check(page, `v2 home, menu otwarte @${width}`);
  }
  for (const [v, path] of [
    ["", "/ankaufsformular"],
    ["v2 ", "/v2/ankaufsformular"],
  ]) {
    for (let step = 1; step <= 5; step++) {
      await gotoStep(page, step, path);
      await check(page, `${v}schritt ${step} @${width}`);
    }
    // Stany: błędy walidacji (krok 5 pusty) + otwarty tooltip
    await gotoStep(page, 5, path);
    await page.click("form button[type=submit]");
    await page.locator("form button[aria-label^='Hilfe']").first().click();
    await check(page, `${v}schritt 5 mit Fehlern + Tooltip @${width}`);
  }
  await context.close();
}
await browser.close();
console.log(serious ? `\n${serious} naruszeń critical/serious` : "\n0 naruszeń critical/serious");
process.exit(serious ? 1 : 0);
