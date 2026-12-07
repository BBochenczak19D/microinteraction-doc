import { ArrowTopRightOnSquareIcon, ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/20/solid";
import { useState } from "react";
import { googleReviewsUi, homeReviewsUi as ui } from "@/content/google-reviews.de";
import { useGoogleRating } from "@/lib/useGoogleRating";
import { GoogleG } from "./GoogleG";
import { ReviewCard, Stars } from "./HomeReviews";
import styles from "./SideReviews.module.css";

/**
 * Opinie z Google w bocznym panelu podstron (np. /motorrad), DO WERYFIKACJI — ten sam schemat co sekcja na stronie
 * głównej, tylko węższy: ciemny pasek z oceną (tło jak karta CTA), pod nim jedna opinia naraz ze strzałkami
 * i licznikiem oraz link do wszystkich opinii.
 * Dane z useGoogleRating — stałe, a z kluczem Google Places API na Vercelu z Google. Bez nagłówka <h*> — struktura bez zmian.
 */
export function SideReviews() {
  const g = useGoogleRating();
  const [i, setI] = useState(0);
  const n = g.reviews.length;
  const r = g.reviews[Math.min(i, n - 1)];

  return (
    <div className={styles.root}>
      <a href={g.href} className={`${styles.score} on-dark`} aria-label={googleReviewsUi.ratingLabel(g.rating) + ", " + ui.fromCount(g.count)}>
        <span className={styles.g} aria-hidden="true">
          <GoogleG size={24} />
        </span>
        <span className={styles.scoreBody} aria-hidden="true">
          <span className={styles.scoreLine}>
            <span className={styles.value}>{g.rating}</span>
            <span className={styles.of}>{ui.scoreOf}</span>
            <Stars value={g.ratingValue} size={18} />
          </span>
          <span className={styles.count}>{ui.fromCount(g.count)}</span>
        </span>
      </a>

      {r && (
        <div className={styles.slide} aria-live="polite">
          {/* key: nowa opinia = krótkie pojawienie się */}
          <div key={r.author} className={styles.fade}>
            <ReviewCard r={r} href={g.href} />
          </div>
        </div>
      )}

      <div className={styles.controls}>
        <button type="button" className={styles.arrow} aria-label={ui.prev} disabled={i === 0} onClick={() => setI((v) => v - 1)}>
          <ChevronLeftIcon aria-hidden="true" width={20} height={20} />
        </button>
        <span className={styles.counter} aria-hidden="true">
          {i + 1} / {n}
        </span>
        <button type="button" className={styles.arrow} aria-label={ui.next} disabled={i >= n - 1} onClick={() => setI((v) => v + 1)}>
          <ChevronRightIcon aria-hidden="true" width={20} height={20} />
        </button>
        <a href={g.href} className={styles.all}>
          {googleReviewsUi.all}
          <ArrowTopRightOnSquareIcon aria-hidden="true" width={14} height={14} />
        </a>
      </div>

    </div>
  );
}
