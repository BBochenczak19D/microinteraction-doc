// Diff treści prototyp ↔ produkcja: nagłówki (tag + tekst, w kolejności), teksty i alty.
// Produkcja: strona wyrenderowana z JS, po „Alle akzeptieren” i przewinięciu do końca — dopiero wtedy
// home pokazuje „Ihre Vorteile” i „Motorrad-kaufen” (wcześniej czytaliśmy SSR bez JS i te sekcje umykały).
// Ukryte zakładki (Motorradverkauf, Deshalb wir) są w DOM, ale niewidoczne — czytamy textContent, nie innerText.
import { chromium } from "playwright";
import { BASE } from "./flow.mjs";

// v2: opinie przeniesione z /unsere-referenzen (1:1, model i treść rozdzielone wizualnie) — sprawdzamy,
// że każdy fragment rzeczywiście jest na tamtej stronie produkcji.
const REVIEW_TEXTS = [
  "Yamaha FJR 1300",
  "Schnelle Reaktion auf Anfrage und reelles Angebot, Abholung im tiefsten Winter im vereinbarten Zeitraum durch sehr freundlichen Mitarbeiter, keine Nachverhandlungen: Daumen hoch!",
  "TCS",
  "Suzuki VL 1500 LC",
  "Super fairer Preis. Schneller Ablauf und Ankauf. Jederzeit wieder.",
  "Serdal",
];

const pages = [
  // „Ihre Vorteile” świadomie wyżej niż na produkcji — nagłówki porównywane bez kolejności
  { name: "home", live: "https://moto-top.de/", proto: `${BASE}/`, reordered: true },
  { name: "v4 home", live: "https://moto-top.de/", proto: `${BASE}/v4`, reordered: true },
  { name: "v5 home", live: "https://moto-top.de/", proto: `${BASE}/v5`, reordered: true },
  { name: "v2 home", live: "https://moto-top.de/", proto: `${BASE}/v2` },
  { name: "ankaufsformular", live: "https://moto-top.de/ankaufsformular", proto: `${BASE}/ankaufsformular` },
  { name: "v2 ankaufsformular", live: "https://moto-top.de/ankaufsformular", proto: `${BASE}/v2/ankaufsformular` },
  // Model i treść opinii są na produkcji sklejone bez spacji („LCSuper”), u nas to osobne elementy
  { name: "referenzen", live: "https://moto-top.de/unsere-referenzen", proto: `${BASE}/unsere-referenzen`, ignoreSpaces: true },
  { name: "uber-uns", live: "https://moto-top.de/uber-uns", proto: `${BASE}/uber-uns` },
  { name: "motorrad-verkaufen", live: "https://moto-top.de/motorrad-verkaufen", proto: `${BASE}/motorrad-verkaufen` },
  { name: "motorrad-ankauf", live: "https://moto-top.de/motorrad-ankauf", proto: `${BASE}/motorrad-ankauf` },
  { name: "ablauf", live: "https://moto-top.de/ablauf", proto: `${BASE}/ablauf` },
  { name: "kontakt", live: "https://moto-top.de/kontakt", proto: `${BASE}/kontakt` },
  { name: "motorrad", live: "https://moto-top.de/motorrad", proto: `${BASE}/motorrad` },
];

// Dopuszczone różnice (patrz README): nowe teksty a11y i elementy przeniesione/rozbite wizualnie.
const allowedNew = new Set([
  "Zum Inhalt springen",
  "Motorradankauf", // etykiety dawnych zakładek — u nas nadtytuły bloków
  "Motorradverkauf",
  "Deshalb wir",
  // Krok 1 na /ankaufsformular: stepper (nazwy kroków istnieją w kodzie produkcji, kroki 2–5)
  "Schritt 1 von 5: Grundinformation",
  "Schritt", // v2: pasek „Schritt 1 von 5: Grundinformation” w karcie hero (słowa z produkcyjnego steppera)
  "Grundinformation",
  "Fahrzeugdaten",
  "Zustand & Verschleiß",
  "Bilder",
  "Kontakt",
  "1", "2", "3", "4", "5",
  ">", // separator breadcrumb
  "WhatsApp", // ten sam link, inaczej przycięta spacja
]);

// Świadomie usunięte z treści czytanej (patrz README): kreski „|” to separatory wizualne,
// „>” w breadcrumbie jest aria-hidden, ikona WhatsApp obok tekstu „WhatsApp” ma alt="".
const allowedMissing = new Set([
  "|",
  ">",
  "| Faire Preise | Verbindliche Kaufzusagen | Schnelle Abwicklung | Kostenlose Abholung | Sofortige Abmeldung | Hilfe bei Kreditablöse | Barankauf |",
]);
// Ikony zalet mają na produkcji alt = tytuł pozycji (czytnik czyta go dwa razy) — u nas ikony dekoracyjne
const allowedMissingAlts = new Set([
  "WhatsApp icon",
  "schnelle Abwicklung",
  "BARANKAUF",
  "KOSTENLOSE ABHOLUNG",
  "SOFORTIGE ABMELDUNG",
  "SERIÖSES FACHPERSONAL",
  "HILFE BEI KREDITABLÖSE",
  "FAIRE PREISE",
  "VERBINDLICHE KAUFZUSAGEN",
]);

