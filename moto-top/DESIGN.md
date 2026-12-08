# Moto-Top — specyfikacja nowego designu (stan obowiązujący)

Opis wersji **v3** (domyślnej). Wartości są z kodu. Gdy dokument i kod się różnią, rozstrzyga kod
(`styles/tokens.css`, `styles/theme-v3.css`, `*.module.css`). Obraz całości: `screenshots/final/`.

## 1. Zasady wizualne w skrócie

- Jasna, „edytorska” strona: ciepła złamana biel tła (`--v3-bg`), białe karty z cienką linią (`--v3-line`),
  duża pogrubiona typografia, **bez zaokrągleń** (radius 0).
- Pomarańcz marki #FF8300 tylko na tła przycisków, ikony, gwiazdki, akcenty i ceny. Na białym tle **nie używać go
  do zwykłego tekstu**, chyba że zespół zdecydował inaczej (patrz `OPEN-QUESTIONS.md`); do tekstu służy
  `--mt-orange-text`.
- Ciemne powierzchnie (karty z oceną, karta CTA, nagłówki podstron) w jednym kolorze: `--dark` #2B2B2B.
  Dolny pasek stopki: #141414.
- Pomarańczowy ukośny kształt na ciemnym pasie (hero, nagłówki podstron) to element rozpoznawczy marki.

## 2. Tokeny

### Kolory (`styles/tokens.css`, `styles/theme-v3.css`)

| Token | Wartość | Użycie |
|---|---|---|
| `--mt-orange` | #FF8300 | tło przycisku primary, ikony, gwiazdki, akcenty, ceny ofert, nazwy ofert na `/motorrad` |
| `--mt-orange-hover` | #E67600 | hover przycisku primary |
| `--mt-orange-text` | #A65000 | pomarańczowy **tekst** na białym (5,57:1) |
| `--mt-orange-tint` | #FFF4E8 | delikatne tło aktywnych stanów |
| `--ink` | #18181B | tekst główny |
| `--ink-secondary` | #52525B | tekst drugorzędny |
| `--ink-muted` | #71717A | podpowiedzi, „Optional” |
| `--dark` | #2B2B2B | ciemne karty i pasy (ocena 4,9, CTA, „Herzlichen Dank”, nagłówki podstron, ciemna karta kontaktu oferty) |
| `--v3-dark` | #141414 | dolny pasek stopki, tło hero 3 na telefonie |
| `--v3-bg` | #F6F5F2 | tło strony |
| `--v3-line` | #E4E2DC | linie i obrysy kart |
| `--border` | #E5E5E5 | linie w stopce |
| `--border-field` | #8A8A93 | obrys pól formularza (3,42:1) |
| `--error` / `--error-ring` | #E7000B / #E11D48 | błędy pól |
| `--focus` / `--focus-on-dark` | #2563EB / #FFFFFF | obrys fokusu |

### Typografia

- Krój: **Montserrat** (jedyny), `next/font/google`.
- Tekst: 16 px (od 1024 px: 17 px), interlinia 1,6.
- Nagłówek hero: 56 px / 1,08 od 1280 px (52 px od 1024 px; na telefonie 28 px, wyśrodkowany, druga linia
  „Motorrad verkaufen ?” w pomarańczu).
- Tytuły sekcji (`.sectionTitle`, tytuły opinii): 24 px → 32 px od 1024 px, 700, letter-spacing −0,01 em.
- Nagłówek podstrony (`PageHead`): 34 px → 44–48 px na desktopie, biały na #2B2B2B.
- Drobne: etykiety 13–14 px; linki w stopce 13–14 px, na telefonie miasta i marki 12 px.

### Odstępy, siatka, progi

- Skala 8 px: `--s-1` 4 · `--s-2` 8 · `--s-3` 16 · `--s-4` 24 · `--s-5` 32 · `--s-6` 40 · `--s-7` 48 · `--s-8` 64 ·
  `--s-9` 80 · `--s-10` 96.
