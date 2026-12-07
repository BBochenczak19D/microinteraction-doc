import { CheckIcon } from "@heroicons/react/24/outline";
import styles from "./SegmentControl.module.css";

type Option<V extends string | boolean> = { value: V; label: string };

type Props<V extends string | boolean> = {
  /** name dla grupy natywnych radio — strzałki działają bez dodatkowego JS */
  name: string;
  options: Option<V>[];
  value: V | undefined;
  onChange: (value: V) => void;
  invalid?: boolean;
  /** id pierwszego radia — żeby fokus po błędzie mógł na nie trafić */
  firstId?: string;
};

/**
 * Segment control z DS w miejsce przełączników Nein/Ja.
 * Para natywnych <input type="radio"> + stylowane <label>. Stan widać bez koloru:
 * ✓, pogrubienie i ramka 2 px przy aktywnej opcji.
 */
export function SegmentControl<V extends string | boolean>({
  name,
  options,
  value,
  onChange,
  invalid,
  firstId,
}: Props<V>) {
  return (
    <div className={[styles.segment, invalid && styles.invalid].filter(Boolean).join(" ")}>
      {options.map((o, i) => {
        const id = i === 0 && firstId ? firstId : `${name}-${String(o.value)}`;
        const checked = value === o.value;
        return (
          <label key={String(o.value)} htmlFor={id} className={[styles.option, checked && styles.checked].filter(Boolean).join(" ")}>
            <input
              id={id}
              type="radio"
              name={name}
              className={styles.radio}
              checked={checked}
              onChange={() => onChange(o.value)}
            />
            <CheckIcon aria-hidden="true" width={18} height={18} className={styles.check} />
            <span>{o.label}</span>
          </label>
        );
      })}
    </div>
  );
}
