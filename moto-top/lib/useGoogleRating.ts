import { useEffect, useState } from "react";
import { formatCount, formatRating, googleRating, googleReviews, type GoogleReview } from "@/content/google-reviews.de";
import type { GoogleRatingResponse } from "@/pages/api/google-rating";

export type GoogleRatingData = {
  /** "google" — z Google Places API; "static" — przepisane ręcznie (content/google-reviews.de.ts) */
  source: "google" | "static";
  ratingValue: number;
  /** „4,9” */
  rating: string;
  /** „135 Rezensionen” */
  count: string;
  /** Link do opinii na wizytówce Google */
  href: string;
  reviews: GoogleReview[];
};

const fallback: GoogleRatingData = {
  source: "static",
  ratingValue: googleRating.ratingValue,
  rating: googleRating.rating,
  count: googleRating.count,
  href: googleRating.href,
  reviews: googleReviews,
};

// Jedno zapytanie na wizytę, wspólne dla hero, sekcji opinii i stopki
let request: Promise<GoogleRatingData | null> | null = null;

function load() {
  request ??= fetch("/api/google-rating")
    .then((r) => (r.ok ? (r.json() as Promise<GoogleRatingResponse>) : null))
    .then((d) =>
      d && d.source === "google"
        ? {
            source: "google" as const,
            ratingValue: d.ratingValue,
            rating: formatRating(d.ratingValue),
            count: formatCount(d.countValue),
            href: googleRating.href,
            // Google zwraca do 5 opinii; gdy nie zwróci żadnej, zostają nasze
            reviews: d.reviews.length ? d.reviews : googleReviews,
          }
        : null,
    )
    .catch(() => null);
  return request;
}

/**
 * Ocena i opinie z Google. Pierwszy render (także na serwerze) pokazuje dane stałe, potem — jeśli na Vercelu jest klucz
 * Google Places API — podmienia je na aktualne z /api/google-rating. Bez klucza nic się nie zmienia.
 */
export function useGoogleRating(): GoogleRatingData {
  const [data, setData] = useState<GoogleRatingData>(fallback);

  useEffect(() => {
    let active = true;
    load().then((live) => {
      if (active && live) setData(live);
    });
    return () => {
      active = false;
    };
  }, []);

  return data;
}