- Kontener: maks. 1200 px, margines boczny `--gutter` 16 px (od 768 px: 32 px).
- Odstęp między sekcjami strony głównej: `--s-8` (od 1024 px: `--s-10`).
- Progi: **640** (2 kolumny kart), **768** (tablet, większe marginesy, stopka w kolumnach), **1024** (desktop:
  hero obok formularza, podstrony z panelem bocznym), **1100** (menu desktop zamiast hamburgera), **1280** (szersze
  hero, większy nagłówek).

### Kształty i obrysy

- `border-radius: 0` wszędzie (reguła w `theme-v3.css`). Wyjątki: kółka (awatary opinii, znak „G”) i pigułki.
- Karty: białe, `box-shadow: inset 0 0 0 1px var(--v3-line)`; przy hover lekki cień i podniesienie o 2 px.
- Pola formularza: 56 px wysokości na telefonie, 44 px od 768 px; tekst 18 / 16 px (≥ 16 px, bez zoomu na iOS).

## 3. Komponenty

Uwaga: wszystkie elementy z opiniami Google pokazują w prototypie **dane z makiety**; docelowo prawdziwe dane z Google
(podpięcie na końcu wdrożenia, patrz `AGENTS.md` → Dane i `OPEN-QUESTIONS.md` pkt 6).

| Komponent | Plik | Opis |
|---|---|---|
| Nagłówek | `components/Header.tsx` | Logo; od 1100 px menu (Startseite, Über Uns ▾, Motorrad verkaufen ▾, Motorrad kaufen, **Transport** → spedimoto.de, Kontakt) z pomarańczowym paskiem 3 px pod aktywną pozycją. Bez telefonu w pasku. Poniżej 1100 px hamburger → menu na cały ekran (z telefonem i WhatsApp). |
| Stopka | `components/Footer.tsx` | Biały pas z 4 grupami (Kostenlose Bewertung, Schnelle Abwicklung, Interessantes, Nützliches), pod nim linki miast, marek i usług, pas „Möchten Sie ihr Motorrad verkaufen?” (duży tytuł, przycisk, telefon, WhatsApp) z „Ihre Vorteile” i plakietką oceny Google, na dole ciemny pasek prawny. **Na telefonie bez akordeonów**: wszystko odsłonięte, mniejsze; miasta i marki bardzo małe, jeden pod drugim. |
| Przycisk | `components/Button.tsx` | `primary` (pomarańczowe tło, tekst `--ink`), `secondary`, `dark`, `outline-dark`; rozmiary `l` (48 px) i `m` (44 px); opcjonalna strzałka. |
| Pierwszy krok formularza | `components/FirstStepForm.tsx` | Karta w hero: Marke (select), Modell, Allgemeiner Zustand, „Weiter”. |
| Social proof w hero | `components/HeroProof.tsx` | Awatary klientów (inicjały) + znak „G”, gwiazdki, „4,9 von 5”, „135 Rezensionen auf Google” (link), pod spodem cytat z opinii zmieniany co 5 s (awatar autora podświetlony). Klik w awatar pokazuje jego cytat; pauza przyciskiem, przy hover lub fokusie; `prefers-reduced-motion` = bez rotacji. Desktop: pod nagłówkiem, 4 osoby; telefon: pod formularzem, 3 osoby. |
| Sekcja opinii | `components/HomeReviews.tsx` | Tytuł „Das sagen unsere Kunden” + strzałki; duża ciemna karta `ScoreCard` (G, 4,9 von 5, gwiazdki, liczba, przycisk „Alle Rezensionen auf Google”) i przewijany rząd kart opinii (3 / 2 / 1 widoczne, scroll-snap). |
| Karta opinii | `ReviewCard` w `HomeReviews.tsx` | Kółko z inicjałem (kolor jak domyślne awatary Google; zdjęcie, gdy dane z Google API), imię, gwiazdki, data, „G”, tekst 1:1, link „Auf Google ansehen”. |
| Opinie w panelu | `components/SideReviews.tsx` | Na `/motorrad` i `/motorrad-ankauf`: ciemny pasek z oceną + jedna opinia naraz ze strzałkami i licznikiem „1 / 9”. |
| Opinie na Referenzen | `components/GoogleReviews.tsx` | Pozioma `ScoreCard` (mniejsza) + wszystkie opinie w 2 kolumnach. |
| Plakietka oceny | `components/GoogleRatingBadge.tsx` | W stopce pod „Ihre Vorteile”. |
| Zakładki pod hero | `components/HomeTabsV3.tsx` (`variant="stacked"`) | Motorradankauf / Motorradverkauf / Deshalb wir; w panelu dwie karty jedna pod drugą („Wir kaufen hauptsächlich” z pomarańczową ramką, „aber auch” ze zdjęciem). Na telefonie zakładki jako segmenty. |
| Partnerzy | `components/PartnersV3.tsx` | 4 karty z logo (Estimoto, CreditPlus, Nöbel, Spedimoto), opis pod kartą. |
| Nagłówek podstrony | `components/PageHead.tsx` | Ciemny pas z breadcrumbem, h1 i pomarańczowym kształtem; karta treści nachodzi na pas. |
| Panel kontaktu | `components/SideContact.tsx` | Prawy panel podstron: „Kontaktieren Sie uns”, CTA, telefon, WhatsApp, „Ihre Vorteile”. |
| Formularz skupu | `components/AnkaufFormPage.tsx`, `AnkaufSteps.tsx`, `Stepper.tsx` | 5 kroków w jednym widoku; stepper (aktywny krok ciemny z pomarańczowym znacznikiem, ukończone jasnopomarańczowe ✓); zdjęcia jako kafle; pola z podpowiedziami (`HelpTooltip`), przełączniki Ja/Nein (`YesNoSwitch`), miesiąc/rok (`MonthYearPicker`). |
| Pola | `Field`, `Input`, `Select` (react-select), `MonthYearPicker` | Wszystkie selecty to nasz `Select` (bez natywnych). |
| Galeria / slider | `OfferGallery`, `ImageSlider` | Galeria zdjęć oferty z miniaturami; slider zdjęć na podstronach. |
| Strona prawna | `components/LegalArticle.tsx` | Biała karta, spis treści z akapitów-tytułów (2 kolumny od 768 px, grupy, gdy numeracja zaczyna się od nowa, np. AGB → „Disclaimer”). |

