import { useEffect, useId, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { InformationCircleIcon } from "@heroicons/react/24/outline";
import { a11y } from "@/content/a11y.de";
import styles from "./HelpTooltip.module.css";

type Props = {
  /** Etykieta pola — trafia do aria-label „Hilfe: …”. */
  label: string;
  children: ReactNode;
};

/**
 * Ikona pomocy z dymkiem. Otwierana kliknięciem / Enter / Spacją, zamykana Escape,
 * kliknięciem obok albo ponownym kliknięciem. Dymek stoi NAD ikoną, więc nie zasłania
 * pola ani przycisku głównego; przy krawędzi ekranu przesuwa się w poziomie.
 */
export function HelpTooltip({ label, children }: Props) {
  const [open, setOpen] = useState(false);
  const [shift, setShift] = useState(0);
  const id = useId();
  const wrapRef = useRef<HTMLSpanElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const bubbleRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!open || !bubbleRef.current) return;
    setShift(0);
    const rect = bubbleRef.current.getBoundingClientRect();
    const margin = 16;
    if (rect.right > window.innerWidth - margin) setShift(window.innerWidth - margin - rect.right);
    else if (rect.left < margin) setShift(margin - rect.left);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <span className={styles.wrap} ref={wrapRef}>
      <button
        ref={buttonRef}
        type="button"
        className={styles.trigger}
        aria-label={a11y.help(label)}
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((v) => !v)}
      >
        <InformationCircleIcon aria-hidden="true" width={20} height={20} />
      </button>
      <div
        id={id}
        ref={bubbleRef}
        className={styles.bubble}
        hidden={!open}
        style={{ transform: `translateX(${shift}px)` }}
      >
        {children}
      </div>
    </span>
  );
}
