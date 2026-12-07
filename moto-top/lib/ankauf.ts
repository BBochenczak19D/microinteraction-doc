import { formErrors, type FormErrorKey } from "@/content/form-errors.de";
import type { Photo } from "@/components/FileUpload";

/** Nazwy pól jak w produkcyjnym formularzu (redux-form). */
export type AnkaufValues = {
  // Krok 1
  brand?: string;
  model?: string;
  general_condition?: string;
  // Krok 2
  first_registration?: string;
  total_mileage?: string;
  number_of_previous_owners?: string;
  abs: boolean;
  original_lacquer: boolean;
  import_vehicle: boolean;
  import_description?: string;
  accessories_description?: string;
  vin?: string;
  next_hu?: string;
  // Krok 3
  service_booklet?: string;
  last_inspection?: string;
  consumables_condition?: string;
  tires_age?: string;
  tires_condition?: string;
  roadworthy: boolean;
  accident_free: boolean;
  not_wrecked: boolean;
  defects: boolean;
  defects_description?: string;
  rental: boolean;
  rental_description?: string;
  // Krok 4
  photos_attributes: Photo[];
  // Krok 5
  suggested_retail_price?: string;
  selling_period?: string;
  financed_vehicle: boolean;
  gender?: "female" | "male";
  first_name?: string;
  last_name?: string;
  zip_code?: string;
  place?: string;
  email?: string;
  phone_number?: string;
  estimoto_processing: boolean;
};

/** Domyślne wartości 1:1 z produkcji (initialValues). Partnerhändler = Ja to świadoma decyzja. */
export const initialValues: AnkaufValues = {
  accident_free: true,
  not_wrecked: true,
  defects: false,
  rental: false,
  import_vehicle: false,
  original_lacquer: false,
  financed_vehicle: false,
  estimoto_processing: true,
  roadworthy: true,
  abs: false,
  photos_attributes: [],
};

export type Errors = Partial<Record<FormErrorKey, string>>;

const empty = (v: unknown) => v === undefined || v === null || String(v).trim() === "";

/** Wymagalność jak na produkcji (funkcja validate w chunku 361 + disabled w kroku 1). */
const required: Record<number, (v: AnkaufValues) => FormErrorKey[]> = {
  1: () => ["brand", "model", "general_condition"],
  2: (v) => [
    "first_registration",
    "total_mileage",
    "number_of_previous_owners",
    ...(v.import_vehicle ? (["import_description"] as const) : []),
    "next_hu",
  ],
  3: (v) => [
    "service_booklet",
    "consumables_condition",
    "tires_age",
    "tires_condition",
    ...(v.defects ? (["defects_description"] as const) : []),
    ...(v.rental ? (["rental_description"] as const) : []),
  ],
  4: () => [],
  5: () => [
    "suggested_retail_price",
    "selling_period",
    // „gender” (Frau / Herr) — pole usunięte z formularza 2026-12-07, już nie wymagane
    "first_name",
    "last_name",
    "zip_code",
    "email",
    "phone_number",
  ],
};

export function validateStep(step: number, v: AnkaufValues): Errors {
  const errors: Errors = {};
  for (const key of required[step](v)) {
    if (empty(v[key as keyof AnkaufValues])) errors[key] = formErrors[key];
  }
  if (step === 5) {
    // Produkcja: PLZ 4–6 znaków
    if (v.zip_code && (v.zip_code.length < 4 || v.zip_code.length > 6)) errors.zip_code = formErrors.zip_code;
    if (v.email && !/^\S+@\S+\.\S+$/.test(v.email)) errors.email = formErrors.email;
  }
  return errors;
}

/** Kolejność pól w DOM — pierwszy błąd dostaje fokus. id kontrolki = nazwa pola. */
export const fieldOrder: FormErrorKey[] = [
  "brand",
  "model",
  "general_condition",
  "first_registration",
  "total_mileage",
  "number_of_previous_owners",
  "import_description",
  "next_hu",
  "service_booklet",
  "consumables_condition",
  "tires_age",
  "tires_condition",
  "defects_description",
  "rental_description",
  "suggested_retail_price",
  "selling_period",
  "first_name",
  "last_name",
  "zip_code",
  "email",
  "phone_number",
];

export function focusFirstError(errors: Errors, prefix = "") {
  const first = fieldOrder.find((k) => errors[k]);
  if (!first) return;
  const el = document.getElementById(prefix + first);
  el?.focus();
  el?.scrollIntoView({ block: "center" });
}

export const STEP1_STORAGE_KEY = "mt-ankauf-step1";
