import styles from "./YesNoSwitch.module.css";

type Props = {
  /** name grupy radio; id: `${name}-false` i `${name}-true` (jak w SegmentControl — testy i fokus po błędzie) */
  name: string;
  noLabel: string;
  yesLabel: string;
  value: boolean | undefined;
  onChange: (value: boolean) => void;
};

/**
 * Przełącznik „Nein [suwak] Ja” jak na produkcji: szary tor z białą gałką, przy „Ja” tor pomarańczowy
 * i gałka po prawej. Pod spodem dwa natywne radio (strzałki, Spacja, czytniki ekranu jak dotąd) — etykiety
 * „Nein” i „Ja” wybierają wartość, kliknięcie w tor przełącza. Tor jest tylko wizualny (aria-hidden).
 */
export function YesNoSwitch({ name, noLabel, yesLabel, value, onChange }: Props) {
  const on = value === true;
  return (
    <div className={`${styles.switch} ${on ? styles.on : ""}`}>
      <input
        id={`${name}-false`}
        type="radio"
        name={name}
        className={styles.radio}
        checked={value === false}
        onChange={() => onChange(false)}
      />
      <label htmlFor={`${name}-false`} className={`${styles.label} ${!on ? styles.current : ""}`}>
        {noLabel}
      </label>

      <span className={styles.track} aria-hidden="true" onClick={() => onChange(!on)}>
        <span className={styles.knob} />
      </span>

      <input
        id={`${name}-true`}
        type="radio"
        name={name}
        className={styles.radio}
        checked={on}
        onChange={() => onChange(true)}
      />
      <label htmlFor={`${name}-true`} className={`${styles.label} ${on ? styles.current : ""}`}>
        {yesLabel}
      </label>
    </div>
  );
}
