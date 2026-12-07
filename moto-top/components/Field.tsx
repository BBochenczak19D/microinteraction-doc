import type { ReactNode } from "react";
import { HelpTooltip } from "./HelpTooltip";
import styles from "./Field.module.css";

export type ControlProps = {
  id: string;
  describedBy: string | undefined;
  invalid: boolean;
};

type BaseProps = {
  id: string;
  label: ReactNode;
  /** Tekst etykiety jako string — do „Hilfe: …” (gdy label to ReactNode). */
  labelText?: string;
  optional?: string;
  help?: ReactNode;
  hint?: ReactNode;
  error?: string;
  size?: "default" | "large";
  className?: string;
};

function describedByFor(id: string, hint: unknown, error: unknown) {
  const ids = [error ? `${id}-error` : null, hint ? `${id}-hint` : null].filter(Boolean);
  return ids.length ? ids.join(" ") : undefined;
}

function LabelText({ label, optional }: { label: ReactNode; optional?: string }) {
  return (
    <>
      {label}
      {optional && (
        <>
          {" "}
          <span className={styles.optional}>{optional}</span>
        </>
      )}
    </>
  );
}

function Messages({ id, hint, error }: { id: string; hint?: ReactNode; error?: string }) {
  return (
    <>
      {hint && (
        <p id={`${id}-hint`} className={styles.hint}>
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className={styles.error}>
          {error}
        </p>
      )}
    </>
  );
}

/** Etykieta nad polem + pole + hint + błąd. Dla pojedynczej kontrolki (input, textarea, select). */
export function Field({
  id,
  label,
  labelText,
  optional,
  help,
  hint,
  error,
  size = "default",
  className,
  children,
}: BaseProps & { children: (p: ControlProps) => ReactNode }) {
  const describedBy = describedByFor(id, hint, error);
  return (
    <div className={[styles.field, size === "large" && styles.large, className].filter(Boolean).join(" ")}>
      <div className={styles.labelRow}>
        <label htmlFor={id} className={styles.label}>
          <LabelText label={label} optional={optional} />
        </label>
        {help && <HelpTooltip label={labelText ?? String(label)}>{help}</HelpTooltip>}
      </div>
      {children({ id, describedBy, invalid: Boolean(error) })}
      <Messages id={id} hint={hint} error={error} />
    </div>
  );
}

/**
 * Grupa kontrolek z jedną etykietą (Nein/Ja, Anrede, Monat + Jahr).
 * role="group"/"radiogroup" + aria-labelledby, bo przycisk pomocy nie może siedzieć w <legend>-zie
 * wyrenderowanej poza pierwszym dzieckiem fieldsetu.
 */
export function FieldGroup({
  id,
  label,
  labelText,
  optional,
  help,
  hint,
  error,
  role = "group",
  layout = "stack",
  className,
  children,
}: BaseProps & {
  role?: "group" | "radiogroup";
  layout?: "stack" | "row";
  children: (p: ControlProps & { labelId: string }) => ReactNode;
}) {
  const labelId = `${id}-label`;
  const describedBy = describedByFor(id, hint, error);
  return (
    <div
      role={role}
      aria-labelledby={labelId}
      aria-describedby={describedBy}
      aria-invalid={role === "radiogroup" && error ? true : undefined}
      className={[styles.field, layout === "row" && styles.row, className].filter(Boolean).join(" ")}
    >
      <div className={styles.labelRow}>
        <span id={labelId} className={styles.label}>
          <LabelText label={label} optional={optional} />
        </span>
        {help && <HelpTooltip label={labelText ?? String(label)}>{help}</HelpTooltip>}
      </div>
      <div className={styles.control}>{children({ id, labelId, describedBy, invalid: Boolean(error) })}</div>
      <Messages id={id} hint={hint} error={error} />
    </div>
  );
}
