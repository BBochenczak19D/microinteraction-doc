// Podstrona oferty /motorrad/[id] — Peugeot: treść 1:1 z produkcji (moto-top.de/motorrad/<id>, __NEXT_DATA__:
// pageProps.motorcycleData + przestrzeń nazw „singleMotocycle”), pobrane 2026-11-30.
// Nie poprawiaj literówek ani formatu (np. cena „2690.0 EUR”, zepsuty link do Kleinanzeigen w opisie) — patrz README.
// Zdjęcia: public/images/motorrad/<folder>/01..NN.jpg (oryginały 640×480 z S3 produkcji, kolejność jak na stronie).

export const singleMotorcycle = {
  "page_title": " | Moto-Top Motorradankauf",
  "meta_description": "Motorrad An & Verkauf seit 2007 - ",
  "gross_price": "MwSt. nicht ausweisbar",
  "brand_and_model": "Marke, Modell:",
  "first_registration": "Erstzulassung:",
  "total_mileage": "Laufleistung:",
  "capacity": "Hubraum:",
  "drive_type": "Antriebsart:",
  "next_hu": "nächste HU:",
  "previous_owners": "Anzahl der Fahrzeughalter:",
  "info": "Informationen",
  "contact": "Kontakt!",
  "contact_us": "Verkäufer zu diesem Fahrzeug kontaktieren:",
  "phone_2": "+49 1573 5718828",
  "address": "Weinbergstr. 13a 38350 Helmstedt",
  "email": "verkauf@moto-top.de",
  "breadcrumb_home": "MOTO-TOP - Motorrad ankauf",
} as const;

export type MotorcycleOffer = {
  id: string;
  name: string;
  price: string;
  first_registration: string;
  total_mileage: string;
  capacity: string;
  drive_type: string;
  next_hu: string;
  previous_owners: string;
  /** Lista /motorrad (pageProps.motorcycles): cena bez części dziesiętnej i moc w KW, jak w karcie na produkcji */
  list_price: string;
  power: string;
  /** Opis jako HTML 1:1 z produkcji (statyczna treść z repo, nie od użytkownika) */
  description_html: string;
  photos: { src: string; width: number; height: number }[];
};

/** Zdjęcia z Kleinanzeigen: 960×720, 01..NN.jpg */
const photoSet = (folder: string, n: number) =>
  Array.from({ length: n }, (_, i) => ({
    src: `/images/motorrad/${folder}/${String(i + 1).padStart(2, "0")}.jpg`,
    width: 960,
    height: 720,
  }));

const peugeotPhotos = Array.from({ length: 14 }, (_, i) => ({
  src: `/images/motorrad/peugeot-satelis/${String(i + 1).padStart(2, "0")}.jpg`,
  // 12. zdjęcie jest pionowe
  width: i === 11 ? 360 : 640,
  height: 480,
}));

