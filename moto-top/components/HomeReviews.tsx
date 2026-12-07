import { ArrowTopRightOnSquareIcon, ChevronLeftIcon, ChevronRightIcon, StarIcon } from "@heroicons/react/20/solid";
import { useEffect, useRef, useState } from "react";
import { homeReviewsUi as ui, googleReviewsUi, type GoogleReview } from "@/content/google-reviews.de";
import { useGoogleRating } from "@/lib/useGoogleRating";
import { GoogleG } from "./GoogleG";
import styles from "./HomeReviews.module.css";

/**
 * Opinie z Google na stronie głównej (własna sekcja zaraz pod zakładkami), DO WERYFIKACJI: duża ocena 4,9 w ciemnej karcie z przyciskiem
 * do wszystkich opinii, obok przewijany rząd kart (3 widoczne na desktopie, 2 na tablecie, 1 z kawałkiem następnej
 * na telefonie) ze strzałkami w lewo i w prawo. Karty jak na Google: kolorowe kółko z inicjałem, imię i nazwisko,
 * gwiazdki, data, „G”, tekst 1:1 i link do Google.
 * Dane: `content/google-reviews.de.ts` (ręcznie z Google, stan 2026-11-30; w produkcji z Google Places API).
 * Tytuł sekcji to <p> — struktura nagłówków strony bez zmian.
 */
export function HomeReviews() {
  const { ref, edge, go } = useScroller();
  const g = useGoogleRating();

  return (
    <div className={styles.root}>
      <div className={styles.head}>
        <p className={styles.title}>{ui.title}</p>
        <div className={styles.arrows}>
          <button type="button" className={styles.arrow} aria-label={ui.prev} disabled={edge.start} onClick={() => go(-1)}>
            <ChevronLeftIcon aria-hidden="true" width={22} height={22} />
          </button>
          <button type="button" className={styles.arrow} aria-label={ui.next} disabled={edge.end} onClick={() => go(1)}>
            <ChevronRightIcon aria-hidden="true" width={22} height={22} />
          </button>
        </div>
      </div>

      <div className={styles.grid}>
        <ScoreCard />

        <ul ref={ref} role="list" className={styles.track} aria-label={ui.listLabel} tabIndex={0}>
          {g.reviews.map((r) => (
            <li key={r.author}>
              <ReviewCard r={r} href={g.href} />
            </li>
          ))}
        </ul>
      </div>

    </div>
  );
}

/**
 * Duża ciemna karta z oceną (tło --dark jak karta CTA): „G”, 4,9 von 5, gwiazdki, liczba opinii i przycisk do Google.
 * wide — wersja pozioma (np. /unsere-referenzen): ocena po lewej, przycisk po prawej.
 */
export function ScoreCard({ wide = false }: { wide?: boolean }) {
  const g = useGoogleRating();
  return (
    <div className={`${styles.scoreCard} ${wide ? styles.scoreCardWide : ""} on-dark`}>
      <span className={styles.scoreG}>
        <GoogleG size={28} />
      </span>
      <div className={styles.scoreMain}>
        <p className={styles.scoreValue}>
          <span aria-label={googleReviewsUi.ratingLabel(g.rating)}>{g.rating}</span>
          <span className={styles.scoreOf} aria-hidden="true">
            {ui.scoreOf}
          </span>
        </p>
        <Stars value={g.ratingValue} size={26} />
        <p className={styles.scoreCount}>{ui.fromCount(g.count)}</p>
      </div>
      <a href={g.href} className={styles.scoreButton}>
        {googleReviewsUi.all}
        <ArrowTopRightOnSquareIcon aria-hidden="true" width={16} height={16} />
      </a>
    </div>
  );
}

/** Kolor kółka z inicjałem jak domyślne awatary Google; stały dla danej osoby. Każdy z białym tekstem ma kontrast ≥ 4,5:1 */
const AVATAR_COLORS = ["#3949ab", "#00796b", "#c2185b", "#6a1b9a", "#5d4037", "#455a64", "#2e7d32", "#ad1457"];

function avatarColor(name: string) {
  let h = 0;
  for (const ch of name) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return AVATAR_COLORS[h % AVATAR_COLORS.length];
}

export function Stars({ value, size = 16 }: { value: number; size?: number }) {
  return (
    <span className={styles.stars} role="img" aria-label={googleReviewsUi.stars(Math.round(value))}>
      {[1, 2, 3, 4, 5].map((n) => (
        <StarIcon key={n} aria-hidden="true" width={size} height={size} data-off={n > Math.round(value) || undefined} />
      ))}
    </span>
  );
}

/** Z Google Places API przychodzą zdjęcie i link do profilu autora — Google wymaga ich pokazania; bez nich kółko z inicjałem */
export function ReviewCard({ r, href }: { r: GoogleReview; href: string }) {
  return (
    <figure className={styles.card}>
      <figcaption className={styles.cardHead}>
        {r.photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img className={styles.avatar} src={r.photo} alt="" width={40} height={40} referrerPolicy="no-referrer" />
        ) : (
          <span className={styles.avatar} style={{ background: avatarColor(r.author) }} aria-hidden="true">
            {r.author.trim().charAt(0).toUpperCase()}
          </span>
        )}
        <span className={styles.who}>
          {r.authorUri ? (
            <a className={`${styles.name} ${styles.nameLink}`} href={r.authorUri}>
              {r.author}
            </a>
          ) : (
            <span className={styles.name}>{r.author}</span>
          )}
          <span className={styles.meta}>
            <Stars value={r.stars} size={14} />
            <span>{r.when}</span>
          </span>
        </span>
        <span className={styles.cardG} title="Google">
          <GoogleG size={18} />
        </span>
      </figcaption>
      <blockquote className={styles.cardText}>
        <p>{r.text}</p>
      </blockquote>
      <a href={href} className={styles.cardLink}>
        {r.excerpt ? ui.readOnGoogle : ui.onGoogle}
        <ArrowTopRightOnSquareIcon aria-hidden="true" width={14} height={14} />
      </a>
    </figure>
  );
}

/** Przewijany rząd kart (scroll-snap) ze strzałkami: krok = szerokość jednej karty; strzałka wyłączona na końcu */
function useScroller() {
  const ref = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () =>
      setEdge({ start: el.scrollLeft <= 4, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 });
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  function go(dir: 1 | -1) {
    const el = ref.current;
    if (!el) return;
    const card = el.firstElementChild as HTMLElement | null;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    const step = card ? card.getBoundingClientRect().width + gap : el.clientWidth;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * step, behavior: reduce ? "auto" : "smooth" });
  }

  return { ref, edge, go };
}
