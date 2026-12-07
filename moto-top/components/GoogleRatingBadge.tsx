import { ArrowTopRightOnSquareIcon, StarIcon } from "@heroicons/react/20/solid";
import { footerRatingUi as ui, googleReviewsUi } from "@/content/google-reviews.de";
import { useGoogleRating } from "@/lib/useGoogleRating";
import { GoogleG } from "./GoogleG";
import styles from "./GoogleRatingBadge.module.css";

/**
 * Plakietka z oceną Google (stopka, pod „Ihre Vorteile”), DO WERYFIKACJI: „G”, „Google-Bewertung”, 4,9 i gwiazdki,
 * link „135 Rezensionen ansehen” do wizytówki. Dane z useGoogleRating — stałe, a z kluczem Places API na Vercelu z Google.
 * Cała plakietka jest jednym linkiem.
 */
export function GoogleRatingBadge({ className }: { className?: string }) {
  const g = useGoogleRating();
  const stars = Math.round(g.ratingValue);
  return (
    <a href={g.href} className={[styles.badge, className].filter(Boolean).join(" ")} aria-label={ui.linkLabel(g.rating, g.count)}>
      <span className={styles.g} aria-hidden="true">
        <GoogleG size={26} />
      </span>
      <span className={styles.body} aria-hidden="true">
        <span className={styles.label}>{ui.label}</span>
        <span className={styles.scoreLine}>
          <span className={styles.rating}>{g.rating}</span>
          <span className={styles.stars} title={googleReviewsUi.stars(stars)}>
            {[1, 2, 3, 4, 5].map((n) => (
              <StarIcon key={n} width={18} height={18} data-off={n > stars || undefined} />
            ))}
          </span>
        </span>
        <span className={styles.count}>
          {ui.link(g.count)}
          <ArrowTopRightOnSquareIcon width={14} height={14} />
        </span>
      </span>
    </a>
  );
}
