import { forwardRef } from "react";
import { CheckIcon } from "@heroicons/react/24/outline";
import styles from "./Stepper.module.css";

type Props = {
  steps: readonly string[];
  /** 1-based */
  current: number;
  /** „Schritt” / „von” z produkcyjnego słownika */
  stepWord: string;
  fromWord: string;
  /** „bar”: na desktopie pięć segmentów na całą szerokość (kroki 2–5 w /ankaufsformular) */
  variant?: "default" | "bar";
  /** „strong”: kroki wyraźnie odróżnione kolorem — ukończone jasnopomarańczowe, aktywny ciemny, przyszłe szare */
  tone?: "default" | "strong";
};

/**
 * Desktop: <ol> z kwadratowymi znacznikami (ukończone = pomarańcz + ✓, aktywny = ramka, przyszłe = szare).
 * Mobile: „Schritt X von 5: [nazwa]” + pasek postępu.
 * Kontener ma tabIndex=-1 — po zmianie kroku przenosimy tu fokus.
 */
export const Stepper = forwardRef<HTMLDivElement, Props>(function Stepper(
  { steps, current, stepWord, fromWord, variant = "default", tone = "default" },
  ref,
) {
  const status = `${stepWord} ${current} ${fromWord} ${steps.length}: ${steps[current - 1]}`;
  return (
    <div ref={ref} tabIndex={-1} className={`${styles.stepper} ${variant === "bar" ? styles.segmented : ""} ${tone === "strong" ? styles.strong : ""}`}>
      <p className={styles.mobileStatus}>{status}</p>
      <div className={styles.bar} aria-hidden="true">
        <span style={{ width: `${(current / steps.length) * 100}%` }} />
      </div>
      <ol className={styles.list}>
        {steps.map((name, i) => {
          const n = i + 1;
          const state = n < current ? "done" : n === current ? "active" : "todo";
          return (
            <li key={name} className={`${styles.item} ${styles[state]}`} aria-current={n === current ? "step" : undefined}>
              <span className={styles.marker} aria-hidden="true">
                {state === "done" ? <CheckIcon width={18} height={18} /> : n}
              </span>
              <span className={styles.name}>{name}</span>
            </li>
          );
        })}
      </ol>
    </div>
  );
});
