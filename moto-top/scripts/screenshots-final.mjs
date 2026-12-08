// Zrzuty OBOWIĄZUJĄCEGO designu (do przekazania dalej, np. agentowi): każda strona v3 na telefonie (402 px)
// i desktopie (1280 px), pełna wysokość strony → screenshots/final/<strona>-<szerokość>.png.
// Formularz: kroki 1–5. Wymaga działającego `npm run dev` (BASE_URL, domyślnie http://localhost:3100).
// Uruchomienie: npm run screenshots:final   (albo BASE_URL=http://localhost:3101 npm run screenshots:final)
import { mkdir } from "node:fs/promises";
import { chromium } from "playwright";
import { BASE, gotoStep } from "./flow.mjs";

const out = new URL("../screenshots/final/", import.meta.url).pathname;
await mkdir(out, { recursive: true });

const widths = (process.env.WIDTHS ?? "402,1280").split(",").map(Number);
const pages = [
  ["home", "/"],
  ["motorrad", "/motorrad"],
  ["motorrad-angebot", "/motorrad/harley-davidson-dyna-street-bob-kess-tech-thunderbike-5hd1-3576852766"],
  ["motorrad-ankauf", "/motorrad-ankauf"],
  ["motorrad-verkaufen", "/motorrad-verkaufen"],
  ["ablauf", "/ablauf"],
  ["uber-uns", "/uber-uns"],
  ["unsere-referenzen", "/unsere-referenzen"],
  ["kontakt", "/kontakt"],
  ["landing-stadt", "/ankauf-motorrad-berlin"],
  ["landing-marke", "/motorradankauf-aprilia"],
  ["thankyou", "/thankyou/ankauf"],
  ["agb", "/agb"],
  ["datenschutz", "/datenschutzerklaerung"],
  ["impressum", "/impressum"],
  ["sitemap", "/sitemap"],
  ["404", "/diese-seite-gibt-es-nicht"],
];

// PW_CHROMIUM — opcjonalna ścieżka do przeglądarki, gdy `npx playwright install` nie był uruchomiony dla tej wersji
// Serwer deweloperski czasem przerywa nawigację przy przebudowie (net::ERR_ABORTED) — wtedy jeszcze raz
async function retry(fn, tries = 3) {
  for (let i = 1; ; i++) {
    try {
      return await fn();
    } catch (e) {
      if (i >= tries) throw e;
      await new Promise((r) => setTimeout(r, 1500));
    }
  }
}

// Zdjęcia z loading="lazy" poniżej ekranu nie ładują się przy zrzucie całej strony — wymuszamy i czekamy
async function loadAllImages(page) {
  await page.evaluate(async () => {
    const imgs = [...document.images];
    imgs.forEach((img) => (img.loading = "eager"));
    await Promise.all(
      imgs.map((img) => (img.complete ? null : new Promise((r) => ((img.onload = r), (img.onerror = r), setTimeout(r, 5000))))),
    );
  });
}

// Znaczek serwera deweloperskiego Next.js („N” w rogu) — nie jest częścią strony
const hideDevBadge = (page) => page.addStyleTag({ content: "nextjs-portal { display: none !important; }" });

const browser = await chromium.launch(process.env.PW_CHROMIUM ? { executablePath: process.env.PW_CHROMIUM } : {});
for (const width of widths) {
  const page = await browser.newPage({ viewport: { width, height: 900 }, deviceScaleFactor: 1 });
  // Cytaty w hero i rotacje — zatrzymane, żeby zrzuty były powtarzalne
  await page.emulateMedia({ reducedMotion: "reduce" });
  // ONLY_FORM=1 — tylko kroki formularza (bez stron)
  for (const [name, path] of process.env.ONLY_FORM ? [] : pages) {
    await retry(() => page.goto(`${BASE}${path}`, { waitUntil: "networkidle" }));
    await hideDevBadge(page);
    await loadAllImages(page);
    await page.mouse.move(0, 0);
    await page.waitForTimeout(400);
    await page.screenshot({ path: `${out}${name}-${width}.png`, fullPage: true });
  }
  // ONLY_PAGES=1 — tylko strony (bez kroków formularza)
  for (let step = 1; step <= (process.env.ONLY_PAGES ? 0 : 5); step++) {
    await retry(() => gotoStep(page, step));
    await hideDevBadge(page);
    await page.mouse.move(0, 0);
    await page.waitForTimeout(300);
    await page.screenshot({ path: `${out}ankaufsformular-schritt${step}-${width}.png`, fullPage: true });
  }
  await page.close();
  console.log(`✓ ${width}px`);
}
await browser.close();
