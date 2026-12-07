import { useState, type FormEvent } from "react";
import { formErrors } from "@/content/form-errors.de";
import { Button } from "./Button";
import { Field } from "./Field";
import { Input, Textarea } from "./Input";
import styles from "./MessageForm.module.css";

type Values = { name: string; email: string; phone: string; content: string; last_name_form_contact_moto_top: string };
type Required = "name" | "email" | "content";
type Errors = Partial<Record<Required, string>>;

const empty: Values = { name: "", email: "", phone: "", content: "", last_name_form_contact_moto_top: "" };

type Props = {
  title?: string;
  intro?: string;
  labels: { name: string; email: string; phone?: string; text: string };
  send: string;
  textError: string;
  logLabel: string;
};

/**
 * Formularz wiadomości: opinia na /unsere-referenzen i zapytanie na /kontakt. Pola jak na produkcji,
 * z ukrytym polem-pułapką na boty; „phone” tylko gdy jest etykieta (pole opcjonalne).
 * Prototyp: „Senden” tylko loguje payload do konsoli, nic nie wysyła i nic więcej nie pokazuje.
 */
export function MessageForm({ title, intro, labels, send, textError, logLabel }: Props) {
  const [values, setValues] = useState<Values>(empty);
  const [errors, setErrors] = useState<Errors>({});

  const set = (key: keyof Values, value: string) => {
    setValues((v) => ({ ...v, [key]: value }));
    if (key in errors) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const next: Errors = {};
    if (!values.name.trim()) next.name = formErrors.last_name;
    if (!/^\S+@\S+\.\S+$/.test(values.email.trim())) next.email = formErrors.email;
    if (!values.content.trim()) next.content = textError;
    setErrors(next);
    const first = (["name", "email", "content"] as const).find((k) => next[k]);
    if (first) {
      document.getElementById(first)?.focus();
      return;
    }
    console.log(logLabel, values);
  };

  return (
    <div className={styles.card}>
      {title && <h3 className={styles.title}>{title}</h3>}
      {intro && <p className={styles.intro}>{intro}</p>}
      <form className={styles.fields} onSubmit={submit} noValidate>
        <Field id="name" label={labels.name} error={errors.name}>
          {(p) => <Input {...p} type="text" autoComplete="name" value={values.name} onChange={(e) => set("name", e.target.value)} />}
        </Field>
        <Field id="email" label={labels.email} error={errors.email}>
          {(p) => <Input {...p} type="email" autoComplete="email" value={values.email} onChange={(e) => set("email", e.target.value)} />}
        </Field>
        {/* Pole-pułapka na boty, jak na produkcji */}
        <input
          type="text"
          name="last_name_form_contact_moto_top"
          className={styles.trap}
          autoComplete="new-password"
          tabIndex={-1}
          aria-hidden="true"
          value={values.last_name_form_contact_moto_top}
          onChange={(e) => set("last_name_form_contact_moto_top", e.target.value)}
        />
        {labels.phone && (
          <Field id="phone" label={labels.phone}>
            {(p) => <Input {...p} type="tel" autoComplete="tel" value={values.phone} onChange={(e) => set("phone", e.target.value)} />}
          </Field>
        )}
        <Field id="content" label={labels.text} error={errors.content}>
          {(p) => <Textarea {...p} rows={5} value={values.content} onChange={(e) => set("content", e.target.value)} />}
        </Field>
        <Button type="submit" arrow block>
          {send}
        </Button>
      </form>
    </div>
  );
}
