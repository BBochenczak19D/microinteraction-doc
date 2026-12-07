// Opinie Moto-Top Motorrad Ankauf z Google (wizytówka Weinbergstraße 13A, Helmstedt), stan 2026-11-30.
// Źródło: widok „Rezensionen” w wyszukiwarce Google (bez logowania). Teksty 1:1 — bez poprawiania literówek.
// Wybrane tylko opinie z Google, 5/5, głównie o skupie motocykli. Część Google pokazuje bez logowania tylko
// we fragmencie — wtedy `excerpt: true` i tekst kończy się „…” (pełna treść jest na Google).
// Daty względne („vor 2 Monaten”) jak na Google w dniu pobrania — przy wdrożeniu dane powinny przyjść z Google Places API.
// Teksty interfejsu oznaczone DO WERYFIKACJI w `googleReviewsUi`.

// Stałe dane (stan 2026-11-30) — używane, dopóki na Vercelu nie ma klucza Google Places API
// (wtedy ocenę, liczbę i do 5 opinii podaje /api/google-rating, zob. lib/useGoogleRating.ts).
export const googleRating = {
  rating: "4,9",
  ratingValue: 4.9,
  countValue: 135,
  count: "135 Rezensionen",
  href: "https://www.google.com/maps/place/Moto-Top+Motorrad+Ankauf/@52.235663,11.0047265,17z/data=!4m8!3m7!1s0x47af80f88d8a7b37:0x4f0204d056a3b5e3!8m2!3d52.235663!4d11.0047265!9m1!1b1?hl=de",
} as const;

// DO WERYFIKACJI — nowe teksty interfejsu
export const googleReviewsUi = {
  title: "Google-Rezensionen",
  all: "Alle Rezensionen auf Google",
  stars: (n: number) => `${n} von 5 Sternen`,
  ratingLabel: (r: string) => `Bewertung ${r} von 5`,
} as const;