export const motorcycleOffers: MotorcycleOffer[] = [
  {
    id: "peugeot-satelis-500rs-nur-5100km-tuv-april27-460140911",
    name: "PEUGEOT Satelis 500RS,nur 5100km,Tüv:April27",
    price: "2690.0 EUR",
    first_registration: "2009/08",
    total_mileage: "5100 km",
    capacity: "493 cm3",
    drive_type: "Riemen",
    next_hu: "2027/04",
    previous_owners: "3",
    list_price: "2690 €",
    power: "28 KW",
    description_html:
      '<p><strong>Alle Fahrzeuge finden Sie bei Kleinanzeigen<br/><br/><a href="https://www.kleinanzeigen.de/pro/gw-motorradhandel-gbr-1-2-3-4**\\\\\\\\**Einfach">https://www.kleinanzeigen.de/pro/gw-motorradhandel-gbr-1-2-3-4**\\\\\\\\**Einfach</a> den LINK kopieren und in ihrem Browser oder bei google einfügen</strong><br/><br/><br/><br/>- Peugeot Satelis 500 RS mit nur 5100 km.<br/>- Hu Bis 04/2027<br/>- Stoßdämpfer Hinten wurden 2025 gewechselt<br/>- Unfallfrei<br/>- Zustand gepflegter Allgemeinzustand<br/><br/>- Irrtümer und Zwischenverkauf möglich<br/><br/>- Transport bundesweit ab 179€<br/><br/>- Verkauf an Gewerbe aller Art oder Export</p>',
    photos: peugeotPhotos,
  },
  // ---- Oferty wyróżnione na stronie głównej („EINIGE MOTORRÄDER AUS UNSEREM AKTUELLEN BESTAND”) ----
  // Dane i opisy z ogłoszeń Moto-Top na Kleinanzeigen (pobrane 2026-11-30): nazwa, cena, Erstzulassung, Laufleistung,
  // Hubraum, HU i opis (bez stałej stopki „Willkommen bei Moto-Top…”). Pól, których ogłoszenie nie podaje, są przykładowe.
  // Kleinanzeigen: https://www.kleinanzeigen.de/s-anzeige/ducati-multistrada-s-1200-service-und-reifen-neu/3576962792-305-14238
  // PRZYKŁADOWE (brak w ogłoszeniu): Antriebsart, Anzahl der Fahrzeughalter. Moc przeliczona z PS na KW.
  {
    id: "ducati-multistrada-s-1200-service-und-reifen-neu-3576962792",
    name: "Ducati Multistrada S 1200 Service und Reifen neu",
    price: "6.990 € VB",
    first_registration: "2013/03",
    total_mileage: "31716 km",
    capacity: "1198 cm3",
    drive_type: "Kette",
    next_hu: "2027/03",
    previous_owners: "2",
    list_price: "6.990 €",
    power: "110 KW",
    description_html: "<p>Schöne Multistrada 1200S Reifen + Service mit Zahnriemen und HU NEU inkl. Koffern und Montageständer<br/><br/><br/>- nur 31716 km<br/>- ABS<br/>- sehr gepflegtes sauberes Garagenfahrzeug<br/>- deutsches mit allen Unterlagen und Schlüsseln<br/>- um und Unfallfrei<br/>- Verschleißteile sind gut<br/>- letzter Desmo Service in 8-2020 bei 23592km<br/>- 2 Seitenkoffer<br/>- HU 3-2027<br/><br/>bei Kauf erhalten Sie:<br/><br/>-- Inspektion neu mit Zahnriemen --<br/>-- Reifen neu --<br/>-- HU Neu --<br/>-- 12 Monate Gewährleistung<br/><br/>Händlerpreis so wie das Bike steht 5600€<br/><br/>Dieses Fahrzeug befindet sich in unserem Showroom Weinbergstraße 13 a<br/><br/>Öffnungszeiten 9-13 und 14 bis 16 Uhr aber am besten vorher einen Termin vereinbaren !</p>",
    photos: photoSet("ducati-multistrada", 10),
  },
  // Kleinanzeigen: https://www.kleinanzeigen.de/s-anzeige/harley-davidson-dyna-street-bob-kess-tech-thunderbike-5hd1/3576852766-305-14238
  // PRZYKŁADOWE (brak w ogłoszeniu): Antriebsart (Fahrzeughalter: „2. Hand” aus der Beschreibung). Moc przeliczona z PS na KW.
  {
    id: "harley-davidson-dyna-street-bob-kess-tech-thunderbike-5hd1-3576852766",
    name: "Harley Davidson Dyna Street Bob | Kess-Tech | Thunderbike| 5HD1",
    price: "8.990 € VB",
    first_registration: "2006/06",
    total_mileage: "31085 km",
    capacity: "1449 cm3",
    drive_type: "Riemen",
    next_hu: "2027/06",
    previous_owners: "2",
    list_price: "8.990 €",
    power: "54 KW",
    description_html: "<p>Harley Davidson Dyna Street Bob mit Kess-Tech Auspuff | Thunderbike Rastenanlage | Bare Bone Le Pera Sattel | Kellermann Blinker | V- team lenker<br/><br/>- FXDBI<br/>- 5HD1GX1146K338408<br/>- 2. Hand<br/>- nur 31085 km<br/>- sehr gepflegtes sauberes Garagenfahrzeug<br/>- deutsches 5HD1 Modell mit allen Ungterlagen und Schlüsseln<br/>- um und Unfallfrei<br/>- Verschleißteile sind gut<br/>- Reifen 75% aus 23<br/>- letzter Service in 6-2025<br/>- Kess-Tech Auspuff verstellbar E-Nr.<br/>- Thunderbike Rastenanlage vorverlegt eingetragen<br/>- Sonderlenker eingetragen<br/>- Kellermann Blinker<br/>- HU 6-2027<br/><br/>bei Kauf erhalten Sie:<br/><br/>-- Inspektion neu --<br/>-- HU Neu --<br/>-- 12 Monate Gewährleistung --<br/><br/>Händlerpreis so wie das Bike steht 7500€ ohne Gewährleistung !<br/><br/>Dieses Fahrzeug befindet sich in unserem Showroom Weinbergstraße 13 a<br/><br/>Öffnungszeiten 9-13 und 14 bis 16 Uhr aber am besten vorher einen Termin vereinbaren !</p>",
    photos: photoSet("harley-dyna-street-bob", 10),
  },
  // Kleinanzeigen: https://www.kleinanzeigen.de/s-anzeige/indian-scout-classic-limited-tech-1250-service-neu/3574263406-305-14238
  // PRZYKŁADOWE (brak w ogłoszeniu): Antriebsart, Anzahl der Fahrzeughalter. Moc przeliczona z PS na KW.
  {
    id: "indian-scout-classic-limited-tech-1250-service-neu-3574263406",
    name: "Indian Scout classic  limited + TECH | 1250 | Service neu",
    price: "11.990 € VB",
    first_registration: "2024/07",
    total_mileage: "11800 km",
    capacity: "1250 cm3",
    drive_type: "Riemen",
    next_hu: "2028/07",
    previous_owners: "1",
    list_price: "11.990 €",
    power: "79 KW",
    description_html: "<p>Indian Scout limited +Tech | Tempomat | Speichenräder | keyless | 4 Zoll Display<br/><br/><br/>- nur 11800 km<br/>- ABS<br/>- Traktionskontrolle<br/>- Tempomat<br/>- Fahrmodis<br/>- 4 Zoll Display mit Touch , Navi und Blueetooth<br/>- Lederkoffer<br/>- sehr gepflegtes sauberes Garagenfahrzeug<br/>- um und Unfallfrei<br/>- Verschleißteile sehr gut<br/>- Reifen 75 % aus 2023<br/>- lückenloses Scheckheft<br/>- letzter Service bei 8641 km in 9-2025<br/>- HU 7-2028<br/><br/><br/>bei Kauf erhalten Sie:<br/><br/>-- Service neu --<br/>-- 12 Monate Gewährleistung --<br/><br/>Dieses Fahrzeug befindet sich in unserem Showroom Weinbergstraße 13 a<br/><br/>Öffnungszeiten 9-13 und 14 bis 16 Uhr aber am besten vorher einen Termin vereinbaren !</p>",
    photos: photoSet("indian-scout-classic", 4),
  },
  // Kleinanzeigen: https://www.kleinanzeigen.de/s-anzeige/bmw-k1600b-nur-18044km-voll/3573484409-305-14238
  // PRZYKŁADOWE (brak w ogłoszeniu): Antriebsart (Fahrzeughalter: „1. Hand” aus der Beschreibung). Moc przeliczona z PS na KW.
  {
    id: "bmw-k1600b-nur-18044km-voll-3573484409",
    name: "BMW K1600B | nur 18044km  | Voll",
    price: "10.750 €",
    first_registration: "2019/02",
    total_mileage: "18044 km",
    capacity: "1649 cm3",
    drive_type: "Kardan",
    next_hu: "2028/08",
    previous_owners: "1",
    list_price: "10.750 €",
    power: "118 KW",
    description_html: "<p>Der Zustand der Bagger wurde bereits bei unserer Preisfindung berücksichtigt !<br/><br/>- BMW K1600 Bagger<br/>- 1. Hand + BMW AG<br/>- nur 18044 km<br/>- Unfallfrei<br/>- deutsches Modell Modell mit allen Unterlagen und Schlüsseln<br/>- Verschleißteile gut<br/>- HU 8-2028<br/>- letzter Service in 2025<br/>- Reifen alt<br/>- Motor Getriebe in Ordnung<br/><br/>Tourenpaket:<br/>- Rückfahrhilfe ( fehlerhaft )<br/>- Audiosystem<br/><br/>Sicherheitspaket<br/>- RDC<br/>- adaptives Kurvenlicht<br/>- Tagfahrlicht<br/><br/>Komfort Paket:<br/>- Schaltassistent pro<br/>- keyless ride<br/>- LED Zusatzscheinwerfer<br/>- Zentralverriegelung<br/>- Diebstahlwarnanlage mit Fernbedienung<br/><br/>Verkauf an Gewerbetreibende aller Art oder Export<br/><br/>Dieses Fahrzeug befindet sich in unserem Showroom Weinbergstraße 13 a<br/><br/>Öffnungszeiten 9-13 und 14 bis 16 Uhr aber am besten vorher einen Termin vereinbaren !</p>",
    photos: photoSet("bmw-k1600b", 10),
  },
];

export function findOffer(id: string) {
  return motorcycleOffers.find((o) => o.id === id);
}
