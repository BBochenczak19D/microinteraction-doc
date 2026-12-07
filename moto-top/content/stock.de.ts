// Oferty do sekcji „EINIGE MOTORRÄDER AUS UNSEREM AKTUELLEN BESTAND” — 4 ogłoszenia Moto-Top
// z https://www.kleinanzeigen.de/pro/moto-top (pobrane 2026-11-30). Tytuły, ceny i dane techniczne 1:1
// z ogłoszeń (moc w PS — tak podaje Kleinanzeigen). Zdjęcia: public/images/stock/ (pierwsze zdjęcie ogłoszenia, 800×600).
// Karty prowadzą do podstron ofert /motorrad/[id] (content/motorrad-offers.de.ts).
// Dane są statyczne — przy prawdziwym wdrożeniu powinny przyjść z API / feedu ogłoszeń.

export type StockOffer = {
  title: string;
  price: string;
  href: string;
  img: string;
  km: string;
  /** Erstzulassung w formacie jak na starym moto-top.de: RRRR/MM */
  ez: string;
  power: string;
  displacement: string;
};

export const stock: StockOffer[] = [
  {
    title: "Ducati Multistrada S 1200 Service und Reifen neu",
    price: "6.990 € VB",
    href: "/motorrad/ducati-multistrada-s-1200-service-und-reifen-neu-3576962792",
    img: "/images/stock/ducati-multistrada-s-1200.jpg",
    km: "31.716 km",
    ez: "2013/03",
    power: "150 PS",
    displacement: "1.198 ccm",
  },
  {
    title: "Harley Davidson Dyna Street Bob | Kess-Tech | Thunderbike| 5HD1",
    price: "8.990 € VB",
    href: "/motorrad/harley-davidson-dyna-street-bob-kess-tech-thunderbike-5hd1-3576852766",
    img: "/images/stock/harley-dyna-street-bob.jpg",
    km: "31.085 km",
    ez: "2006/06",
    power: "73 PS",
    displacement: "1.449 ccm",
  },
  {
    title: "Indian Scout classic  limited + TECH | 1250 | Service neu",
    price: "11.990 € VB",
    href: "/motorrad/indian-scout-classic-limited-tech-1250-service-neu-3574263406",
    img: "/images/stock/indian-scout-classic.jpg",
    km: "11.800 km",
    ez: "2024/07",
    power: "107 PS",
    displacement: "1.250 ccm",
  },
  {
    title: "BMW K1600B | nur 18044km  | Voll",
    price: "10.750 €",
    href: "/motorrad/bmw-k1600b-nur-18044km-voll-3573484409",
    img: "/images/stock/bmw-k1600b.jpg",
    km: "18.044 km",
    ez: "2019/02",
    power: "160 PS",
    displacement: "1.649 ccm",
  },
];

// DO WERYFIKACJI — przycisk na karcie oferty na stronie głównej (nowy tekst)
export const stockUi = { toOffer: "Zum Angebot" } as const;
