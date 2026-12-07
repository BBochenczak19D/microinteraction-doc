import { PauseIcon, PlayIcon, StarIcon } from "@heroicons/react/20/solid";
import { useEffect, useState } from "react";
import { heroProofQuotes, heroProofUi as ui } from "@/content/google-reviews.de";
import { useGoogleRating } from "@/lib/useGoogleRating";
import { GoogleG } from "./GoogleG";
import styles from "./HeroProof.module.css";

const INTERVAL_MS = 5000;

/**
 * Social proof pod nagłówkiem hero (DO WERYFIKACJI): awatary (inicjały) klientów, których cytaty się zmieniają,
 * znak Google, gwiazdki i 4,9 / 135 Rezensionen z linkiem do wizytówki — dane jak w `google-reviews.de.ts`.
 * Pod spodem krótki cytat z prawdziwej opinii; co 5 s następny, a awatar jego autora podskakuje i dostaje pomarańczową obwódkę.
 * Klik w awatar pokazuje jego cytat i zatrzymuje zmianę. Najechanie lub fokus też wstrzymuje; przycisk pauzy (WCAG 2.2.2).
 * Przy „ograniczonym ruchu” cytaty stoją od początku. Wszystkie cytaty leżą w jednej komórce siatki,
 * więc wysokość nie skacze przy zmianie. Kolory i wyrównanie z kontekstu hero (zmienne --proof-*).
 */
/** limit — ile osób (awatar + cytat) pokazać; na telefonie 3 */
export function HeroProof({ limit = heroProofQuotes.length }: { limit?: number }) {
  const quotes = heroProofQuotes.slice(0, limit);
  // Ocena i liczba opinii — z Google, gdy na Vercelu jest klucz Places API; cytaty zostają wybrane przez nas
  const g = useGoogleRating();
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hold, setHold] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false);
  }, []);

  useEffect(() => {
    if (!playing || hold) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % quotes.length), INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [playing, hold, quotes.length]);

  return (
    <div
      className={styles.proof}
      onMouseEnter={() => setHold(true)}
      onMouseLeave={() => setHold(false)}
      onFocus={() => setHold(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setHold(false);
      }}
    >
      <div className={styles.top}>
        <ul role="list" className={styles.avatars}>
          {quotes.map((q, i) => (
            <li key={q.who}>
              <button
                type="button"
                className={`${styles.avatar} ${styles[`a${i}`]}`}
                aria-label={ui.showQuote(q.who)}
                aria-current={i === index ? "true" : undefined}
                onClick={() => {
                  setIndex(i);
                  setPlaying(false);
                }}
              >
                <span aria-hidden="true">{q.initial}</span>
              </button>
            </li>
          ))}
          <li className={styles.gBadge} aria-hidden="true">
            <GoogleG />
          </li>
        </ul>

        <a href={g.href} className={styles.score} aria-label={ui.linkLabel(g.rating, g.count)}>
          <span className={styles.scoreLine}>
            <span className={styles.stars} aria-hidden="true">
              {[1, 2, 3, 4, 5].map((n) => (
                <StarIcon key={n} width={16} height={16} />
              ))}
            </span>
            <span className={styles.rating}>{ui.summary(g.rating)}</span>
          </span>
          <span className={styles.count}>{ui.count(g.count)}</span>
        </a>
      </div>

      {/* Wszystkie cytaty w jednej komórce siatki; pauza w linii zaraz po podpisie (tylko w bieżącym — reszta jest ukryta) */}
      <div className={styles.quotes} role="group" aria-label={ui.quotesLabel} aria-live={playing && !hold ? "off" : "polite"}>
        {quotes.map((q, i) => (
          <div key={q.who} className={styles.item} data-active={i === index || undefined} aria-hidden={i !== index}>
            <blockquote className={styles.quote}>
              <p>
                „{q.text}“ <span className={styles.who}>— {q.who}</span>
              </p>
            </blockquote>{" "}
            <button
              type="button"
              className={styles.pause}
              aria-label={playing ? ui.pause : ui.play}
              onClick={() => setPlaying((p) => !p)}
            >
              {playing ? <PauseIcon width={14} height={14} aria-hidden="true" /> : <PlayIcon width={14} height={14} aria-hidden="true" />}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
