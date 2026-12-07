import { ChevronDownIcon } from "@heroicons/react/20/solid";
import { useEffect, useId, useState } from "react";
import styles from "./VersionBar.module.css";

export type VersionGroup = {
  label: string;
  options: { value: string; label: string }[];
  value: string;
  onChange: (v: string) => void;
};

const STORAGE_KEY = "mt-prototype-bar-collapsed";

/**
 * Pasek prototypu nad stroną (nie część strony Moto-Top): przełącza wersje hero, sekcji pod hero i tabów.
 * Wybór trafia do adresu (?hero=2&sekcja=3), więc link do konkretnej wersji można wysłać dalej.
 * Zwijany: po zwinięciu jeden wiersz ze skrótem wybranych wersji; stan zapamiętany w localStorage.
 * Teksty po polsku — narzędzie dla zespołu, nie treść strony.
 */
export function VersionBar({ groups }: { groups: VersionGroup[] }) {
  const [collapsed, setCollapsed] = useState(false);
  const panelId = useId();

  useEffect(() => {
    try {
      setCollapsed(localStorage.getItem(STORAGE_KEY) === "1");
    } catch {}
  }, []);

  function toggle() {
    setCollapsed((c) => {
      try {
        localStorage.setItem(STORAGE_KEY, c ? "0" : "1");
      } catch {}
      return !c;
    });
  }

  // Skrót: pierwsze słowo etykiety + wybrana wersja, np. „Hero 3 · Sekcja 3 · Taby 2”
  const summary = groups.map((g) => `${g.label.split(" ")[0].replace(/:$/, "")} ${g.value}`).join(" · ");

  return (
    <div className={`${styles.bar} ${collapsed ? styles.collapsed : ""}`} lang="pl">
      <div className={`container ${styles.inner}`}>
        <span className={styles.badge}>Prototyp</span>
        {collapsed && <span className={styles.summary}>{summary}</span>}
        <div className={styles.groups} id={panelId} hidden={collapsed}>
          {groups.map((g) => (
            <div key={g.label} className={styles.group} role="group" aria-label={g.label}>
              <span className={styles.label} aria-hidden="true">
                {g.label}
              </span>
              {g.options.map((o) => (
                <button
                  key={o.value}
                  type="button"
                  className={styles.option}
                  aria-pressed={o.value === g.value}
                  onClick={() => g.onChange(o.value)}
                >
                  {o.label}
                </button>
              ))}
            </div>
          ))}
        </div>
        <button type="button" className={styles.toggle} aria-expanded={!collapsed} aria-controls={panelId} onClick={toggle}>
          {collapsed ? "Rozwiń" : "Zwiń"}
          <ChevronDownIcon aria-hidden="true" width={16} height={16} />
        </button>
      </div>
    </div>
  );
}
