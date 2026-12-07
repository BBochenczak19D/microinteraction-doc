import { useEffect, useState } from "react";
import { a11y } from "@/content/a11y.de";
import type { ControlProps } from "./Field";
import { Select } from "./Select";
import styles from "./MonthYearPicker.module.css";

type Props = ControlProps & {
  labelId: string;
  months: readonly string[];
  years: number[];
  /** Format jak na produkcji: "YYYY-MM-01" */
  value: string | undefined;
  onChange: (value: string | undefined) => void;
};

/**
 * Zamiast wyskakującego kalendarza (dziś zasłania sąsiednie pola i „Weiter”): dwa selecty Monat / Jahr.
 * Ten sam Select co w reszcie formularza (react-select) — bez systemowej listy przeglądarki.
 * Wartość trafia do formularza dopiero, gdy wybrane są oba; pojedynczy wybór trzymamy lokalnie.
 */
export function MonthYearPicker({ id, labelId, describedBy, invalid, months, years, value, onChange }: Props) {
  const [y0, m0] = value ? value.split("-") : ["", ""];
  const [month, setMonth] = useState(m0);
  const [year, setYear] = useState(y0);

  // Wartość z zewnątrz (np. przywrócona z sessionStorage) nadpisuje lokalny wybór
  useEffect(() => {
    if (!value) return;
    const [y, m] = value.split("-");
    setYear(y);
    setMonth(m);
  }, [value]);

  const update = (nextMonth: string, nextYear: string) => {
    setMonth(nextMonth);
    setYear(nextYear);
    onChange(nextMonth && nextYear ? `${nextYear}-${nextMonth}-01` : undefined);
  };

  const monthOptions = months.map((name, i) => ({ value: String(i + 1).padStart(2, "0"), label: name }));
  const yearOptions = years.map((v) => ({ value: String(v), label: String(v) }));

  return (
    <div className={styles.pair}>
      <div>
        <Select
          id={id}
          describedBy={describedBy}
          invalid={invalid}
          ariaLabelledBy={`${labelId} ${id}-m`}
          options={monthOptions}
          value={month || undefined}
          onChange={(v) => update(v, year)}
        />
        <span id={`${id}-m`} hidden>
          {a11y.month}
        </span>
      </div>
      <div>
        <Select
          id={`${id}-year`}
          describedBy={describedBy}
          invalid={invalid}
          ariaLabelledBy={`${labelId} ${id}-y`}
          options={yearOptions}
          value={year || undefined}
          onChange={(v) => update(month, v)}
        />
        <span id={`${id}-y`} hidden>
          {a11y.year}
        </span>
      </div>
    </div>
  );
}

/** Lata od bieżącego wstecz (Erstzulassung: 31 lat jak na produkcji) albo w przód (HU). */
export function yearRange(from: number, to: number) {
  const step = from <= to ? 1 : -1;
  const out: number[] = [];
  for (let y = from; step > 0 ? y <= to : y >= to; y += step) out.push(y);
  return out;
}