## 4. Mapa stron

### `/`: strona główna (`pages/index.tsx`, `components/HomeSectionsV3.tsx`, `styles/HomeV3.module.css`)

Kolejność od góry:

1. **Hero** (`.hero` + `.heroM3`):
   - Desktop: zdjęcie salonu (`/images/hero-m/hero3-showroom.webp`) z ciemnym overlayem od lewej, pomarańczowy
     ukośny kształt z prawej, nagłówek h1 + h2 po lewej, pod nimi `HeroProof`; karta `FirstStepForm` po prawej.
   - Telefon (< 1024 px): biały pas z wyśrodkowanym nagłówkiem (druga linia pomarańczowa) → zdjęcie z ciemnym
     skosem → karta formularza z pomarańczową ramką 3 px nachodząca 59 px na zdjęcie → `HeroProof` (3 osoby)
     na ciemnym tle #141414.
2. **Zakładki** (`HomeTabsV3`, stacked).
3. **Opinie** (`HomeReviews`).
4. **Ihre Vorteile beim Motorrad-Verkauf**: 8 kafli z ilustracjami.
5. **Motorrad-kaufen**: tekst z kciukiem, przycisk, zdjęcie.
6. **Aktueller Bestand** (biały pas na całą szerokość z linią u góry i u dołu): karty ofert (4 w rzędzie od
   1024 px, 2 od 640 px, 1 na telefonie); karta: zdjęcie, tytuł (czarny), cena (pomarańczowa), „Leistung …;
   Hubraum …”, chipy przebiegu i rocznika z pomarańczowymi ikonami, mały pomarańczowy kwadrat ze strzałką
   do oferty.
7. **Partner** (`PartnersV3`).
8. **CTA**: ciemna karta #2B2B2B „Möchten Sie ihr Motorrad verkaufen?” + telefon + przycisk.

### Podstrony (wspólny układ: `styles/Subpage.module.css`)

