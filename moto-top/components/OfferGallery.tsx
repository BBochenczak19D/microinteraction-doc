import { useRef, useState, type KeyboardEvent } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline";
import { a11y } from "@/content/a11y.de";
import styles from "@/styles/Offer.module.css";

type Photo = { src: string; width: number; height: number };

/**
 * Galeria oferty: duże zdjęcie (4:3, pionowe zdjęcia mieszczą się w całości na ciemnym tle), strzałki
 * i licznik, pod spodem pasek miniatur. Strzałki ←/→ działają, gdy fokus jest w galerii.
 * Alt jak na produkcji: „Hauptbild bild N <nazwa>” dla dużego zdjęcia, „Bild N <nazwa>” dla miniatur.
 */
export function OfferGallery({ photos, name }: { photos: Photo[]; name: string }) {
  const [i, setI] = useState(0);
  const thumbs = useRef<(HTMLButtonElement | null)[]>([]);
  const last = photos.length - 1;

  function go(to: number) {
    const n = to < 0 ? last : to > last ? 0 : to;
    setI(n);
    thumbs.current[n]?.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "smooth" });
  }

  function onKeyDown(e: KeyboardEvent) {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(i - 1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      go(i + 1);
    }
  }

  const photo = photos[i];

  return (
    <section className={styles.gallery} aria-label={a11y.gallery} onKeyDown={onKeyDown}>
      <div className={styles.stage}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          key={photo.src}
          src={photo.src}
          alt={`Hauptbild bild ${i + 1} ${name}`}
          width={photo.width}
          height={photo.height}
          className={styles.stageImg}
        />
        <button type="button" className={`${styles.nav} ${styles.prev}`} aria-label={a11y.prevPhoto} onClick={() => go(i - 1)}>
          <ChevronLeftIcon aria-hidden="true" width={24} height={24} />
        </button>
        <button type="button" className={`${styles.nav} ${styles.next}`} aria-label={a11y.nextPhoto} onClick={() => go(i + 1)}>
          <ChevronRightIcon aria-hidden="true" width={24} height={24} />
        </button>
        <span className={styles.counter} aria-live="polite">
          {i + 1} / {photos.length}
        </span>
      </div>

      <ul role="list" className={styles.thumbs}>
        {photos.map((p, n) => (
          <li key={p.src}>
            <button
              type="button"
              ref={(el) => {
                thumbs.current[n] = el;
              }}
              className={styles.thumb}
              aria-current={n === i ? "true" : undefined}
              onClick={() => go(n)}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.src} alt={`Bild ${n + 1} ${name}`} width={p.width} height={p.height} loading="lazy" />
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
