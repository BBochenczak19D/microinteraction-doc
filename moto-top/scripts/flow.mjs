// Wspólne kroki do zrzutów i axe: przechodzi formularz od kroku 1 do 5 przykładowymi danymi.
export const BASE = process.env.BASE_URL ?? "http://localhost:3100";

async function pickSelect(page, id, text) {
  await page.focus(`#${id}`);
  if (text) await page.keyboard.type(text);
  else await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Enter");
}

async function pickMonthYear(page, id, month, year) {
  await page.selectOption(`#${id}`, month);
  await page.selectOption(`#${id}-year`, year);
}

export async function fillStep1(page) {
  await pickSelect(page, "brand", "Yamaha");
  await page.fill("#model", "FJR 1300");
  await pickSelect(page, "general_condition");
}

export async function fillStep2(page) {
  await pickMonthYear(page, "first_registration", "04", "2012");
  await page.fill("#total_mileage", "48000");
  await pickSelect(page, "number_of_previous_owners");
  const huYear = String(new Date().getFullYear() + 1);
  await pickMonthYear(page, "next_hu", "06", huYear);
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
  await page.check("#gender");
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