function extract() {
  const norm = (s) => s.replace(/\s+/g, " ").trim();
  // Slajdy karuzeli poza widokiem mają aria-hidden, ale to normalna treść strony — nie pomijamy ich
  const skip = (el) =>
    el.closest("script, style, noscript, svg, [hidden]") ||
    (el.closest("[aria-hidden='true']") && !el.closest(".react-multi-carousel-list"));
  // Karuzela zalet na produkcji klonuje slajdy — liczy się każdy nagłówek raz
  const headings = [...new Set([...document.querySelectorAll("h1, h2, h3, h4, h5, h6")]
    .filter((h) => !skip(h) && !h.closest("[class*='cookie' i], [class*='Cookie']"))
    // Podstrony produkcji mają w h3 cały blok CTA / listę zalet — liczy się sam tytuł (u nas reszta jest poza h3)
    .map((h) => `${h.tagName.toLowerCase()}: ${norm(h.textContent)
      .replace(/^(Möchten Sie ihr Motorrad verkaufen\?) Wir kaufen es!.*/, "$1")
      .replace(/^Ihre Vorteilefaire.*/, "Ihre Vorteile")}`))];
  const texts = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const n = walker.currentNode;
    if (skip(n.parentElement)) continue;
    const t = norm(n.textContent);
    if (t) texts.push(t);
  }
  const alts = [...document.querySelectorAll("img[alt]")].map((i) => i.alt).filter(Boolean);
  const links = [...document.querySelectorAll("a[href]")].map((a) => a.getAttribute("href"));
  return { headings, texts, alts, links };
}

// Produkcja rozbija tekst inaczej niż prototyp — porównujemy po „złączonym” tekście strony,
// a pojedyncze fragmenty szukamy jako podciągi.
function compare(label, prod, proto, ignoreSpaces = false) {
  const prodAll = prod.join(" ¦ ");
  const protoAll = proto.join(" ¦ ");
  const flat = (s) => s.replace(/ ¦ /g, " ").replace(/\s+/g, " ");
  const key = (s) => (ignoreSpaces ? s.replace(/\s/g, "") : s);
  const missing = [...new Set(prod)].filter((t) => !key(flat(protoAll)).includes(key(t)) && !allowedMissing.has(t));
  const extra = [...new Set(proto)].filter((t) => !key(flat(prodAll)).includes(key(t)) && !allowedNew.has(t));
  console.log(`\n  ${label}: brakuje ${missing.length}, nowe ${extra.length}`);
  for (const t of missing) console.log(`    − ${t}`);
  for (const t of extra) console.log(`    + ${t}`);
  return missing.length + extra.length;
}

const browser = await chromium.launch();
let diffs = 0;
{
  const html = await (await fetch("https://moto-top.de/unsere-referenzen", { headers: { "user-agent": "Mozilla/5.0" } })).text();
  const missing = REVIEW_TEXTS.filter((t) => !html.includes(t.replace(/&/g, "&amp;")));
  console.log(`opinie z /unsere-referenzen: ${missing.length ? "✗ brak: " + missing.join(" | ") : "✓ wszystkie fragmenty są na produkcji"}`);
  diffs += missing.length;
  for (const t of REVIEW_TEXTS) allowedNew.add(t);
  allowedNew.add("unsere Referenzen"); // link z sekcji Über Uns na home (na /ankaufsformular v2 przeniesiony pod opinie)
}
for (const p of pages) {
  console.log(`\n=== ${p.name}`);
  const live = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  await live.goto(p.live, { waitUntil: "networkidle" });
  await live.getByText("Alle akzeptieren").click({ timeout: 5000 }).catch(() => {});
  for (let y = 0; y < 15000; y += 500) {
    await live.mouse.wheel(0, 500);
    await live.waitForTimeout(80);
  }
  await live.waitForTimeout(1500);
  const prod = await live.evaluate(extract);
  const pp = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  await pp.goto(p.proto, { waitUntil: "networkidle" });
  const proto = await pp.evaluate(extract);

  // Nagłówki: ta sama lista tag+tekst w tej samej kolejności
  const same = JSON.stringify(prod.headings) === JSON.stringify(proto.headings);
  const sameSet = JSON.stringify([...prod.headings].sort()) === JSON.stringify([...proto.headings].sort());
  const ok = same || (p.reordered && sameSet);
  console.log(`  nagłówki: ${same ? "✓ 1:1" : ok ? "✓ te same, inna kolejność (dopuszczone)" : "✗ różnią się"} (${prod.headings.length} na produkcji)`);
  if (!ok) {
    const n = Math.max(prod.headings.length, proto.headings.length);
    for (let i = 0; i < n; i++)
      if (prod.headings[i] !== proto.headings[i]) console.log(`    #${i + 1} prod «${prod.headings[i]}» / proto «${proto.headings[i]}»`);
    diffs++;
  }
  diffs += compare("teksty", prod.texts, proto.texts, p.ignoreSpaces);
  const missingAlts = [...new Set(prod.alts)].filter((a) => !proto.alts.includes(a) && !allowedMissingAlts.has(a));
  console.log(`  alty: brakuje ${missingAlts.join(", ") || "—"}`);
  diffs += missingAlts.length;
  const missingLinks = [...new Set(prod.links)].filter((h) => !proto.links.includes(h));
  console.log(`  linki: brakuje ${missingLinks.join(", ") || "—"}`);
  diffs += missingLinks.length;
  await live.close();
  await pp.close();
}
await browser.close();
console.log(diffs ? `\n${diffs} różnic do przejrzenia` : "\n✓ Brak różnic poza dopuszczonymi");
