# Moto-Top — prototyp nowego designu (instrukcja dla agenta)

Ten folder to **prototyp nowego designu strony https://moto-top.de** (skup i sprzedaż motocykli, Helmstedt, Niemcy).
Kod jest **wzorem designu do przeniesienia na prawdziwą stronę**, a nie gotową produkcją: dane są statyczne,
formularze niczego nie wysyłają, a część elementów ma nowe teksty czekające na akceptację.

- Na żywo: https://moto-top-six.vercel.app (strona ma `noindex`)
- Kod: gałąź `feat/moto-top-prototype`, folder `moto-top/` w repozytorium `microinteraction-doc`
- Język treści strony: **niemiecki**. Komentarze w kodzie i dokumentacja: polski.

## Kolejność czytania

1. **Ten plik**: zasady i co jest obowiązujące.
2. **`DESIGN.md`**: tokeny, typografia, układ, komponenty, mapa stron i zachowanie na telefonie i desktopie.
   To jest specyfikacja obecnego designu.
3. **`screenshots/final/`**: zrzuty obowiązującej wersji, każda strona na telefonie (`-402.png`) i desktopie
   (`-1280.png`), plus formularz krok po kroku. Najszybszy sposób, żeby zobaczyć design bez uruchamiania kodu.
4. **`OPEN-QUESTIONS.md`**: rzeczy niezatwierdzone („DO WERYFIKACJI”) i decyzje do podjęcia przed produkcją.
5. **Kod** (`pages/`, `components/`, `styles/`, `content/`): szczegóły, których nie ma w dokumentach.

`README.md` to **dziennik zmian** (chronologiczny, z wersjami odrzuconymi po drodze). Nie traktuj go jako
specyfikacji. Zaglądaj tam tylko po historię konkretnej decyzji: szukaj nazwy komponentu albo strony.

## Uruchomienie

```bash
cd moto-top
npm install
npm run dev            # http://localhost:3100 (gdy port zajęty: npm run dev -- -p 3101)
```

Node 20+. Stack jak na produkcji: Next.js 15 (pages router), React 19, TypeScript, CSS Modules, react-select,
Heroicons (outline). Font: Montserrat (`next/font/google`).

Przydatne skrypty (wymagają działającego `npm run dev`, Playwright):

- `npm run screenshots:final`: odświeża `screenshots/final/` (`BASE_URL=http://localhost:3101`, gdy inny port;
  `PW_CHROMIUM=/ścieżka/do/chrome-headless-shell`, gdy `npx playwright install` nie był uruchomiony)
- `npm run axe`: test dostępności (axe-core) na stronach i krokach formularza
- `node scripts/keyboard.mjs`: przejście formularza samą klawiaturą
- `node scripts/layout-check.mjs`, `node scripts/content-diff.mjs`: przepełnienia układu, porównanie treści z produkcją

## Zasady (obowiązują przy przenoszeniu)

1. **Treść 1:1 z produkcji.** Teksty, nagłówki (poziomy h1–h4 i ich kolejność), linki i alty są skopiowane
   z produkcji, łącznie z literówkami. Nie poprawiaj ich i nie zmieniaj poziomów nagłówków. Nowe elementy, które
   potrzebują tytułu, mają `<p>` stylowany jak nagłówek, a nie `<h*>`.
2. **Nowe teksty są oznaczone „DO WERYFIKACJI”** (komentarz w kodzie albo w `content/*.de.ts`). Nie są
   zatwierdzone. Lista w `OPEN-QUESTIONS.md`.
3. **Klucze treści = klucze produkcji.** `content/*.de.ts` powstały ze słowników produkcji (`__NEXT_DATA__`,
   `locales/de/*.json`). Nazwy kluczy (np. `page_header`, `page_header_2`, `icons_section.icon_1_title`) odpowiadają
   produkcyjnym. Używaj ich do mapowania.
4. **Radius 0 wszędzie** (`styles/theme-v3.css`). Wyjątki to tylko kółka (awatary, znak „G” Google) i pigułki,
   z `--radius: 999px !important` przy wyższej specyficzności.
5. **Kolory tylko z tokenów** (`DESIGN.md` → Kolory). Pomarańcz marki #FF8300 na tła, ikony i akcenty;
   ciemna szarość `--dark` #2B2B2B na ciemne karty i pasy.
