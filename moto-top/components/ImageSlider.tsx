import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline";
import { a11y } from "@/content/a11y.de";
import styles from "./ImageSlider.module.css";

type Img = { src: string; alt: string; width?: number; height?: number };

/**
 * Slider zdjęć na podstronach (jak na produkcji: jedno zdjęcie, kropki na dole). Wszystkie zdjęcia są w DOM
 * z alt z produkcji — widoczne tylko aktywne (przenikanie). Kropki, strzałki, ←/→ w sliderze i przesunięcie palcem.
 * Bez automatycznego przewijania (WCAG 2.2.2 — nic nie rusza się samo).
 */
export function ImageSlider({ images, className }: { images: Img[]; className?: string }) {
  const [i, setI] = useState(0);
  const start = useRef<number | null>(null);
  const n = images.length;
  const go = (to: number) => setI(((to % n) + n) % n);

  function onKeyDown(e: KeyboardEvent) {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(i - 1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      go(i + 1);
    }
  }

  function onPointerDown(e: PointerEvent) {
    start.current = e.clientX;
  }

  function onPointerUp(e: PointerEvent) {
    if (start.current === null) return;
    const dx = e.clientX - start.current;
    start.current = null;
    if (Math.abs(dx) > 40) go(dx < 0 ? i + 1 : i - 1);
  }

  return (
    <section
      className={[styles.slider, className].filter(Boolean).join(" ")}
      aria-roledescription="carousel"
      aria-label={a11y.slider}
      onKeyDown={onKeyDown}
    >
      <div className={styles.stage} onPointerDown={onPointerDown} onPointerUp={onPointerUp}>
        {images.map((img, k) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={img.src}
            src={img.src}
            alt={img.alt}
            width={img.width ?? 800}
            height={img.height ?? 430}
            loading={k === 0 ? "eager" : "lazy"}
            className={`${styles.slide} ${k === i ? styles.active : ""}`}
            aria-hidden={k === i ? undefined : true}
            draggable={false}
          />
        ))}

        {n > 1 && (
          <>
            <button type="button" className={`${styles.nav} ${styles.prev}`} aria-label={a11y.prevPhoto} onClick={() => go(i - 1)}>
              <ChevronLeftIcon aria-hidden="true" width={24} height={24} />
            </button>
            <button type="button" className={`${styles.nav} ${styles.next}`} aria-label={a11y.nextPhoto} onClick={() => go(i + 1)}>
              <ChevronRightIcon aria-hidden="true" width={24} height={24} />
            </button>
            <div className={styles.dots}>
              {images.map((img, k) => (
                <button
                  key={img.src}
                  type="button"
                  className={styles.dot}
                  aria-label={a11y.slide(k + 1, n)}
                  aria-current={k === i ? "true" : undefined}
                  onClick={() => go(k)}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
