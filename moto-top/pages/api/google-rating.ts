import type { NextApiRequest, NextApiResponse } from "next";

/**
 * Ocena, liczba opinii i do 5 opinii z Google Places API (New) — „Place Details”.
 * Klucz i ID miejsca tylko po stronie serwera (zmienne środowiskowe na Vercelu, nigdy w kodzie ani w przeglądarce):
 *   GOOGLE_PLACES_API_KEY — klucz z Google Cloud (włączone „Places API (New)”, ograniczony do tego API)
 *   GOOGLE_PLACE_ID       — ID miejsca Moto-Top Motorrad Ankauf (Helmstedt)
 * Bez nich (albo gdy Google nie odpowie) zwraca { source: "static" } i strona pokazuje dane z content/google-reviews.de.ts.
 * Odpowiedź trzyma CDN Vercela przez godzinę (CACHE_SECONDS) — długość przechowywania sprawdzić z warunkami Google Maps Platform.
 */

export type LiveReview = {
  author: string;
  authorUri?: string;
  photo?: string;
  stars: number;
  when: string;
  text: string;
};

export type GoogleRatingResponse =
  | { source: "static" }
  | { source: "google"; ratingValue: number; countValue: number; reviews: LiveReview[] };

const CACHE_SECONDS = 3600;
const FIELDS = "rating,userRatingCount,reviews";

type PlacesReview = {
  rating?: number;
  relativePublishTimeDescription?: string;
  text?: { text?: string };
  originalText?: { text?: string };
  authorAttribution?: { displayName?: string; uri?: string; photoUri?: string };
};

export default async function handler(_req: NextApiRequest, res: NextApiResponse<GoogleRatingResponse>) {
  const key = process.env.GOOGLE_PLACES_API_KEY;
  const placeId = process.env.GOOGLE_PLACE_ID;

  if (!key || !placeId) {
    res.setHeader("Cache-Control", `public, s-maxage=${CACHE_SECONDS}`);
    return res.status(200).json({ source: "static" });
  }

  try {
    const r = await fetch(`https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}?languageCode=de`, {
      headers: { "X-Goog-Api-Key": key, "X-Goog-FieldMask": FIELDS },
    });
    if (!r.ok) throw new Error(`Places API ${r.status}`);
    const place = (await r.json()) as { rating?: number; userRatingCount?: number; reviews?: PlacesReview[] };
    if (typeof place.rating !== "number" || typeof place.userRatingCount !== "number") throw new Error("Places API: brak oceny");

    const reviews: LiveReview[] = (place.reviews ?? [])
      .map((rv) => ({
        author: rv.authorAttribution?.displayName ?? "",
        authorUri: rv.authorAttribution?.uri,
        photo: rv.authorAttribution?.photoUri,
        stars: rv.rating ?? 0,
        when: rv.relativePublishTimeDescription ?? "",
        // Tekst w oryginale (bez tłumaczenia Google), jak na wizytówce
        text: rv.originalText?.text ?? rv.text?.text ?? "",
      }))
      .filter((rv) => rv.author && rv.text);

    res.setHeader("Cache-Control", `public, s-maxage=${CACHE_SECONDS}, stale-while-revalidate=${CACHE_SECONDS * 24}`);
    return res.status(200).json({ source: "google", ratingValue: place.rating, countValue: place.userRatingCount, reviews });
  } catch (e) {
    console.error("[google-rating]", e instanceof Error ? e.message : e);
    // Krótko w CDN, żeby po chwilowym błędzie Google szybko spróbować znowu
    res.setHeader("Cache-Control", "public, s-maxage=300");
    return res.status(200).json({ source: "static" });
  }
}