6. **Dostępność to część designu:** fokus widoczny (2 px), cele dotyku ≥ 24 px (zwykle 44 px), etykiety pól,
   `aria-*` przy przełącznikach, karuzelach i rotacji, `prefers-reduced-motion` respektowany. Nie gub tego przy
   przenoszeniu.

## Co obowiązuje, a co jest archiwum

**Obowiązuje (wersja „v3”, domyślna):**

- `/`: strona główna z wariantami ustawionymi w `pages/index.tsx` → `DEFAULTS = { hero: "3", sekcja: "3", taby: "1" }`
  (hero 3 = na desktopie ciemne zdjęcie z kartą formularza, na telefonie układ z Figmy 146:2624; sekcja pod hero 3 =
  zakładki „stacked”; taby 1 = kafelki).
- Podstrony v3: `/motorrad`, `/motorrad/[id]`, `/motorrad-ankauf`, `/motorrad-verkaufen`, `/ablauf`, `/uber-uns`,
  `/unsere-referenzen`, `/kontakt`, `/ankaufsformular` (kroki 1–5), `/thankyou/[context]`, `/agb`,
  `/datenschutzerklaerung`, `/impressum`, `/sitemap`, landingi `/[landing]` (miasto, marka) i strona 404.
- Wspólne: `components/Header.tsx`, `components/Footer.tsx`, `components/Layout.tsx`.

**Archiwum (nie przenoś):**

- `/v2`, `/v2/ankaufsformular`, `/v4`, `/v5` i ich style (`HomeV2/V4/V5.module.css`, `AnkaufV2.module.css`,
  `theme-v2.css` jest wspólną bazą, więc zostaje, ale bez `/v2`).
- Warianty strony głównej z adresu: `?hero=1|2|4`, `?sekcja=1|2|4|5`, `?taby=2` (np. `HomeGridV4`, warianty
  `center`, `duo`, `autoplay` w `HomeTabsV3`, `.hero2*`, `.heroM4*`, `.heroM3Orange`).
- Pasek prototypu `components/VersionBar.tsx` (ukryty: `SHOW_PROTOTYPE_BAR = false`).
- `screenshots/v2…v5` (stare zrzuty z wcześniejszych etapów).

## Struktura

```
pages/          strony (pages router); pages/api/google-rating.ts → ocena z Google Places API
components/     komponenty (CSS Module obok: Nazwa.module.css)
styles/         tokens.css (tokeny), globals.css, theme-v3.css (nakładka v3), *.module.css stron
content/        treść stron po niemiecku (*.de.ts) — 1:1 z produkcji + nowe teksty DO WERYFIKACJI
lib/            logika formularza (ankauf.ts, useAnkaufWizard.ts), useGoogleRating.ts
public/images/  zdjęcia i ikony (z produkcji i z Figmy)
scripts/        zrzuty, axe, test klawiatury, porównanie treści
screenshots/final/  zrzuty obowiązującej wersji
```

## Dane w prototypie (do zastąpienia produkcyjnymi)

- **Oferty motocykli** (`content/stock.de.ts`: strona główna; `content/motorrad-offers.de.ts`: `/motorrad`
  i `/motorrad/[id]`): 4–5 prawdziwych ogłoszeń Moto-Top przepisanych ręcznie. Na produkcji przychodzą z API.
- **Opinie Google** (`content/google-reviews.de.ts`): w designie to **makieta** (ocena, liczba i opinie przepisane
  ręcznie, stan 2026-11-30). **Docelowo mają przychodzić prawdziwe dane z Google** — to można zrobić **na końcu
  wdrożenia**, po przeniesieniu designu. Kod jest już przygotowany: `lib/useGoogleRating.ts` → `/api/google-rating`
  → Google Places API (New); działa po ustawieniu `GOOGLE_PLACES_API_KEY` i `GOOGLE_PLACE_ID` (wzór w `.env.example`),
  bez nich pokazuje dane z makiety. Komponenty opinii (`HeroProof`, `HomeReviews`, `SideReviews`, `GoogleReviews`,
  `GoogleRatingBadge`) biorą dane z jednego źródła, więc podpięcie Google nie zmienia ich wyglądu.
- **Formularze** (`/ankaufsformular`, `/kontakt`, `/unsere-referenzen`): walidacja działa, wysyłka tylko loguje
  dane w konsoli i przechodzi na stronę podziękowania.
- **Landingi**: w prototypie tylko Berlin (`/ankauf-motorrad-berlin`) i Aprilia (`/motorradankauf-aprilia`) jako
  wzór szablonu; linki do pozostałych miast i marek prowadzą do nich.
