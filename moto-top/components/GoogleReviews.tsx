import { googleReviews, googleReviewsUi as ui } from "@/content/google-reviews.de";
import { useGoogleRating } from "@/lib/useGoogleRating";
import { ReviewCard, ScoreCard } from "./HomeReviews";
import styles from "./GoogleReviews.module.css";

/**
 * Opinie z Google na /unsere-referenzen — ten sam design co na stronie głównej (DO WERYFIKACJI): duża ciemna karta
 * „4,9 von 5” z przyciskiem do Google, pod nią wszystkie opinie jako karty (2 kolumny od 640 px).
 * Ocena i liczba z useGoogleRating (z Google, gdy na Vercelu jest klucz);
 * lista zostaje pełna, ręczna — Google Places API daje tylko 5 opinii.
 */
export function GoogleReviews({ className }: { className?: string }) {
  const g = useGoogleRating();
  return (
    <section className={[styles.root, className].filter(Boolean).join(" ")} aria-labelledby="google-reviews-title">
      {/* <p>, nie nagłówek — układ nagłówków podstrony zostaje jak na produkcji */}
      <p id="google-reviews-title" className={styles.title}>
        {ui.title}
      </p>
      <ScoreCard wide />
      <ul role="list" className={styles.list}>
        {googleReviews.map((r) => (
          <li key={r.author}>
            <ReviewCard r={r} href={g.href} />
          </li>
        ))}
      </ul>
    </section>
  );
}
