// Formularz od kroku 1 do 5 wyłącznie klawiaturą (Tab, strzałki, Enter, Spacja, Escape) — bez myszy.
import { chromium } from "playwright";
import { BASE } from "./flow.mjs";

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
const k = page.keyboard;
const active = () =>
  page.evaluate(() => {
    const el = document.activeElement;
    return `${el.tagName.toLowerCase()}#${el.id || ""}[${el.getAttribute("aria-label") || el.textContent?.trim().slice(0, 40) || ""}]`;
  });
const log = async (msg) => console.log(`${msg.padEnd(46)} → ${await active()}`);
let ok = true;
const expect = (cond, msg) => {
  console.log(`${cond ? "✓" : "✗"} ${msg}`);
  ok &&= cond;
};

/** Tab aż fokus trafi na element pasujący do selektora (max 40 kroków). */
async function tabTo(selector, shift = false) {
  for (let i = 0; i < 40; i++) {
    if (await page.evaluate((s) => document.activeElement?.matches(s), selector)) return;
    await k.press(shift ? "Shift+Tab" : "Tab");
  }
  throw new Error(`Nie dotarłem Tabem do ${selector}`);
}

// FORM_PATH=/v2/ankaufsformular node scripts/keyboard.mjs — to samo dla v2
await page.goto(`${BASE}${process.env.FORM_PATH ?? "/ankaufsformular"}`, { waitUntil: "networkidle" });

// Skip link jako pierwszy element
await k.press("Tab");
expect((await active()).includes("Zum Inhalt springen"), "Pierwszy Tab: skip link");

// --- Krok 1: Weiter bez danych → błędy + fokus na Marke
await tabTo("form button[type=submit]");
await k.press("Enter");
expect((await active()).startsWith("input#brand"), "Weiter bez danych → fokus na pierwszym błędzie (Marke)");
expect((await page.locator("#brand-error").count()) === 1, "Tekst błędu pod Marke");

await k.type("Yam");
await k.press("Enter");
await tabTo("#model");
await k.type("FJR 1300");
await k.press("Shift+Tab"); // ikona pomocy stoi w wierszu etykiety, przed polem
await log("Shift+Tab z Modell (pomoc)");
await k.press("Enter");
expect((await page.locator("button[aria-label='Hilfe: Modell'][aria-expanded=true]").count()) === 1, "Enter otwiera tooltip");
await k.press("Escape");
expect((await active()).includes("Hilfe: Modell"), "Escape zamyka tooltip i zostawia fokus na ikonie");
await tabTo("#general_condition");
await k.press("ArrowDown");
await k.press("Enter");
await tabTo("form button[type=submit]");
await k.press("Enter");
await page.waitForTimeout(100);
expect((await page.title()).startsWith("Fahrzeugdaten"), `Tytuł po zmianie kroku: „${await page.title()}”`);
expect(await page.evaluate(() => document.activeElement?.querySelector("ol") !== null), "Fokus na stepperze po zmianie kroku");

// --- Krok 2
// Natywne selecty Monat/Jahr: litera skacze do opcji (strzałka w headless otwiera listę systemową)
await tabTo("#first_registration");
await k.type("April");
await k.press("Tab");
await k.type("2012");
await tabTo("#total_mileage");
await k.type("48000");
await tabTo("#number_of_previous_owners");
await k.press("ArrowDown");
await k.press("Enter");
// ABS: segment Nein/Ja — strzałka w prawo przełącza na Ja
await tabTo("input[name=abs]");
await k.press("ArrowRight");
expect(await page.isChecked("#abs-true"), "Strzałka w segmencie ABS przełącza na Ja");
await tabTo("#next_hu");
await k.type("Juni");
await k.press("Tab");
await k.type(String(new Date().getFullYear() + 1));
await tabTo("form button[type=submit]");
await k.press("Enter");
await page.waitForTimeout(100);
expect((await page.title()).startsWith("Zustand"), `Krok 3: „${await page.title()}”`);

// --- Krok 3
for (const id of ["service_booklet", "consumables_condition", "tires_age", "tires_condition"]) {
  await tabTo(`#${id}`);
  await k.press("ArrowDown");
  await k.press("Enter");
}
// Schäden/Mängel = Ja → pojawia się textarea
await tabTo("input[name=defects]");
await k.press("ArrowRight");
await tabTo("#defects_description");
await k.type("Kratzer am Tank");
await tabTo("form button[type=submit]");
await k.press("Enter");
await page.waitForTimeout(100);
expect((await page.title()).startsWith("Bilder"), `Krok 4: „${await page.title()}”`);

// --- Krok 4: upload osiągalny z klawiatury
await tabTo("input[type=file]");
await log("Upload (input file)");
await tabTo("form button[type=submit]");
await k.press("Enter");
await page.waitForTimeout(100);
expect((await page.title()).startsWith("Kontakt"), `Krok 5: „${await page.title()}”`);

// --- Krok 5
await tabTo("#suggested_retail_price");
await k.type("5500");
await tabTo("#selling_period");
await k.press("ArrowDown");
await k.press("Enter");
await tabTo("input[name=gender]");
await k.press("Space");
for (const [id, v] of [
  ["first_name", "Max"],
  ["last_name", "Mustermann"],
  ["zip_code", "38350"],
  ["email", "max@example.com"],
  ["phone_number", "0170 1234567"],
]) {
  await tabTo(`#${id}`);
  await k.type(v);
}
expect(await page.isChecked("#estimoto_processing-true"), "Partnerhändler domyślnie Ja");
const logs = [];
page.on("console", (m) => logs.push(m.text()));
await tabTo("form button[type=submit]");
await k.press("Enter");
await page.waitForURL(/\/thankyou\/ankauf\?hashId=MT-\d{4}-\d{4}/, { timeout: 5000 }).catch(() => {});
expect(logs.some((l) => l.includes("Senden — payload")), "Senden loguje payload do konsoli");
expect(/\/thankyou\/ankauf\?hashId=MT-\d{4}-\d{4}/.test(page.url()), `Po Senden strona podziękowania z numerem: ${page.url()}`);
expect((await page.textContent("h1"))?.includes("Vielen Dank!"), "Strona podziękowania: h1 „Vielen Dank!”");

await browser.close();
process.exit(ok ? 0 : 1);