/** Liczby po niemiecku: 4,9 i 1.234 */
export const formatRating = (v: number) => v.toLocaleString("de-DE", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
export const formatCount = (n: number) => `${n.toLocaleString("de-DE")} Rezensionen`;

/** photo i authorUri są tylko przy danych z Google Places API (zdjęcie i profil autora — Google wymaga ich pokazania) */
export type GoogleReview = {
  author: string;
  stars: number;
  when: string;
  text: string;
  excerpt?: boolean;
  photo?: string;
  authorUri?: string;
};

export const googleReviews: GoogleReview[] = [
  { author: "Björn Eggestein", stars: 5, when: "vor 2 Monaten", text: "Seriös, fair und schnell war mein Eindruck\nAlles top" },
  {
    author: "Camping Vanlife Camplife24 (CampLife24)",
    stars: 5,
    when: "vor 7 Monaten",
    text: "Sehr zuverlässig! Klasse…genauso macht der Motorradkauf nicht nur „Freude beim Fahren“! Vielen lieben Dank….von mir auf jeden Fall eine 100% Weiterempfehlung!",
  },
  {
    author: "Thomas Kusch",
    stars: 5,
    when: "vor 11 Monaten",
    text: "Unkomplizierter, guter und schneller Service. Der Kontakt ist kurz und bündig,der Ablauf war reibungslos und pünktlich. Sehr zu empfehlen!",
  },
  {
    author: "Michael Preusse",
    stars: 5,
    when: "vor 2 Jahren",
    text: "Habe dort eine R1200RS erstanden. Preis und Service war unschlagbar. Motorrad praktisch im Neuzustand. Lieferung war schnell und gut. Danke an das Team dort.",
  },
  {
    author: "Tom",
    stars: 5,
    when: "vor 3 Jahren",
    text: "Kann MotoTop nur empfehlen.\nHabe meine Honda zum Verkauf angeboten und in kurzer Zeit ein Angebot erhalten. …",
    excerpt: true,
  },
  {
    author: "Manuel Fischer",
    stars: 5,
    when: "vor 4 Jahren",
    text: "Ich haben meine Indian zum Verkauf angeboten. Ich musste gar nicht lange warten und habe ein faires Angebot bekommen. Ein paar Tage später wurde meine Indian …",
    excerpt: true,
  },
  {
    author: "Martin Damköhler",
    stars: 5,
    when: "vor 4 Jahren",
    text: "Habe bei Moto-Top mein Motorrad abgegeben und ein neues mitgenommen. Super nette Leute,alles hat schnell und unkompliziert funktioniert.\nIch kann den Händler nur empfehlen 👍🏻",
  },
  {
    author: "Ines Rhau",
    stars: 5,
    when: "vor 7 Jahren",
    text: "Motorrad zum Verkauf angeboten, sehr schnell ein gutes Angebot bekommen. Habe das Angebot ein paar Tage später angenommen und die Verkaufsabwicklung in Gang …",
    excerpt: true,
  },
  {
    author: "Piotr Galas",
    stars: 5,
    when: "vor 10 Jahren",
    text: "Ich habe mein Fahrzeug bei mehreren Ankäufern eingestellt. Einige haben nicht einmal geantwortet. Von den Jungs von Moto-Top habe ich am nächsten Tag ein …",
    excerpt: true,
  },
];

// DO WERYFIKACJI — social proof pod nagłówkiem hero na stronie głównej (nowe teksty interfejsu).
// Cytaty to fragmenty opinii powyżej, 1:1 (bez zmian w słowach); nazwisko skrócone do inicjału.
export const heroProofUi = {
  summary: (rating: string) => `${rating} von 5`,
  count: (count: string) => `${count} auf Google`,
  linkLabel: (rating: string, count: string) => `Bewertung ${rating} von 5 – ${count} auf Google ansehen`,
  showQuote: (who: string) => `Zitat von ${who} anzeigen`,
  pause: "Zitate anhalten",
  play: "Zitate abspielen",
  quotesLabel: "Stimmen unserer Kunden",
} as const;

export const heroProofQuotes = [
  { who: "Björn E.", initial: "B", text: "Seriös, fair und schnell" },
  { who: "Manuel F.", initial: "M", text: "Ich musste gar nicht lange warten und habe ein faires Angebot bekommen." },
  { who: "Ines R.", initial: "I", text: "Motorrad zum Verkauf angeboten, sehr schnell ein gutes Angebot bekommen." },
  // Na telefonie tylko 3 pierwsze osoby (HeroProof limit={3})
  { who: "Thomas K.", initial: "T", text: "Unkomplizierter, guter und schneller Service." },
] as const;

// DO WERYFIKACJI — sekcja opinii na stronie głównej (pod zakładkami): duża ocena + przewijane karty ze strzałkami.
// `note` (informacja o pochodzeniu opinii, UWG § 5b ust. 3) — usunięta ze strony na prośbę zespołu 2026-12-03; tekst zostaje tu,
// gdyby prawnik uznał, że jest wymagany.
export const homeReviewsUi = {
  title: "Das sagen unsere Kunden",
  prev: "Vorherige Bewertungen",
  next: "Nächste Bewertungen",
  onGoogle: "Auf Google ansehen",
  readOnGoogle: "Weiterlesen auf Google",
  listLabel: "Google-Rezensionen",
  scoreOf: "von 5",
  fromCount: (count: string) => `aus ${count} auf Google`,
  note:
    "Die Bewertungen stammen aus unserem Google-Unternehmensprofil und werden unverändert angezeigt. Wir prüfen nicht, ob die Verfasser unsere Leistungen tatsächlich genutzt haben.",
} as const;

// DO WERYFIKACJI — plakietka z oceną Google w stopce (pod „Ihre Vorteile”)
export const footerRatingUi = {
  label: "Google-Bewertung",
  link: (count: string) => `${count} ansehen`,
  linkLabel: (rating: string, count: string) => `Google-Bewertung ${rating} von 5 – ${count} auf Google ansehen`,
} as const;
