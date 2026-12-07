import { forwardRef, type InputHTMLAttributes, type TextareaHTMLAttributes } from "react";
import type { ControlProps } from "./Field";
import styles from "./Input.module.css";

type InputProps = Omit<InputHTMLAttributes<HTMLInputElement>, "size" | "id"> &
  ControlProps & {
    suffix?: string;
  };

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { id, describedBy, invalid, suffix, className, ...rest },
  ref,
) {
  return (
    <div
      className={[styles.box, invalid && styles.invalid, className]
        .filter(Boolean)
        .join(" ")}
    >
      <input
        ref={ref}
        id={id}
        className={styles.input}
        aria-describedby={describedBy}
        aria-invalid={invalid || undefined}
        {...rest}
      />
      {suffix && (
        <span className={styles.suffix} aria-hidden="true">
          {suffix}
        </span>
      )}
    </div>
  );
});

type TextareaProps = Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "id"> & ControlProps;

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { id, describedBy, invalid, className, rows = 3, ...rest },
  ref,
) {
  return (
    <div className={[styles.box, styles.area, invalid && styles.invalid, className].filter(Boolean).join(" ")}>
      <textarea
        ref={ref}
        id={id}
        rows={rows}
        className={styles.input}
        aria-describedby={describedBy}
        aria-invalid={invalid || undefined}
        {...rest}
      />
    </div>
  );
});
