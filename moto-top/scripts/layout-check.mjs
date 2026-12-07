// Brak poziomego scrolla na 320 px i przy zoomie 200% (1280 px okno → 640 px CSS) + cele dotykowe ≥ 44 px na 375.
import { chromium } from "playwright";
import { BASE, gotoStep } from "./flow.mjs";

const browser = await chromium.launch();
let failures = 0;

async function overflow(page, label) {
  const { sw, cw, culprits } = await page.evaluate(() => {
    const cw = document.documentElement.clientWidth;
    const culprits = [...document.querySelectorAll("body *")]
      .filter((el) => el.getBoundingClientRect().right > cw + 1 && getComputedStyle(el).position !== "absolute")
      .slice(0, 5)
      .map((el) => `${el.tagName.toLowerCase()}.${el.className}`.slice(0, 80));
    return { sw: document.documentElement.scrollWidth, cw, culprits };
  });
  const ok = sw <= cw;
  if (!ok) failures++;
  console.log(`${ok ? "✓" : "✗"} ${label}: scrollWidth ${sw} / ${cw}${ok ? "" : " — " + culprits.join(", ")}`);
}

async function targets(page, label) {
  const small = await page.evaluate(() =>
    [...document.querySelectorAll("a[href], button, input, select, textarea, [tabindex='0']")]
      .filter((el) => {
        const r = el.getBoundingClientRect();
        const s = getComputedStyle(el);
        if (!r.width || s.visibility === "hidden" || el.closest("[hidden]")) return false;
        // Skip link poza ekranem do czasu fokusu; input react-select — klikalna jest cała kontrolka 56 px
        if (el.classList.contains("skip-link")) return false;
        // Pole-pułapka na boty: poza ekranem i poza kolejnością Tab
        if (el.getAttribute("aria-hidden") === "true" && el.tabIndex === -1) return false;
        if (el.closest("[class*='Select_control']")) return el.closest("[class*='Select_control']").getBoundingClientRect().height < 44;
        // Natywne radio / file są rozciągnięte na całą etykietę — mierzymy etykietę
        const box = el.matches("input[type=radio], input[type=file]") ? el.parentElement.getBoundingClientRect() : r;
        // Linki w ciągłym tekście są wyjęte z 2.5.8 (inline)
        if (el.tagName === "A" && s.display === "inline") return false;
        return box.height < 44 || box.width < 44;
      })
      .map((el) => `${el.tagName.toLowerCase()} "${(el.getAttribute("aria-label") || el.textContent || el.id).trim().slice(0, 30)}"`),
  );
  console.log(`${small.length ? "!" : "✓"} ${label}: ${small.length} celów < 44 px${small.length ? " — " + small.join("; ") : ""}`);
}

for (const [width, label] of [
  [320, "320 px"],
  [640, "zoom 200% (1280 px)"],
]) {
  const page = await browser.newPage({ viewport: { width, height: 800 } });
  await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
  await overflow(page, `home @${label}`);
  await page.goto(`${BASE}/v2`, { waitUntil: "networkidle" });
  await overflow(page, `v2 home @${label}`);
  await page.goto(`${BASE}/v5`, { waitUntil: "networkidle" });
  await overflow(page, `v5 home @${label}`);
  await page.goto(`${BASE}/unsere-referenzen`, { waitUntil: "networkidle" });
  await overflow(page, `referenzen @${label}`);
  for (const path of ["/uber-uns", "/motorrad-verkaufen", "/motorrad-ankauf", "/ablauf", "/kontakt", "/motorrad"]) {
    await page.goto(`${BASE}${path}`, { waitUntil: "networkidle" });
    await overflow(page, `${path} @${label}`);
  }
  for (const [v, path] of [
    ["", "/ankaufsformular"],
    ["v2 ", "/v2/ankaufsformular"],
  ]) {
    for (let step = 1; step <= 5; step++) {
      await gotoStep(page, step, path);
      await overflow(page, `${v}schritt ${step} @${label}`);
    }
  }
  await page.close();
}

const page = await browser.newPage({ viewport: { width: 375, height: 812 }, isMobile: true, hasTouch: true });
await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
await targets(page, "home @375");
await page.goto(`${BASE}/v2`, { waitUntil: "networkidle" });
await targets(page, "v2 home @375");
await page.goto(`${BASE}/v5`, { waitUntil: "networkidle" });
await targets(page, "v5 home @375");
await page.goto(`${BASE}/unsere-referenzen`, { waitUntil: "networkidle" });
await targets(page, "referenzen @375");
for (const path of ["/uber-uns", "/motorrad-verkaufen", "/motorrad-ankauf", "/ablauf", "/kontakt", "/motorrad"]) {
  await page.goto(`${BASE}${path}`, { waitUntil: "networkidle" });
  await targets(page, `${path} @375`);
}
for (const [v, path] of [
  ["", "/ankaufsformular"],
  ["v2 ", "/v2/ankaufsformular"],
]) {
  for (let step = 1; step <= 5; step++) {
    await gotoStep(page, step, path);
    await targets(page, `${v}schritt ${step} @375`);
  }
}
await browser.close();
process.exit(failures ? 1 : 0);
