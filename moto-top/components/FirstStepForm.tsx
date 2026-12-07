import { useState, type FormEvent } from "react";
import { common } from "@/content/common.de";
import { focusFirstError, validateStep, type AnkaufValues, type Errors } from "@/lib/ankauf";
import { Button } from "./Button";
import { Field } from "./Field";
import { Input } from "./Input";
import { Select } from "./Select";
import styles from "./FirstStepForm.module.css";

const t = common.first_step_form;

type Step1 = Pick<AnkaufValues, "brand" | "model" | "general_condition">;

type Props = {
  values: Step1;
  onChange: (patch: Step1) => void;
  onSubmit: () => void;
  /** Tytuł karty tylko dla czytników ekranu (hero v4 nie pokazuje go wg projektu; tag h3 zostaje jak na produkcji). */
  hideTitle?: boolean;
};

/**
 * Krok 1 — „Motorrad unverbindlich anbieten”. Tagi jak na produkcji: h3 (tytuł karty) + h1 (opis).
 * Zmiana zachowania (zatwierdzona): Marke z wyszukiwaniem. Weiter jest aktywny i pokazuje błędy
 * zamiast być wyłączonym do czasu wypełnienia pól.
 */
export function FirstStepForm({ values, onChange, onSubmit, hideTitle = false }: Props) {
  const [errors, setErrors] = useState<Errors>({});

  const set = (patch: Step1) => {
    onChange(patch);
    const key = Object.keys(patch)[0] as keyof Errors;
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const next = validateStep(1, values as AnkaufValues);
    setErrors(next);
    if (Object.keys(next).length) {
      focusFirstError(next);
      return;
    }
    onSubmit();
  };

  return (
    <div className={styles.card}>
      <h3 className={hideTitle ? "visually-hidden" : styles.title}>{t.form_header}</h3>
      <div className={styles.body}>
        <h1 className={styles.lead}>{t.form_title}</h1>
        <form className={styles.fields} onSubmit={submit} noValidate>
          <Field id="brand" label={t.brand} error={errors.brand}>
            {(p) => (
              <Select
                {...p}
                options={t.brands}
                value={values.brand}
                onChange={(brand) => set({ brand })}
                isSearchable
              />
            )}
          </Field>
          <Field id="model" label={t.model} help={<p>{t.model_tolltip}</p>} error={errors.model}>
            {(p) => (
              <Input
                {...p}
                type="text"
                autoComplete="off"
                value={values.model ?? ""}
                onChange={(e) => set({ model: e.target.value })}
              />
            )}
          </Field>
          <Field id="general_condition" label={t.general_condition} error={errors.general_condition}>
            {(p) => (
              <Select
                {...p}
                options={t.general_condition_options}
                value={values.general_condition}
                onChange={(general_condition) => set({ general_condition })}
              />
            )}
          </Field>
          <Button type="submit" arrow block>
            {t.submit}
          </Button>
        </form>
      </div>
    </div>
  );
}