Ciemny `PageHead` → biała karta treści po lewej (7/12) i panel boczny po prawej (5/12), który od 1024 px nachodzi
na ciemny pas. Na telefonie jedna kolumna (panel pod treścią).

| Strona | Plik | Panel boczny / specyfika |
|---|---|---|
| `/motorrad` | `pages/motorrad.tsx` | Sortowanie (`Select`), lista kart ofert (zdjęcie po lewej, nazwa w pomarańczu, cena, dane, chipy z pomarańczowymi ikonami); panel: „Wieso Moto-Top?”, `SideReviews`, „Neu im Angebot”. |
| `/motorrad/[id]` | `pages/motorrad/[id].tsx` | Galeria po lewej; po prawej karta ceny z tabelą danych (etykieta / wartość, także „Marke, Modell”) i ciemna karta kontaktu; opis pod galerią. |
| `/motorrad-ankauf` | `pages/motorrad-ankauf.tsx` | Slider zdjęć, treść; panel: `SideContact` + `SideReviews`. |
| `/motorrad-verkaufen`, `/ablauf`, `/sitemap`, landingi | odpowiednie pliki | Panel `SideContact`; `/ablauf`: oś czasu 5 kroków. |
| `/uber-uns` | `pages/uber-uns.tsx` | Historia firmy: tytuł po lewej, tekst po prawej, zdjęcia między sekcjami, partnerzy. |
| `/unsere-referenzen` | `pages/unsere-referenzen.tsx` | Tekst, ciemna ramka „Herzlichen Dank für ihr Vertrauen” (#2B2B2B), `GoogleReviews`; panel: formularz opinii + plakietka mobile.de. |
| `/kontakt` | `pages/kontakt.tsx` | Jedna biała karta: tytuł, adres, e-mail i telefony w pomarańczu primary, WhatsApp przy każdej linii; formularz wiadomości. |
| `/ankaufsformular` | `components/AnkaufFormPage.tsx` | Krok 1 jak w hero; kroki 2–5 bez ciemnego pasa, ze stepperem. Krok 5 „Kontakt”: bez wyboru Frau/Herr. |
| `/thankyou/[context]` | `pages/thankyou/[context].tsx` | Biała karta na ciemnym pasie; ikona check (Figma 154:3703). |
| `/agb`, `/datenschutzerklaerung`, `/impressum` | `LegalArticle` | Karta z treścią prawną, spis treści. |
| 404 | `pages/404.tsx` | Ciemny pas z dużym „404”, przycisk do formularza, linki z menu. |

## 5. Interakcje i ruch

- Przejścia 150–400 ms, `ease-out`; wszystkie animacje respektują `prefers-reduced-motion`.
- Karty: hover = cień + `translateY(-2px)`, zdjęcie oferty `scale(1.04)`.
- Karuzele (opinie): scroll-snap, przesuwanie palcem, strzałki od 640 px (krok = szerokość karty, strzałka
  wyłączona na końcu).
- `HeroProof`: rotacja cytatów co 5 s, przejście opacity + translateY.
- Formularz: błędy pokazują się po „Weiter” / „Senden”, fokus idzie na pierwsze błędne pole, zmiana kroku przenosi
  fokus na stepper i zmienia tytuł dokumentu.

## 6. Dostępność (zachować przy przenoszeniu)

- Kontrasty z tokenów (tekst ≥ 4,5:1, obrysy pól ≥ 3:1). Wyjątki świadome i niezatwierdzone: patrz `OPEN-QUESTIONS.md`.
- Fokus: niebieski 2 px, na ciemnym tle biały.
- Cele dotyku ≥ 44 px (linki w stopce na telefonie 24–28 px, minimum WCAG 2.5.8).
- Skip link, `aria-current` w menu i stepperze, `aria-expanded` w menu, `role="group"` i `aria-live` w rotacji,
  opisowe nazwy przycisków ikonowych (np. „Zum Angebot: [tytuł oferty]”).
- Brak poziomego scrolla od 320 px; test: `npm run axe`, `node scripts/keyboard.mjs`.
