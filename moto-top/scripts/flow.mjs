// Wspólne kroki do zrzutów i axe: przechodzi formularz od kroku 1 do 5 przykładowymi danymi.
export const BASE = process.env.BASE_URL ?? "http://localhost:3100";

async function pickSelect(page, id, text) {
  await page.focus(`#${id}`);
  if (text) await page.keyboard.type(text);
  else await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Enter");
}

// Select bez wyszukiwania: otwórz listę i zejdź strzałką o `index` pozycji (0 = pierwsza)
async function pickSelectIndex(page, id, index) {
  await page.focus(`#${id}`);
  await page.keyboard.press("ArrowDown");
  for (let i = 0; i < index; i++) await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Enter");
}

// Miesiąc i rok to dwa nasze Selecty (react-select, bez wyszukiwania), nie natywne <select>.
// month: numer miesiąca (1–12); yearIndex: pozycja roku na liście.
async function pickMonthYear(page, id, month, yearIndex) {
  await pickSelectIndex(page, id, Number(month) - 1);
  await pickSelectIndex(page, `${id}-year`, yearIndex);
}

export async function fillStep1(page) {
  await pickSelect(page, "brand", "Yamaha");
  await page.fill("#model", "FJR 1300");
  await pickSelect(page, "general_condition");
}

export async function fillStep2(page) {
  // Erstzulassung: lata od bieżącego wstecz → 14. pozycja to ok. 14 lat temu
  await pickMonthYear(page, "first_registration", "04", 14);
  await page.fill("#total_mileage", "48000");
  await pickSelect(page, "number_of_previous_owners");
  // HU: lata od +3 w dół do −5 → pozycja 2 to przyszły rok
  await pickMonthYear(page, "next_hu", "06", 2);
}

export async function fillStep3(page) {
  await pickSelect(page, "service_booklet");
  await pickSelect(page, "consumables_condition");
  await pickSelect(page, "tires_age");
  await pickSelect(page, "tires_condition");
}

export async function fillStep5(page) {
  await page.fill("#suggested_retail_price", "5500");
  await pickSelect(page, "selling_period");
  await page.fill("#first_name", "Max");
  await page.fill("#last_name", "Mustermann");
  await page.fill("#zip_code", "38350");
  await page.fill("#email", "max@example.com");
  await page.fill("#phone_number", "0170 1234567");
}

/** Ustawia formularz na kroku n (1–5). path: "/ankaufsformular" albo "/v2/ankaufsformular". */
export async function gotoStep(page, n, path = "/ankaufsformular") {
  await page.goto(`${BASE}${path}`, { waitUntil: "networkidle" });
  const submit = () => page.click("form button[type=submit]");
  if (n === 1) return;
  await fillStep1(page);
  await submit();
  if (n === 2) return;
  await fillStep2(page);
  await submit();
  if (n === 3) return;
  await fillStep3(page);
  await submit();
  if (n === 4) return;
  await submit();
}
