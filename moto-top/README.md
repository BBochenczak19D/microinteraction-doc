# Moto-Top — prototyp redesignu

> **Przekazujesz prototyp dalej (np. agentowi)?** Zacznij od `AGENTS.md` (zasady i co obowiązuje), potem `DESIGN.md`
> (specyfikacja obecnego designu), `screenshots/final/` (zrzuty) i `OPEN-QUESTIONS.md` (rzeczy do zatwierdzenia).
> Ten plik to dziennik zmian — chronologiczny, z wersjami odrzuconymi po drodze.

Domyślna wersja to v3: strona główna `/`, podstrony `/uber-uns`, `/unsere-referenzen`, `/motorrad-verkaufen`,
`/motorrad-ankauf`, `/ablauf`, `/kontakt`, `/motorrad` (Motorrad kaufen) i formularz skupu `/ankaufsformular` (kroki 2–5 jako stan w tym samym widoku). Propozycja v2 zostaje pod `/v2` i `/v2/ankaufsformular`, wariant strony
głównej v4 pod `/v4` i v5 pod `/v5`.
Pierwsza wersja designu (v1) jest usunięta; stary adres `/v3` przekierowuje na `/`.
Stack jak na produkcji: Next.js (pages router) + TypeScript + CSS Modules + react-select. Ikony: Heroicons outline.

## Uruchomienie (ręcznie, krok po kroku)

1. Otwórz aplikację **Terminal** (Cmd + Spacja → „Terminal”).
2. Przejdź do folderu projektu:

   ```bash
   cd /Users/basia/microinteraction-doc/moto-top
   ```

3. Sprawdź, czy jest Node (potrzebny 20 lub nowszy, na tym Macu jest 22 przez nvm):

   ```bash
   node -v
   ```

   Jeśli pojawi się „command not found”, wpisz `nvm use 22` i sprawdź jeszcze raz.
4. Tylko za pierwszym razem albo po zmianie `package.json` zainstaluj zależności:

   ```bash
   npm install
   ```

5. Uruchom serwer:

   ```bash
   npm run dev
   ```

   Gdy w terminalu pojawi się „Ready”, otwórz w przeglądarce **http://localhost:3100**.
   Okno terminala musi zostać otwarte, bo jego zamknięcie wyłącza stronę. Zmiany w plikach widać od razu po odświeżeniu.
6. Zatrzymanie: w oknie terminala naciśnij **Ctrl + C**.

Adresy: `/` (v3, domyślna), `/v2`, `/v4`, `/v5`, `/ankaufsformular`, `/uber-uns`, `/unsere-referenzen`,
`/motorrad-verkaufen`, `/motorrad-ankauf`, `/ablauf`, `/kontakt`, `/motorrad`.

**Port 3100 zajęty** („address already in use”): serwer działa już w innym oknie. Możesz po prostu otworzyć
http://localhost:3100 albo zamknąć stary proces i uruchomić serwer od nowa:

```bash
lsof -ti :3100 | xargs kill
```

**Dziwne błędy po aktualizacji:** usuń cache Next.js i uruchom serwer ponownie: `rm -rf .next && npm run dev`.

**Wersja produkcyjna lokalnie** (szybsza, bez odświeżania na żywo): `npm run build && npm run start`, adres ten sam.

**Wgranie na Vercela** (https://moto-top-six.vercel.app): w tym samym folderze wpisz `vercel deploy --prod --yes`.
Za pierwszym razem CLI może poprosić o zalogowanie (`vercel login`). Strona ma nagłówek `noindex`.

Skrypty weryfikacji (przy działającym `npm run dev`):

```bash
node scripts/axe.mjs           # axe-core WCAG 2.2 AA, home + każdy krok, 375 i 1280 px
node scripts/keyboard.mjs      # formularz 1→5 wyłącznie klawiaturą (FORM_PATH=/v2/ankaufsformular dla v2)
node scripts/content-diff.mjs  # teksty, nagłówki, alty i linki vs żywa moto-top.de
node scripts/layout-check.mjs  # poziomy scroll 320 px / zoom 200%, cele dotykowe na 375 px
node scripts/screenshots.mjs   # zrzuty → screenshots/v3/, v2/ (375, 768, 1280, 1440), v4/ (1280, 1440), v5/
```

„Senden” niczego nie wysyła — tylko `console.log` payloadu.

## v2 — `/v2` (propozycja nowocześniejszej strony głównej)

Propozycja z ciemnym hero. Powstała przed odkryciem sekcji widocznych dopiero po cookies, więc ich nie ma
(patrz v3):

- Hero: zdjęcie motocyklisty z produkcji (`main-slider-image.jpeg`) jako tło. Nagłówek i podtytuł po lewej,
  pod nimi social proof, formularz przy prawej krawędzi (jeździec wychyla się zza karty). Na mobile:
  zdjęcie jako górny pas z jeźdźcem, nagłówek, formularz, dopiero potem opinie.
- Social proof: dwie prawdziwe opinie z /unsere-referenzen (TCS — Yamaha FJR 1300, Serdal — Suzuki VL 1500 LC)
  + link „unsere Referenzen” (`content/referenzen.de.ts`, komponent `HeroReviews`). Treść 1:1; na produkcji
  model i opinia są sklejone bez odstępu, tu model jest osobną etykietą. Odznaka mobile.de (4,8 ★, 22 opinie)
  pominięta — ma „Stand vom 12.05.2016”. Ten sam układ na kroku 1 `/v2/ankaufsformular`.
- Karta formularza z paskiem „Schritt 1 von 5: Grundinformation” (słowa z produkcyjnego steppera),
  żeby od razu było widać długość formularza.
- Komponenty z design systemu (Figma): pola i przyciski z radius 6, białe pola, Select jako biała
  karta z ✓ przy wybranej opcji, tooltip jako biała karta, Badge jako etykiety bloków. Motyw w
  `styles/theme-v2.css` (klasa `.theme-v2`).
- Sekcje jako zaokrąglone karty (20 px), CTA jako ciemna karta zamiast pasa na całą szerokość.
- Świadomie nie z DS: ciemniejszy obrys pól (DS ma ~1.2:1, WCAG wymaga 3:1) i przyciski Estigroup
  (radius 6), nie pigułki Spedimoto.
- `/v2/ankaufsformular`: krok 1 jak hero — po lewej breadcrumb, nagłówek, intro, „Benötigen Sie Hilfe?” i opinie,
  po prawej karta formularza. Kroki 2–5: niski pas, karta wyśrodkowana nachodzi na niego. Stepper w nagłówku
  karty z okrągłymi znacznikami (DS Stepper).
  Nein/Ja i Frau/Herr jako segment control z DS: szary tor, aktywna opcja jako biały, podniesiony
  element z ✓. Opcje mają 44 px (DS jest niższy) — cel dotykowy.
- Strona formularza to jeden komponent (`components/AnkaufFormPage.tsx`) z motywem w propsie; logika w
  `lib/useAnkaufWizard.ts`.
- Strona główna v2 po „Weiter” prowadzi do `/v2/ankaufsformular`. Linki w menu i stopce zostają produkcyjne
  (np. „Motorradankauf Formular” → `/ankaufsformular`, czyli wersja domyślna).

## v5 — `/v5` (hero wg Figmy, węzeł `53:53`)

Białe tło, nagłówek po lewej, karta formularza po prawej (z widocznym tytułem „Motorrad unverbindlich anbieten”)
na ukośnym pomarańczowym kształcie z Figmy (`public/images/v5/orange-shape.svg`), pod spodem pas zdjęcia na całą
szerokość (ściemnienie 22%), na który karta nachodzi o 240 px. Pozostałe wymiary na 1800 px zgodne z Figmą. Mobile:
nagłówek → niski pas zdjęcia → karta nachodząca na zdjęcie; kształt tylko od 1024 px. Reszta strony jak `/`.

- Zdjęcie `public/images/v5/motorcycles-row.jpg` jest **wygenerowane w Figmie (AI, gpt-image-2.5-flare)**, ramka
  `58:5` w pliku Figmy: rząd pięciu używanych motocykli przed ciemną betonową ścianą, czerń i grafit, pomarańczowy bak
  i pomarańczowa linia na asfalcie; bez ludzi, logotypów, tablic i garażu. Żadne darmowe zdjęcie z Unsplash nie
  spełniało całego briefu (ludzie w tle, czytelne tablice, garaż, obce logo). Przed produkcją: zdecydować, czy
  wygenerowane zdjęcie jest OK, czy podmienić na prawdziwe zdjęcie z placu Moto-Top.
- Pas zdjęcia wyższy niż w Figmie: 480 px zamiast 387 px (na prośbę); tablet 360 px, mobile 200 px.

## v4 — `/v4` (inne hero, tylko desktop)

Strona główna z hero wg Figmy (plik `IqovCJhzedpgSKB13aBU4u`, węzeł `46:799`); reszta strony to te same sekcje co
w v3 (`components/HomeSectionsV3.tsx`), więc zmiany w nich dotyczą obu wersji — poza wyglądem zakładek
(v4 ma przełączniki-karty z paskiem nawigacji, strona główna typowe zakładki). Wersji mobilnej tego hero jeszcze nie ma.

- Zdjęcie z projektu (`public/images/v4/hero.jpg`, z PNG 5 MB na JPEG 0,7 MB) na całą szerokość, ściemnienie 40%, biały
  tekst po lewej, biała karta formularza po prawej. Wymiary z Figmy: wysokość 628 px, karta 486 px, 68 px od góry.
- Lewa krawędź tekstu i prawa krawędź karty równo z kontenerem strony; w Figmie są przesunięte o 9 i 15 px.
- Projekt nie pokazuje tytułu karty „Motorrad unverbindlich anbieten”. To nagłówek h3 z produkcji, więc zostaje dla
  czytników ekranu i SEO, ukryty wizualnie.
- **Do decyzji — kontrast:** biały tekst na zdjęciu ze ściemnieniem 40% nie spełnia WCAG AA (axe tego nie wykrywa, nie
  czyta tła ze zdjęć). Pomiar z pikseli przy 1800 px: podtytuł (wymagane 4,5:1) ma medianę 3,2:1, h1 (wymagane 3:1)
  w najjaśniejszych miejscach 2,85:1.
- Zdjęcie pochodzi z pliku Figmy i wygląda na rozszerzoną wersję `v3/rider-road.jpg` (Unsplash) — pochodzenie i licencję
  warto potwierdzić przed produkcją.

## v3 — wersja domyślna

Strona główna po „Weiter” przechodzi do `/ankaufsformular`. Treść, nagłówki, alty i linki 1:1 z produkcją
(diff czysty). Formularz nie ma jeszcze własnego projektu v3: to układ z v2 z motywem v3 (radius 0, header
i stopka v3).

**Szablon podstron** (`components/PageHead.tsx`, `styles/Subpage.module.css`): biały pas z breadcrumbem i h1 (32–48 px
odstępu od headera), pod nim złamana biel. Treść po lewej, karta po prawej nachodzi na pas i zostaje na ekranie przy przewijaniu (gdy okno ma co
najmniej 860 px wysokości). Tagi i kolejność nagłówków jak na produkcji, treść wygenerowana z `__NEXT_DATA__`
(`content/pages.de.ts`, `content/referenzen.de.ts`).

- `/uber-uns`: bez karty bocznej. Tytuł sekcji po lewej, tekst po prawej, zdjęcia z produkcji w rzędach po 3,
  partnerzy (`components/PartnersV3.tsx`, ta sama sekcja co na stronie głównej).
- `/motorrad-verkaufen`: tekst z listami w białych kartach i infografiką z produkcji; po prawej `SideContact`.
- `/motorrad-ankauf`: 3 zdjęcia nad tekstem, „Unser Tipp” w karcie; po prawej `SideContact`.
- `/ablauf`: pięć kroków jako oś czasu z numerami (dekoracja, `aria-hidden`; `<ol>` niesie numerację); po prawej `SideContact`.
- `/kontakt`: adres, dwa numery z WhatsAppem, po prawej formularz (`components/MessageForm.tsx`) na neutralnym szarym tle
  z białymi polami; na Kontakt i Referenzen kolumna formularza jest szersza (pół na pół od 1280 px). „Senden” tylko loguje
  payload do konsoli. Nowy tekst błędu „inquiry” w `form-errors.de.ts`, DO WERYFIKACJI.
- `SideContact`: „Kontaktieren Sie uns”, CTA i „Ihre Vorteile”. Na produkcji przycisk, telefon i lista są wewnątrz `h3`;
  tu poza nagłówkami (diff porównuje sam tytuł).

`/unsere-referenzen`:
- Na telefonie formularz jest przed opiniami; na produkcji po 15 opiniach.
- 15 opinii w dwóch kolumnach o różnej wysokości kart, kolejność z produkcji (też ta krytyczna, ostatnia).
  Model motocykla jest osobnym wierszem; na produkcji jest sklejony z treścią bez spacji („LCSuper”), `model + text`
  daje oryginał, a diff porównuje tę stronę bez spacji.
- Formularz: te same pola co na produkcji, z polem-pułapką na boty. „Senden” tylko loguje payload do konsoli, więc
  nieużyty zostaje produkcyjny komunikat „Sent, Danke!”. Na produkcji przycisk jest wyłączony do wypełnienia pól; tu
  pokazuje błędy, jak w formularzu skupu (nowy tekst „reference” w `form-errors.de.ts`, DO WERYFIKACJI).
- Odznaka mobile.de jest, bo jest na tej stronie produkcji — ma „Stand vom 12.05.2016”, do decyzji przed wdrożeniem.

**Uwaga — sekcje widoczne dopiero po cookies.** Produkcja pokazuje „IHRE VORTEILE BEIM MOTORRAD-VERKAUF”
(8 zalet w karuzeli), „MOTORRAD-KAUFEN” („unser aktuelles Fahrzeugangebot”, „Neu im Angebot”) i
„EINIGE MOTORRÄDER AUS UNSEREM AKTUELLEN BESTAND” dopiero po „Alle akzeptieren”. Pierwsza wersja diffu
czytała HTML bez JS i tych sekcji nie widziała, więc nie ma ich w v2. `content-diff.mjs` renderuje
teraz produkcję z JS, akceptuje cookies i przewija stronę — dla v2 pokazuje te braki (świadomie
nieruszone), v3 je ma.

- Kolejność: hero → zakładki → „Ihre Vorteile” → Motorrad-kaufen → Partner → CTA. Jedyna zmiana względem
  produkcji: „Ihre Vorteile” wyżej (na produkcji pod „Über uns”, w karuzeli po 3). To główne argumenty
  sprzedającego. Pas z dwiema opiniami pod zakładkami usunięty (2026-11-12); opinie są na `/unsere-referenzen`.
  Diff porównuje nagłówki v3 bez kolejności. Ikony zalet są dekoracyjne (na produkcji alt = tytuł pozycji).
- „EINIGE MOTORRÄDER AUS UNSEREM AKTUELLEN BESTAND”: karuzela jest zasilana z API i na produkcji jest teraz
  pusta (na /motorrad też nie ma ofert). W prototypie są szkielety kart (`aria-hidden`), bez wymyślonych danych.

- Styl: ciepła złamana biel (`#F6F5F2`), białe karty z cienką linią, duża ciasna typografia Montserrat,
  tytuły sekcji bez znaczników. Pomarańcz marki w przyciskach, gwiazdkach, punktorach i ikonach. Ciemne (`#141414`) tylko akcenty: znacznik aktywnej zakładki,
  ikona „Motorrad-kaufen”, CTA.
- Hero (układ wg wzoru z referencji, nasze kolory): białe tło; po lewej h1 i h2, po prawej karta formularza —
  jedyne CTA w hero (bez dodatkowych przycisków i linku do opinii). Karta górą równo z nagłówkiem, dołem
  nachodzi na zdjęcie na całą szerokość ekranu. Mobile: nagłówek → niski pas zdjęcia (144 px) → karta
  nachodząca na zdjęcie, żeby formularz był jak najwyżej.
- Zakładki Motorradankauf / Motorradverkauf / Deshalb wir zaraz pod hero, jak na produkcji
  (`components/HomeTabsV3.tsx`). Kompaktowe, mieszczą się na ekranie (strona główna: 1440×900: 544 px,
  1024×768: 644 px, 375×812: 661 px — zawsze poniżej wysokości okna minus header).
  - Strona główna (`variant="classic"`): typowe zakładki jak w segregatorze — rząd na linii bazowej, nieaktywne
    szare i oddzielone liniami, aktywna biała z pomarańczową kreską u góry, połączona z panelem. Ikona obok nazwy
    od 1024 px, węziej ikona nad nazwą (nazwy dzielone, `hyphens: auto`). Bez paska nawigacji pod panelem.
  - `/v4` (`variant="cards"`): przełączniki jako uniesione karty (aktywny ciemny z dziobkiem) i pasek pod panelem.
  - Pod nimi panel: kwadratowe zdjęcie z produkcji po lewej, po prawej h2, tekst i przycisk. Na mobile zdjęcie
    to miniatura 88 px obok tytułu.
  - Listy „Wir kaufen …” jako dwa wiersze tej samej formy (tytuł + pozycje w linii z kwadratowym punktorem),
    bez ✓ i bez kafelków o różnej wysokości.
  - Wszystkie panele leżą w jednej komórce siatki, więc karta ma stałą wysokość i przełączanie nie przesuwa strony.
    Nieaktywne panele są w DOM (treść w HTML jak na produkcji), ukryte przez `visibility: hidden`.
  - `/v4`: pod panelem pasek jak w karuzeli, żeby było widać, że treść się przełącza: segmenty postępu i licznik „1 / 3”
    (`aria-hidden`), „wstecz” (sama strzałka, nazwa poprzedniej zakładki jako `aria-label`) i ciemny przycisk z nazwą
    następnej zakładki; zawija się po ostatniej. Treść wjeżdża z boku w kierunku przełączania. Bez nowych tekstów.
    Poniżej 360 px „dalej” to sama strzałka (nazwa zostaje dla czytników ekranu).
  - Wzorzec ARIA tabs: strzałki, Home i End, roving tabindex. Przyciski pod panelem nie zabierają fokusu,
    można klikać dalej. Przy `prefers-reduced-motion` bez animacji.
- „Ihre Vorteile”: osiem równych białych kafelków, każdy z ikoną w pełnym pomarańczowym kwadracie (ciemna ikona;
  na hover kwadrat ciemnieje, ikona robi się pomarańczowa). Desktop 4 × 2, tablet 2 kolumny, mobile wiersze z ikoną
  po lewej. Bez wyróżnionych kafelków i bez numerów.
- Partner: w kartach tylko logotypy (większe), opisy pod kartami, mniejsze i cichsze.
- CTA: tytuł, telefon i przycisk wyśrodkowane w pionie; tekst przycisku się nie łamie (kolumna ma jego szerokość).
- Header i stopka v3 (te same komponenty co v2, zmiany tylko przy `.theme-v3` / `variant="v3"`):
  - mniejsze logo (36 px mobile, 44 px desktop);
  - menu mobilne na cały ekran (dialog): pasek z logo i zamknięciem, duże pozycje z liniami, podmenu
    rozwijane strzałką, na dole telefon jako przycisk i WhatsApp. Blokuje przewijanie strony, fokus w środku
    (Tab krąży), Escape zamyka i wraca na przycisk menu. axe na otwartym menu: 0 naruszeń;
  - stopka: górny rząd (obietnice i poradniki) na białym pasie, z dużymi tytułami bez kreski; dolny rząd to spis linków,
    mniejszy i cichszy, z pomarańczową linią pod tytułem; linki w obu rzędach na hover z pomarańczowym podkreśleniem;
  - stopka: „Ihre Vorteile:” po lewej w 3 kolumnach, ta sama siatka, mniejsze ikony i tekst; CTA
    („Möchten Sie ihr Motorrad verkaufen?” w jednej linii, przycisk, telefon, WhatsApp) po prawej; dolny pasek
    (linki prawne, copyright, social) ciemny `#141414`.
- Radius 0 wszędzie w v3 (karty, pola, przyciski, zdjęcia, menu, header i stopka): `styles/theme-v3.css`,
  `<Layout theme="theme-v2 theme-v3">`.
- Bez znaczników sekcji typu „■ ETYKIETA”: „MOTORRAD-KAUFEN”, „IHRE VORTEILE…” i „PARTNER” to zwykłe tytuły
  sekcji; „Neu im Angebot” to tekst z gwiazdką, bez tła pigułki.
- CTA: ciemna karta jak w v2 (tytuł, „Wir kaufen es!”, telefon, przycisk), bez pomarańczowej krawędzi.
- Hero na `/` (od 2026-11-16) wg Figmy `63:5140`: zdjęcie salonu Moto-Top z pliku Figmy
  (`public/images/v3/hero-showroom.jpg`, alt produkcyjny „main-slider-image”) i kształt `hero-shape.svg`.
  Poprzednie zdjęcie z Unsplash (`v3/rider-road.jpg`, Gerhard Siebert, https://unsplash.com/photos/CagrGTDlyDA)
  zostaje w repo dla `/v5`-owej historii, na `/` nie jest już używane. Reszta to zdjęcia z moto-top.de.
- Przy okazji poprawiona wspólna stopka: „Ihre Vorteile:” w 7 kolumnach wychodziło poza ekran przy 1024 px
  (także w v2) — 7 kolumn dopiero od 1280 px.

## Skąd treść

`content/*.de.ts` są wygenerowane z produkcji (`__NEXT_DATA__` home i /ankaufsformular oraz
`https://moto-top.de/locales/de/secondStepForm.json`), więc teksty, literówki i spacje są 1:1.
Nowe teksty są tylko w dwóch plikach oznaczonych „DO WERYFIKACJI”:
`content/form-errors.de.ts` (komunikaty błędów) i `content/a11y.de.ts` (skip link, etykiety niewidoczne).

## Stan (2026-11-09)

- axe: 0 naruszeń na wszystkich widokach (`/`, `/v2`, `/unsere-referenzen` także z błędami, otwarte menu mobilne,
  każdy krok obu formularzy, stan błędów i otwarty tooltip).
- Klawiatura: krok 1→5 przechodzi; Weiter z błędami daje fokus na pierwszym błędnym polu,
  zmiana kroku przenosi fokus na stepper i zmienia tytuł dokumentu, tooltip otwiera Enter i zamyka Escape.
- Treść: `/`, `/ankaufsformular` i `/unsere-referenzen` zgodne z produkcją (na `/` tylko „Ihre Vorteile” wyżej).
  `/v2` nie ma sekcji widocznych po cookies. Kroki 2–5 porównane tylko przez kod (teksty ze słownika produkcji).
- Brak poziomego scrolla na 320 px i przy zoomie 200%; cele dotykowe ≥ 44 px na 375 px.

## Decyzje i odstępstwa (do przejrzenia)

- Obrys pól `--border-field #8A8A93` zamiast `rgba(0,0,0,.08)` z DS (ten ma ~1.2:1, WCAG 1.4.11 wymaga 3:1).
- Fokus: niebieski obrys 2 px wszędzie; na ciemnym pasie biały (niebieski ma tam 2.74:1).
- Wielkość pól z tokenów: 56 px na mobile, 44 px od 768 px. Tekst pól 16/18 px (14 px z DS powoduje zoom na iOS).
- Alt zdjęcia w hero „main-slider-image” zostawiony — do decyzji.
- Krok 1: „Weiter” aktywny i pokazuje błędy (na produkcji wyłączony do czasu wypełnienia).
- Pickery miesiąc/rok: dwa natywne selecty. Zakres lat HU: −5…+3 (produkcja bez limitu).
- Pola warunkowe z produkcji, których nie było w briefie: „Herkunftsland” (Importfahrzeug = Ja)
  i „Art der Nutzung” (Kommerzielle Nutzung = Ja). Obie etykiety pochodzą ze słownika produkcji,
  ale na produkcji są tylko placeholderem.
- Kafel „Schäden / Mängel” w kroku 4 pokazuje się warunkowo, jak na produkcji.
- Anrede: produkcja nie ma etykiety „Anrede” — grupę Frau/Herr nazywa istniejący nagłówek „Kontakt”.
- Numery telefonu jako linki `tel:` (na produkcji zwykły tekst), też na `/kontakt` i w `SideContact`.
- Stopka: pasek prawny przeniesiony pod pas „Ihre Vorteile”; pionowe kreski „|” to separatory.

## Podstrony z produkcji, których jeszcze nie ma w prototypie (przegląd 2026-11-30, aktualizacja)

Źródło: https://moto-top.de/sitemap.xml (40 adresów) + robots.txt + build manifest + linki ze stopki.

Są w prototypie: `/`, `/ablauf`, `/ankaufsformular`, `/kontakt`, `/motorrad`, `/motorrad/[id]` (5 ofert), `/motorrad-ankauf`, `/motorrad-verkaufen`, `/uber-uns`, `/unsere-referenzen`, `/impressum`, `/ankauf-motorrad-berlin` (wzór miasta), `/motorradankauf-aprilia` (wzór marki), `/thankyou/[context]`, strona 404 (+ `/v2`, `/v4`, `/v5`).

Brakuje:

- **12 pozostałych miast** i **9 pozostałych marek** — w stopce i na `/sitemap` linkują do Berlina / Aprilii; szablon `pages/[landing].tsx` gotowy, wystarczą dane z produkcji w `content/landings.de.ts`.
- **Ukryte kroki po formularzu** (robots.txt, wymagają `hashId`): `/addPhoto/[hashId]`, `/secondStepForm/[hashId]`, `/contractForm/[hashId]`.
- Poza zakresem: poradniki w stopce (estimoto.de/ratgeber), „Moto-top Transport” (transport.moto-top.de), „Cookies verwalten” (`#`).

Zrobione od pierwszego przeglądu: `/impressum`, `/agb`, `/datenschutzerklaerung`, `/sitemap`, `/wir-kaufen-dein-motorrad`, `/unfall-motorrad-verkaufen`, Berlin, Aprilia, 404, `/thankyou/[context]`.

## Zmiany 2026-12-08

- Dokumentacja do przekazania prototypu dalej (np. agentowi przenoszącemu design na produkcję):
  - `AGENTS.md` — od czego zacząć, zasady (treść 1:1, DO WERYFIKACJI, radius 0, kolory), co obowiązuje, a co jest
    archiwum (`/v2`, `/v4`, `/v5`, warianty z adresu, pasek prototypu), struktura i dane do zastąpienia;
  - `CLAUDE.md` — wskazuje na `AGENTS.md` (Claude Code czyta go automatycznie);
  - `DESIGN.md` — specyfikacja obecnego designu: tokeny, typografia, odstępy, progi, komponenty, mapa stron,
    interakcje, dostępność;
  - `OPEN-QUESTIONS.md` — wszystkie sprawy „DO WERYFIKACJI” i decyzje przed produkcją w jednym miejscu;
  - `screenshots/final/` — zrzuty obowiązującej wersji: każda strona i każdy krok formularza na 402 i 1280 px
    (`npm run screenshots:final`, skrypt `scripts/screenshots-final.mjs`).
- `scripts/flow.mjs` i `scripts/keyboard.mjs` dopasowane do obecnego formularza: miesiąc i rok to nasze Selecty
  (wybór strzałkami, bez wpisywania), bez pola Frau/Herr.

## Zmiany 2026-12-07

- Nagłówek na desktopie: usunięty numer telefonu (z ukośną kreską) z prawej strony paska. Telefon zostaje w menu na telefonie, w stopce i na stronie kontaktu.
- Formularz `/ankaufsformular`, krok 5 („Kontakt”): usunięty wybór formy zwrotu „Frau / Herr” (był wymagany) razem z wymogiem w walidacji. Nagłówek „Kontakt” zostaje. Dane wysyłane z formularza nie mają już pola `gender` — **do sprawdzenia**, czy backend produkcji go nie wymaga.
- Lokalnie: w `.claude/launch.json` dodana konfiguracja `moto-top-3101` (ten sam serwer na porcie 3101), bo port 3100 bywa zajęty przez inną kopię prototypu.

## Zmiany 2026-12-03

- Strona główna: opinie z Google we własnej sekcji zaraz pod zakładkami (Motorradankauf / Motorradverkauf / Deshalb wir), przed „Ihre Vorteile” — `components/HomeReviews.tsx`. Najpierw były w sekcji „Partner” nad logotypami; przeniesione na prośbę zespołu. **DO WERYFIKACJI** (nowa sekcja, nowe teksty w `homeReviewsUi` w `content/google-reviews.de.ts`). Tytuł sekcji „Das sagen unsere Kunden” to `<p>` — struktura nagłówków bez zmian.
  - Z trzech porównanych wariantów (typowa wtyczka, karuzela kart, duża ocena) zespół wybrał „dużą ocenę”; pozostałe i grupa „Opinie” w pasku prototypu usunięte.
  - Po lewej ciemna karta (tło `--dark` #2B2B2B, jak karta CTA „Möchten Sie ihr Motorrad verkaufen?”): „G”, 4,9 von 5, gwiazdki, „aus 135 Rezensionen auf Google”, przycisk „Alle Rezensionen auf Google”. Na telefonie i tablecie nad kartami.
  - Obok przewijany rząd wszystkich 9 opinii z pliku: 3 widoczne na desktopie, 2 na tablecie, 1 z kawałkiem następnej na telefonie (przesuwanie palcem). Strzałki w lewo i w prawo przy tytule od 640 px; strzałka na końcu listy jest wyłączona.
  - Karty jak na Google: kolorowe kółko z inicjałem (jak domyślne awatary Google), pełne imię i nazwisko, gwiazdki, data, „G”, tekst 1:1 i link „Auf Google ansehen” (przy skróconych „Weiterlesen auf Google”). Na desktopie mniejszy tekst opinii (13,5 px).
  - Pod spodem zdanie o pochodzeniu opinii („Die Bewertungen stammen aus unserem Google-Unternehmensprofil …”) — w Niemczech wymagane przy pokazywaniu opinii (UWG § 5b ust. 3); treść do sprawdzenia przez prawnika.
  - Dane nadal przepisane ręcznie z Google (stan 2026-11-30). W produkcji: Google Places API (średnia, liczba i do 5 opinii wybranych przez Google, ze zdjęciami profilowymi; wymagane oznaczenie Google) albo Google Business Profile API (wszystkie opinie z odpowiedziami firmy). Gotowy widżet ładuje skrypt z zewnątrz, więc w Niemczech dopiero po zgodzie w banerze cookies.
- Wybrane wersje strony głównej ustawione jako domyślne (`DEFAULTS` w `pages/index.tsx`): **hero 3** (na desktopie wygląda jak hero 1, na telefonie ciemne tło ze skosem pod zdjęciem), **sekcja pod hero 3** (stacked), **taby 1**. Pasek prototypu ukryty (`SHOW_PROTOTYPE_BAR = false`); opcje zostają i dalej działają z adresu, np. `/?hero=1`, `/?sekcja=1`, `/?taby=2`. Nieznana wartość w adresie daje wersję domyślną.
- Social proof w hero na telefonie i tablecie (do 1023 px) przeniesiony pod formularz, na ciemne tło hero 3, wyśrodkowany i tylko z 3 osobami (Björn E., Manuel F., Ines R.; cytaty zmieniają się po kolei między nimi). Od 1024 px bez zmian: pod nagłówkiem, 4 osoby. Na ciemnych tłach awatar „M” jest grafitowy zamiast czarnego, bo czarny znikał. W hero 1 (pomarańczowe tło) i hero 4 (białe) kolory dopasowane do tła.
- Stopka (wszystkie strony): pod „Ihre Vorteile” plakietka z oceną Google — `components/GoogleRatingBadge.tsx`: „G”, „Google-Bewertung”, 4,9 i gwiazdki, link „135 Rezensionen ansehen” do wizytówki (cała plakietka jest jednym linkiem). **DO WERYFIKACJI** (nowy element, teksty w `footerRatingUi`).
- **Ocena i opinie z Google na żywo (przygotowane, jeszcze nie włączone).** Jedno źródło danych dla hero, sekcji opinii, `/unsere-referenzen` i stopki: `lib/useGoogleRating.ts` pyta `/api/google-rating` (`pages/api/google-rating.ts`), a ta trasa pyta Google Places API (New), „Place Details”: ocena, liczba opinii i do 5 opinii (tekst w oryginale, data, zdjęcie i link do profilu autora — Google wymaga ich pokazania).
  - Bez klucza (tak jest teraz) trasa zwraca `source: "static"` i wszędzie zostają dane przepisane ręcznie (stan 2026-11-30). Przy błędzie Google tak samo.
  - Żeby włączyć: w Google Cloud projekt z rozliczeniem, włączone „Places API (New)”, klucz API ograniczony do tego API; ID miejsca Moto-Top (Place ID Finder Google). Na Vercelu dwie zmienne: `GOOGLE_PLACES_API_KEY` i `GOOGLE_PLACE_ID` (wzór w `.env.example`), potem nowy deploy. Klucz tylko po stronie serwera — nie trafia do przeglądarki.
  - Z kluczem: liczby (4,9 / 135) wszędzie z Google; sekcja opinii na stronie głównej pokazuje 5 opinii wybranych przez Google ze zdjęciami autorów; cytaty w hero zostają wybrane przez nas; `/unsere-referenzen` nadal pełna lista ręczna (Google daje tylko 5).
  - Odpowiedź trzyma CDN Vercela 1 godz. (`CACHE_SECONDS`), więc Google dostaje najwyżej ok. 24 zapytania na dobę. **Do sprawdzenia:** koszt w cenniku Google (pole `reviews` to droższy poziom „Place Details”) i czy takie przechowywanie zgadza się z warunkami Google Maps Platform.
  - Sprawdzone testem z udawaną odpowiedzią Google (mapowanie pól, nagłówki zapytania, powrót do danych stałych przy błędzie 403); na prawdziwym kluczu jeszcze nie.
- `.gitignore`: dodane `.env` i `.env*.local` (klucze tylko lokalnie i na Vercelu).
- Menu główne (desktop i telefon): nowa pozycja **„Transport”** → https://spedimoto.de/ (dawniej Moto-Top Transport) — na desktopie przed „Kontakt”, na telefonie po „Motorrad kaufen”. **DO WERYFIKACJI** (nie ma jej na produkcji). Linki „Moto-top Transport” w dolnym pasku stopki i „Motorradspedition” w „Nützliche Links” nadal prowadzą do transport.moto-top.de jak na produkcji (strona działa). Etykiety menu nie łamią się już na dwie linie; przy 1100–1279 px ciaśniejsze odstępy i 14 px.
- Nagłówek na desktopie (od 1100 px): telefon mniejszy (16 → 14 px, ikona 16 px), pomarańczowa ukośna kreska krótsza (44 → 32 px) i bliżej linków, linki menu gęściej (odstęp z boków 8 → 6 px, bez przerwy między pozycjami).
- `/agb` (i wspólny `LegalArticle`): spis treści w 2 kolumnach czytanych z góry na dół (od 768 px), ciaśniej (14 px, mniejsze odstępy). Numeracja z produkcji ma dwie części — AGB 1–10 i „Disclaimer” 1–3 — a słowo „Disclaimer” było doklejone na końcu akapitu 10 b), więc w spisie po „10.” szło znowu „1.”. Teraz spis dzieli się na grupy tam, gdzie numeracja zaczyna się od nowa (druga z podpisem „Disclaimer”), a w treści „Disclaimer” jest osobnym śródtytułem (tekst bez zmian, tylko struktura). `/datenschutzerklaerung` — jedna grupa, też 2 kolumny.
- Hero na desktopie: to samo zdjęcie salonu co na telefonie (Figma 146:2624, `public/images/hero-m/hero3-showroom.webp`, 1200 × 800) zamiast starego `v3/hero-showroom-2.webp`. Zdjęcie jest jasne (białe ściany i sufit), więc mocniejszy overlay: od lewej ciemno pod nagłówkiem (82 % → 20 % w prawo) plus lekkie przyciemnienie od góry; kadr niżej (więcej motocykli, mniej sufitu). Uwaga z wcześniej nadal aktualna: zdjęcie z Figmy wygląda na wygenerowane i może pokazywać motocykle spoza salonu — DO WERYFIKACJI.
- Hero na telefonie i tablecie (hero 3, domyślne): biały pas z nagłówkiem wyższy o 12 px u góry i u dołu (36 / 44 px), nagłówek 28 px zamiast 24 px (przy 360 px nadal w 2 liniach).
- Sekcja pod hero (wersja 3), telefon i tablet: obie karty z jasnoszarą ramką z design systemu (`--v3-line`), cieńsza pomarańczowa ramka wokół „Wir kaufen hauptsächlich” (8 → 4 px), odstęp między kartami 24 px, zdjęcia w obu kartach tej samej wysokości (kadr 2:1; sprawdzone we wszystkich 3 zakładkach).
- Strona główna, „Einige Motorräder aus unserem aktuellen Bestand”: wydzielone z sekcji „Motorrad-kaufen” do własnego białego pasa na całą szerokość (strona ma ciepłą szarość) z linią `--v3-line` u góry i u dołu; karty z szarą linią jak reszta kart. Próbowane i odrzucone: ciemny pas (#2B2B2B) i jasnopomarańczowy (#FFF3E6). Nagłówki bez zmian (h3).
- Karty motocykli na stronie głównej: tytuł czarny, cena w pomarańczu primary (#FF8300), pomarańczowe ikonki przebiegu i rocznika, mały pomarańczowy przycisk 40 × 40 px ze strzałką w prawym dolnym rogu w jednym rzędzie z przebiegiem i datą (prowadzi do `/motorrad/[id]`; nazwa dla czytników „Zum Angebot: tytuł oferty”; przy najechaniu na kartę strzałka przesuwa się o 2 px). Pełny przycisk „Zum Angebot” był za mocny. **DO WERYFIKACJI:** nazwa przycisku dla czytników; kontrast ceny #FF8300 na białym ok. 2,3:1 — poniżej AA nawet dla dużego tekstu.
- Partner Estimoto: nowe oficjalne logo z estimoto.de (`/images/estimoto-logo.png` → `public/images/partners_estimoto.png`, PNG 521 × 99 z przezroczystym tłem; SVG na stronie nie ma). Stare `estimoto_Logo_1x.png` zostaje tylko w archiwalnym `/v2`.
- Stopka na telefonie (do 767 px): bez akordeonów — wszystkie grupy (Kostenlose Bewertung, Schnelle Abwicklung, Interessantes, Nützliches, miasta, marki, unsere Dienstleistungen) odsłonięte jak kiedyś, tylko mniejsze: tytuły i teksty 13 px, linki 13 px (wysokość 28 px). Linki miast i marek bardzo małe (12 px, wysokość 24 px), jeden pod drugim. Desktop bez zmian.
- Podstrona oferty `/motorrad/[id]`: wiersz „Marke, Modell” w tabeli danych w tym samym układzie co reszta (etykieta po lewej, wartość po prawej) zamiast etykiety nad wartością. Długie nazwy łamią się między słowami (sprawdzone przy 360 px na wszystkich ofertach).
- `/motorrad`, karty ofert: nazwa motocykla w pomarańczu primary (#FF8300), pomarańczowe ikonki w chipach, nowa ikonka licznika przy przebiegu (ta sama co na stronie głównej, wydzielona do `components/GaugeIcon.tsx`). **DO WERYFIKACJI:** kontrast nazwy #FF8300 na białym ok. 2,3:1 — poniżej AA (wcześniej ciemniejszy pomarańcz 4,6:1).
- `/unsere-referenzen`, ramka „Herzlichen Dank für ihr Vertrauen”: tło `--dark` (#2B2B2B) zamiast #141414 — jak karta „4,9 von 5” pod nią i karta CTA.
- `/unsere-referenzen`, karta „4,9 von 5”: mniejsza — ocena 44 px zamiast 64 px, „von 5” 16 px, gwiazdki 20 px, liczba opinii i przycisk 14 px, „G” 40 px wyrównane do góry bloku z oceną, mniejsze odstępy. Karta na stronie głównej bez zmian.
- `/motorrad-ankauf`, panel boczny: pod „Kontaktieren Sie uns” i „Ihre Vorteile” ta sama karta z opiniami Google co na `/motorrad` (`SideReviews`). **DO WERYFIKACJI.**
- Opinie (strona główna, panel `/motorrad`, `/unsere-referenzen`): usunięte zdanie „Die Bewertungen stammen aus unserem Google-Unternehmensprofil …” na prośbę zespołu. **Do sprawdzenia z prawnikiem:** UWG § 5b ust. 3 wymaga informacji, czy i jak firma sprawdza, że opinie pochodzą od klientów; tekst zostaje w `homeReviewsUi.note`, gdyby trzeba go było przywrócić.
- Formularz `/ankaufsformular`, kroki 2–5: usunięta pomarańczowa linia pod aktywnym krokiem w stepperze (zostaje ciemne tło kroku i pomarańczowy znacznik z numerem).
- Stopka: blok „Möchten Sie ihr Motorrad verkaufen?” większy (mniej pustego miejsca) — tytuł 24 / 28 / 34 px (telefon / od 1024 / od 1280), „Wir kaufen es!” 20–22 px, przycisk w rozmiarze „l” z wysokością 56 px, telefon 22–24 px, WhatsApp 17 px.
- `/motorrad`, panel boczny: pod „Wieso Moto-Top?” karta z opiniami Google w schemacie strony głównej — `components/SideReviews.tsx`: ciemny pasek z oceną (tło jak karta CTA, link do Google), pod nim jedna opinia naraz (karta jak na stronie głównej) ze strzałkami i licznikiem „1 / 9”, link „Alle Rezensionen auf Google” i informacja o pochodzeniu opinii. **DO WERYFIKACJI.** Dane z `useGoogleRating` (z Google, gdy jest klucz).
- `/unsere-referenzen`: opinie z Google w designie strony głównej — duża ciemna karta „4,9 von 5” (wersja pozioma: „G” | ocena | przycisk „Alle Rezensionen auf Google”), pod nią wszystkie 9 opinii jako karty jak na stronie głównej (2 kolumny od 640 px) i informacja o pochodzeniu opinii. Karta z oceną wydzielona jako `ScoreCard` w `components/HomeReviews.tsx` (ta sama na stronie głównej).
- Logo „G” Google wydzielone do `components/GoogleG.tsx` (używają go social proof w hero i opinie).

## Zmiany 2026-12-02

- Strona główna, wszystkie wersje hero: social proof z Google pod nagłówkiem (h2) — `components/HeroProof.tsx`. **DO WERYFIKACJI** (nowy element i nowe teksty).
  - Rząd awatarów (inicjały 4 klientów, których cytaty pokazujemy, w kolorach Moto-Top) + znak „G” Google, obok gwiazdki, „4,9 von 5” i „135 Rezensionen auf Google” — całość linkiem do wizytówki Google. Dane jak w `content/google-reviews.de.ts` (stan 2026-11-30); przy wdrożeniu powinny przyjść z Google Places API.
  - Pod spodem krótki cytat z prawdziwej opinii 5/5 (fragmenty 1:1, nazwisko skrócone do inicjału): Björn E., Manuel F., Ines R., Thomas K. Co 5 s następny cytat, a awatar jego autora podskakuje i dostaje pomarańczową obwódkę. Klik w awatar pokazuje jego cytat i zatrzymuje zmianę. Najechanie i fokus wstrzymują; przycisk pauzy zaraz za podpisem (WCAG 2.2.2). Przy „ograniczonym ruchu” cytaty stoją. Wysokość nie skacze (wszystkie cytaty w jednej komórce siatki).
  - Kolory z kontekstu: na ciemnym zdjęciu (hero 1/3/4 od 1024 px) jasny tekst, na białym (telefon, hero 2) ciemny; na telefonie w hero 1/3/4 wyśrodkowane. Kółka to wyjątek od radius 0 (jak pigułki tabów). Do 379 px mniejsze kółka, żeby awatary i ocena zmieściły się w jednym wierszu.
  - Do decyzji: czy pokazujemy imiona klientów (choćby skrócone) i logo Google; czy cytaty mają się zmieniać, czy wystarczy jeden.

## Zmiany 2026-12-01

- Strona główna: czarny pasek prototypu nad nagłówkiem (`components/VersionBar.tsx`) przełącza wersje sekcji pod hero. Wybór jest w adresie: `/` to wersja 1, `/?sekcja=2` to wersja 2. Teksty paska są po polsku, bo to narzędzie dla zespołu, nie treść strony.
  - Wersja 1: dotychczasowy wariant „center” (Figma 113:334).
  - Wersja 2: nowy wariant „duo” (Figma 111:145), czyli szeroka karta ze zdjęciem salonu, pomarańczowym skosem i ramką „Wir kaufen hauptsächlich” oraz wąska karta z listą „aber auch” pod zdjęciem. Teksty list 1:1 z produkcji; druga lista ma 5 pozycji jak na produkcji (w Figmie 4). Na mobile karty są jedna pod drugą.
  - Wersja 3 (`/?sekcja=3`): wariant „stacked” (Figma 113:421), czyli te same dwie karty jedna pod drugą co w /v5 (Figma 113:267; kształty z Figmy identyczne jak w `public/images/v5/`). Nagłówek i opis jak w wersjach 1 i 2, bez pomarańczowej końcówki opisu z /v5.
    - Poprawki: obie karty mają po 403 px wysokości. Dolna karta to lustrzane odbicie górnej: biała część po lewej ma skos o tych samych wymiarach co pomarańczowy u góry (387,5 px u góry, 552,4 px u dołu). Skos robi `clip-path` na zdjęciu, a nie biały klin. Zdjęcie jest bez przyciemnienia, a pozycje drugiej listy mają większe odstępy. Na mobile wszystko jest o stopień mniejsze: nagłówek, opis, przycisk, zdjęcia (2:1) i listy. /v5 bez zmian.
  - Wersja 4 (`/?sekcja=4`, bez Figmy, inspiracja od zespołu: przegląd usług w siatce): `components/HomeGridV4.tsx`. Bez zakładek, cała treść trzech zakładek widoczna od razu w siatce z cienkich linii. Komórki z tekstem (ikona w kwadracie, kicker, h2, opis, przycisk) i ze zdjęciem (na przesuniętej pomarańczowej „płycie”) idą na przemian, a listy „Wir kaufen …” są osobnym rzędem pod Motorradankauf. Teksty, h2, zdjęcia i linki 1:1.
  - Wersja 5 (`/?sekcja=5`, bez Figmy, inspiracja: karty z timerem): wariant „autoplay”. Zakładki i nagłówek jak w wersji 1, pod nimi jedno zdjęcie na środku i dwie karty po bokach. Aktywna karta jest podświetlona, a pasek postępu na jej dole po 6 s przełącza kartę i zdjęcie; kliknięcie karty wybiera ją od razu. Timer stoi, gdy zakładka jest ukryta, sekcja jest poza ekranem, kursor lub fokus jest nad kartami, ktoś wcisnął pauzę (przycisk w rogu zdjęcia) albo system ma „ograniczony ruch”. Nowe teksty dla czytników ekranu (pauza/wznowienie) w `content/a11y.de.ts` — DO WERYFIKACJI.
  - Przyciski w pasku mają krótkie etykiety „1”–„5”; nazwa grupy dla czytników ekranu: „Wersja sekcji pod hero:”.

### Formularz /ankaufsformular, kroki 2–5 (2026-12-01)

- Ciemny pas z breadcrumbem i h1 jest usunięty z kroków 2–5. h1 z tym samym tekstem zostaje w kodzie jako niewidoczny (`visually-hidden`), więc struktura nagłówków się nie zmienia. Krok 1 bez zmian.
- Formularz jest o stopień mniejszy: kolumna 720 → 640 px, pola na mobile 56 → 48 px (od 768 px zostaje 44 px, minimum dla dotyku), tekst w polach 16 px (mniej powoduje zoom na iOS). Mniejsze są też odstępy, nagłówek kroku (24 → 20 px), opisy i przyciski (44 px, 16 px).
- Pasek kroków jest niższy (76 → 56 px), a kroki różnią się kolorem: ukończone jasnopomarańczowe z pomarańczowym znacznikiem ✓, aktywny ciemny (#2b2b2b) z białym tekstem, pomarańczowym znacznikiem i pomarańczową belką, przyszłe szare. Na mobile pasek postępu jest grubszy (6 px). `Stepper` dostał `tone="strong"`.
- „Ihre Vorteile beim Motorrad-Verkauf”: ikony heroicons w pomarańczowych kwadratach zastąpione ilustracjami z Figmy (130:507), `public/images/vorteile/`. Pole ikony ma 70 × 70 px, a na mobile 56 × 56 px. Położenie każdej grafiki w polu jest jak w projekcie. PNG zmniejszone z 1024 do 210 px (3×).
- Kciuk z Figmy (137:689, `public/images/vorteile/daumen.png`, 240 px) zastępuje heroicons w dwóch miejscach. Na stronie głównej, przy „Natürlich verkaufen wir auch Motorräder!”, zastępuje kciuk w ciemnym kółku i ma 64 px, a od 1024 px 80 px. Rysunek jest wyrównany do lewej krawędzi tekstu. Na `/thankyou/accepted` ma 112 px.
- „Unser Tipp” na `/motorrad-ankauf` (`styles/Subpage.module.css`) dostał nowy wygląd, bez pomarańczowej kreski z lewej. To teraz ciemna karta z pomarańczowym klinem w prawym górnym rogu. Żarówka stoi na lekko pomarańczowym polu, a „Unser Tipp:” jest pomarańczowym nadtytułem wersalikami. Tekst bez zmian.
- `/kontakt`: lewa kolumna to jeden box. U góry są adres i e-mail, pod cienką linią dwie linie telefoniczne (Motorrad-Ankauf i Motorrad-Verkauf). Obok siebie stoją od 640 px, a jedna pod drugą przy 1024–1279 px i na telefonie. Ikony to same kontury bez kwadratów. Tytuły linii (h3) są małym szarym nadtytułem wersalikami. Teksty i linki bez zmian.
- Partnerzy (`components/PartnersV3.tsx`, strona główna i Über Uns): zamiast Moto-Top Transport jest Spedimoto. Logo pochodzi ze spedimoto.de (`public/images/partners_spedimoto.png`, 361 × 63), a link prowadzi na https://spedimoto.de/. Opis `spedimoto_desc` w `content/common.de.ts` jest nowy i oznaczony DO WERYFIKACJI. Na spedimoto.de jest napisane, że firma to dawny Moto Top Transport („vorher”). /v2 bez zmian.
- Sekcja pod hero, karta „Wir kaufen hauptsächlich”: nowe zdjęcie salonu z logo Moto-Top na ścianie (`public/images/v3/tabs-ankauf-showroom-logo.jpg`, 1360 × 1020). Kadr ustawiony na `20% 50%` (pole `img.position` w `HomeTabsV3.tsx`), więc logo nie ucina się w wąskim polu wersji 5. W wersji 3 dolna karta „aber auch” pokazuje teraz własne zdjęcie grupy zamiast drugi raz zdjęcia salonu. Od 2026-12-02 jest to zdjęcie cruiserów w salonie (`public/images/v3/tabs-ankauf-cruiser.webp`, 954 × 621, kadr `50% 42%`, pole `showcaseImg`). Pozostałe wersje nadal mają `tabs-ankauf-older.jpg`.
- Wersja 3, telefon (< 640 px): zakładki Motorradankauf / Motorradverkauf / Deshalb wir jako segmenty na szarym tle — bez ramek, etykiety w całości (bez dzielenia wyrazów), szerokość wg długości etykiety, aktywna biała z pomarańczową kreską. Poniżej 360 px etykiety znów się dzielą.
- Hero 3 i 4 w przełączniku (`?hero=3`, `?hero=4`) — układy tylko na telefon i tablet (< 1024 px) wg Figmy 146:2624 i 146:3008; od 1024 px wyglądają jak hero 1. Wspólne: biały pas z wyśrodkowanym nagłówkiem, druga linia „Motorrad verkaufen ?” na pomarańczowo (ten sam tekst h1, tylko podzielony na dwie linie). Hero 3: niski pas zdjęcia salonu, karta formularza z pomarańczową ramką 3 px nachodzi na zdjęcie, ciemne tło #141414. Hero 4: bez zdjęcia, za kartą pomarańczowy skos z Figmy (`public/images/hero-m/hero4-shape.svg`), ramka 2 px. Na tablecie karta ma max 560 px. Uwaga: pomarańcz #FF8300 na białym ma kontrast ok. 2,3:1 (poniżej 3:1 dla dużego tekstu) — tak jest w Figmie, DO WERYFIKACJI.
- Hero 3 zaktualizowane wg nowej wersji Figmy 146:2624: większy nagłówek (24 px), wyższe zdjęcie salonu z ciemnym skosem u dołu (`public/images/hero-m/hero3-wedge.svg` jako wzór, w CSS clip-path), karta nachodzi 59 px na zdjęcie. Zdjęcie z Figmy (`public/images/hero-m/hero3-showroom.webp`, 1200 × 800) tylko na telefonie/tablecie; wygląda na wygenerowane/przerobione i pokazuje inne motocykle niż prawdziwy salon — DO WERYFIKACJI przed produkcją.
- Hero 1 na telefonie/tablecie (< 1024 px) dostało układ hero 3 (nagłówek, nowe zdjęcie ze skosem, karta nachodząca na zdjęcie), ale z pomarańczowym tłem i pomarańczowym skosem zamiast czarnych. Desktop hero 1 bez zmian. Poprzedni mobilny układ hero 1 (formularz na całą szerokość, zdjęcie pod nim) już nie jest używany.
- Ikony zakładek z Figmy: Motorradankauf — motocykl (151:3667), Motorradverkauf — banknot (150:3581), Deshalb wir — serce (150:3556). Pliki w `public/images/tabs/` (ciemne + pomarańczowe; wersje `-hell` z białym zamiast ciemnego na czarną aktywną pigułkę). Z serca usunięte białe tło kadru, motocykl wpasowany w ten sam kadr 62 × 62 co pozostałe. Rozmiar 50 px na desktopie, 42 px na telefonie (sam rysunek ok. 30–35 px). Siatka w wersji 4 zostaje z ikonami heroicons.
- Taby, wersja 1 (desktop, od 1024 px): pod zakładkami linia 1 px (#d4d4d8) na całą szerokość sekcji — widać, co obejmują taby. Zakładki zostają wyśrodkowane. Na telefonie bez zmian (tam linia/segmenty już były).
- Formularz, krok 4 „Bilder”: kafelki z przykładami zdjęć zawsze na pełną szerokość formularza (jak pole „Fotos hochladen”) — od 600 px w jednym rzędzie, 3 lub 4 równe kolumny zależnie od kafelka „Mängel” (wcześniej 4 kolumny na sztywno i pusta przy 3 kafelkach). Teksty wyśrodkowane. Na telefonie 2 kolumny, nieparzysty ostatni kafelek na całą szerokość z niższym obrazkiem.
- `/kontakt` jeszcze prostszy: nagłówek „Kontaktieren Sie uns!” (h2 bez zmian) w środku karty, 22–24 px; jedna biała karta, wszystko pod sobą — adres, e-mail, potem „Motorrad-Ankauf” i „Motorrad-Verkauf” (h3 bez zmian) z numerem i linkiem WhatsApp. Bez linii podziału i kapitalików; tekst 15 px (wcześniej 17–20 px). Ikona tylko przy linkach WhatsApp; numery telefonów i e-mail w pomarańczu primary #FF8300 (półgrube) — kontrast z białym ok. 2,3:1, poniżej 4,5:1, DO WERYFIKACJI (ciemniejsza opcja: `--mt-orange-text`). Teksty i linki 1:1.
- Strona podziękowania po wysłaniu zgłoszenia (`/thankyou/ankauf`, „Vielen Dank!”): ikona check z Figmy 154:3703 (`public/images/thankyou/check.png`, 240 px, wyświetlana 96 px) zamiast heroicons. „Angebot angenommen” zostaje z kciukiem, „abgelaufen” z zegarem.
- Wszystkie selecty jako nasz `Select` (react-select) — bez systemowej listy przeglądarki: miesiąc/rok w formularzu (Erstzulassung, HU gültig bis — `MonthYearPicker`) i sortowanie na `/motorrad`. Etykiety jak wcześniej (label htmlFor / aria-labelledby z ukrytym „Monat” / „Jahr”). Uwaga: sortowanie na `/motorrad` w prototypie nadal nie zmienia kolejności ofert (tak było też z natywnym selectem).
- Hero: rozwinięte menu ostatniego selecta („Allgemeiner Zustand”) nie jest już ucinane na dolnej krawędzi hero (telefon i desktop). Sekcje hero mają `overflow: visible` i `z-index: 2`; zdjęcie i pomarańczowe kształty przycina osobna warstwa `.heroDeco`.
- Pasek prototypu zwijany: przycisk „Zwiń / Rozwiń”, po zwinięciu jeden wiersz ze skrótem (np. „Hero 3 · Sekcja 3 · Taby 1”). Stan zapamiętany w przeglądarce (localStorage `mt-prototype-bar-collapsed`).
- Nowa grupa „Taby:” w przełączniku (`?taby=2`): zakładki Motorradankauf / Motorradverkauf / Deshalb wir jako zaokrąglone „pigułki” na linii 1 px przez całą szerokość sekcji. Nieaktywne szarawe (#f1f0ec, szary tekst), aktywna czarna z białym tekstem i pomarańczową ikoną. Na telefonie rząd przewija się w poziomie. Działa w wersjach sekcji 1, 2, 3 i 5. Wyjątek od reguły v3 „radius 0” (`--radius: 999px !important`), DO WERYFIKACJI.
- Telefon (< 640 px): „Aktueller Bestand” (motocykle na sprzedaż) jako karty jedna pod drugą zamiast siatki 2 × 2; zdjęcie 16:10, większy tytuł i cena.
- Pasek prototypu ma teraz dwa wybory, „Hero: 1 2” i „Sekcja pod hero: 1–5”, zapisywane w adresie (`?hero=2&sekcja=3`). Wersja 1 nie trafia do adresu.
- Hero 2 (`?hero=2`, Figma 53:53):
  - jasne tło, ciemny nagłówek, pomarańczowy kształt z Figmy (`public/images/hero2/hero2-shape.svg`);
  - pod spodem pas z naszym zdjęciem salonu zamiast zdjęcia z projektu, wyższy (460 px zamiast 387), z 22% przyciemnieniem jak w Figmie;
  - karta formularza schodzi 240 px na zdjęcie;
  - na telefonie: nagłówek, potem formularz na całą szerokość na jasnoszarym pasie, a pod nim zdjęcie.
- Hero do 1023 px (telefon, tablet) w nowym układzie, trzy pasy jeden pod drugim:
  - ciemny pas z nagłówkiem (h1 30 px, na tablecie 40 px);
  - formularz na całą szerokość ekranu, bez karty, ramek i cienia, z polami 48 px i tekstem 16 px;
  - pod formularzem samo zdjęcie salonu bez ściemnienia (16:9, na tablecie 21:9).
- Hero na komputerze: odstępy nad i pod formularzem to teraz 64 / 56 px (od 1024 px 56 / 48), bez min-height, więc hero przy 1280 px ma ok. 646 px.
- Hero strony głównej:
  - nowe zdjęcie salonu (`public/images/v3/hero-showroom-2.webp`, 954 × 621), kadrowane od lewej, żeby lewa strona z motocyklami była widoczna;
  - gradient lżejszy niż w Figmie (0.34 / 0.58 zamiast 0.464 / 0.7), a pod tekstem jest miękki cień;
  - hero trochę niższe: od 1280 px min-height 660 (było 740) i padding-top 112 (było 142), przy 1024 px padding 96/56 (było 112/72), przy 768 px s-7/s-6 (było s-8/s-7).

## Zmiany 2026-11-30

- `/`: sekcja zakładek wg Figmy 113:334 (wersja poprawiona) — wariant `HomeTabsV3 variant="center"`: wyśrodkowane zakładki (białe, pomarańczowe podkreślenie aktywnej), wyśrodkowany nagłówek, opis i przycisk, pod nimi dwie karty ze zdjęciem (314 px) i listą. Karta „hauptsächlich” ma pomarańczową ramkę 2 px i pomarańczowe ptaszki z liniami; „aber auch” — ciemne ptaszki bez linii, zdjęcie przyciemnione 40%, kolejność pozycji wg projektu (najdłuższa fraza na końcu). Zakładki bez list (Motorradverkauf, Deshalb wir) mają jedno szerokie zdjęcie pod nagłówkiem.
- `/v5`: sekcja zakładek wg Figmy 113:267 — wariant `showcase` (nagłówek jak „center”): końcówka opisu „seriöser Beratung und schneller, unkomplizierter Abwicklung.” pogrubiona na pomarańczowo (#B85A00 zamiast #FF8904 z projektu — kontrast 4.67:1). Pierwsza karta: zdjęcie, duży pomarańczowy ukośny kształt i biała ramka z listą „hauptsächlich”. Druga karta (267 px): lista „aber auch” po lewej, przyciemnione 42% zdjęcie po prawej odcięte białym skosem. Kształty to SVG z Figmy (`public/images/v5/tabs-orange-shape.svg`, `tabs-white-wedge.svg`) w tych samych obrotach. Poniżej 1024 px karty jedna pod drugą: zdjęcie na górze, lista pod spodem (pierwsza na pomarańczowym tle).
- Teksty dalej 1:1 z produkcji (w Figmie są polskie zastępcze). Lista „Wir kaufen aber auch:” ma na produkcji 5 pozycji (w Figmie 4) — zostaje 5 (w v5 wiersze trochę ciaśniejsze, żeby karta miała 267 px jak w projekcie).
- Nowe zdjęcia z Figmy: `public/images/v3/tabs-ankauf-showroom.jpg`, `tabs-ankauf-older.jpg` (ozdobne, `alt=""`); ptaszki `check-orange.svg`, `check-dark.svg`. Zdjęcie „Slider ankauf document” (alt z produkcji) nie jest już używane na `/` ani `/v5` — content-diff pokaże brak tego alt (świadoma zmiana wg projektu).
- „EINIGE MOTORRÄDER AUS UNSEREM AKTUELLEN BESTAND” (/, /v4, /v5): zamiast szkieletów 4 prawdziwe oferty Moto-Top z https://www.kleinanzeigen.de/pro/moto-top (pobrane 2026-11-30, zdjęcia przy bramie): Ducati Multistrada S 1200, Harley Davidson Dyna Street Bob, Indian Scout classic, BMW K1600B. Karta jak na starym moto-top.de: zdjęcie, tytuł (link do ogłoszenia), cena, „Leistung; Hubraum”, przebieg i data pierwszej rejestracji (RRRR/MM). Dane 1:1 z ogłoszeń w `content/stock.de.ts` (moc w PS, tak jak na Kleinanzeigen), zdjęcia w `public/images/stock/`. Dane są statyczne — ogłoszenia mogą zniknąć; przy wdrożeniu potrzebne API/feed.
- Nowa podstrona oferty `/motorrad/[id]` (na razie jedna: `/motorrad/peugeot-satelis-500rs-nur-5100km-tuv-april27-460140911`), treść 1:1 z produkcji (`__NEXT_DATA__`: `motorcycleData` + „singleMotocycle”) w `content/motorrad-offers.de.ts`. Ciemny pas z h1 i breadcrumbem; galeria 14 zdjęć (strzałki, ←/→, licznik, miniatury; alt jak na produkcji „Hauptbild bild N …” / „Bild N …”), po prawej karta z ceną (h3) i danymi (Marke/Modell, Erstzulassung, Laufleistung, Hubraum, Antriebsart, nächste HU, Fahrzeughalter) oraz ciemna karta „Kontakt!” (telefon sprzedawcy, WhatsApp, e-mail, adres); pod galerią h3 z nazwą, „Informationen” i opis. Na telefonie: galeria → cena → kontakt → opis. Zdjęcia: `public/images/motorrad/peugeot-satelis/` (oryginały 640×480 z S3 produkcji). Nowe etykiety a11y (DO WERYFIKACJI): „Bildergalerie”, „Vorheriges Bild”, „Nächstes Bild”.
- `/motorrad`: lista ofert jak na produkcji (karta: zdjęcie, nazwa, cena „2690 €”, „Leistung: 28 KW; Hubraum: 493 cm3; Antriebsart: Riemen;”, przebieg i data) z linkiem do podstrony. Na produkcji jest też BMW Caferacer R75/7 — w prototypie pominięte (brak podstrony). „Motorrad kaufen” w menu jest aktywne także na podstronie oferty.
- Problemy z produkcji na podstronie oferty (zostawione 1:1): cena „2690.0 EUR” (format z bazy, na liście „2690 €”); w opisie zepsuty link do Kleinanzeigen (`…/gw-motorradhandel-gbr-1-2-3-4**\\**Einfach` — w adres wkleił się dalszy tekst; prawdziwy profil to https://www.kleinanzeigen.de/pro/moto-top); WhatsApp na tej stronie prowadzi do numeru skupu (+49 173 7009292), nie do telefonu sprzedawcy (+49 1573 5718828); numer telefonu na produkcji nie jest linkiem (w prototypie `tel:`).
- 4 oferty z home mają teraz własne podstrony `/motorrad/[id]` (ten sam szablon co Peugeot): karty na home i lista `/motorrad` prowadzą do nich. Dane z ogłoszeń Kleinanzeigen (nazwa, cena, Erstzulassung, Laufleistung, Hubraum, HU, opis bez stałej stopki „Willkommen bei Moto-Top…”, galeria do 10 zdjęć — Indian ma w ogłoszeniu tylko 4). **Przykładowe** (ogłoszenie ich nie podaje): Antriebsart we wszystkich czterech oraz liczba właścicieli u Ducati i Indian (Harley „2. Hand”, BMW „1. Hand” z opisu). Moc na liście `/motorrad` przeliczona z PS na KW. Oznaczone komentarzem w `content/motorrad-offers.de.ts`.
- `/unsere-referenzen`: zamiast opinii z produkcji — opinie z Google (`components/GoogleReviews.tsx`, dane `content/google-reviews.de.ts`, stan 2026-11-30): podsumowanie 4,9 / 135 Rezensionen z linkiem do wizytówki i 9 kart (tylko Google, 5/5, głównie skup). Bez logowania Google pokazuje część opinii tylko we fragmencie — takie kończą się „…”. Teksty UI („Google-Rezensionen”, „Alle Rezensionen auf Google”) DO WERYFIKACJI. Na żywo potrzebne Google Places API. Stare opinie zostają w `content/referenzen.de.ts`.
- Nowa strona podziękowania `/thankyou/[context]` (jak na produkcji, teksty 1:1 z `locales/de/thankYou.json` → `content/thankyou.de.ts`): wariant domyślny „Vielen Dank!” (np. `/thankyou/ankauf`), `/thankyou/accepted` („Angebot angenommen!”) i `/thankyou/expired` („Dieses Angebot wurde überboten oder ist abgelaufen”). Biała karta na środku nachodzi na niski ciemny pas: ikona, h1, tekst, numer identyfikacyjny w pomarańczowej ramce (z `?hashId=…`, bez niego przykładowy `MT-2611-4821`), kontakt mailowy i szary pasek o mailu potwierdzającym. `noindex` jak w robots.txt produkcji. Od 2026-11-30 (prośba Basi) „Senden” w `/ankaufsformular` (v2 i v3) po zalogowaniu payloadu przechodzi na `/thankyou/ankauf?hashId=MT-xxxx-xxxx` (numer przykładowy, losowy — na produkcji nadaje go backend). Nic dalej nie jest wysyłane. Formularze Kontakt i Referenzen bez zmian (tylko log). `scripts/keyboard.mjs` sprawdza teraz przejście na stronę podziękowania.
- Własna strona 404 (`pages/404.tsx`): ciemny pas z dużym pomarańczowym „404”, „Seite nicht gefunden”, krótki tekst, przycisk „zum Ankaufsformular” i siatka linków z menu. Na produkcji jest domyślna angielska strona Next.js bez menu — teksty nowe, DO WERYFIKACJI (`content/notfound.de.ts`).
- Podstrona oferty (2026-11-30, poprawka): panel z ceną i kontaktem nie nachodzi już na ciemny pas — stoi w treści obok galerii (7/5 kolumn od 1024 px). Zdjęcie główne w proporcji 3:2 (niższe), mniejsze odstępy w kartach i wierszach danych. Powrót: przywrócić `margin-top: calc(-137px - var(--s-6))` w `.aside` w `styles/Offer.module.css`.
- Ciemny pas podstron (`PageHead`): na bardzo szerokich ekranach (≥ ok. 1800 px) za pomarańczowym kształtem nie ma już ciemnej luki — pomarańczowe tło od 50% + 880 px do krawędzi (wszystkie podstrony). Nowy prop `compact` — mniejszy h1 (36/38 px) dla długich nazw ofert, na `/motorrad/[id]` tytuł mieści się w 2 liniach.
- Formularz (kroki 2–5): pytania Nein/Ja znów jako przełącznik jak na produkcji („Nein [suwak] Ja”, szary tor / pomarańczowy przy „Ja”, aktualna wartość pogrubiona) — `components/YesNoSwitch.tsx`. Pod spodem dalej dwa natywne radio (`#abs-false` / `#abs-true`): strzałki, Spacja i czytniki ekranu bez zmian; kliknięcie w tor przełącza. Jedyny zaokrąglony element v3 (nadpisane `--radius`). SegmentControl zostaje dla Frau/Herr. Formularz w nowym designie węższy: 960 → 720 px.
- Strona podziękowania: sama ikona bez kwadratu (pomarańczowy CheckCircle 64 px; przy „accepted” kciuk, przy „expired” ciemny zegar), a szary dolny pasek leży wewnątrz ramki karty — obramowanie biegnie dookoła.
- `/` karty „Wir kaufen …”: obie listy w tym samym rozmiarze (15 px, 600), bez linii pod pozycjami, ten sam odstęp tytuł–lista w obu kartach.
- `/ankaufsformular` krok 1: ta sama karta co w hero strony głównej — biała, ramka 2 px #663a0c, „Motorrad unverbindlich anbieten” + Marke/Modell/Zustand + Weiter, bez paska kroków; szerokość 560 px jak na home (`.homeCard` w `styles/AnkaufV3.module.css`). Kroki 2–5 bez zmian.
- `/motorrad`: lista zalet (4 punkty) zamiast kart — zwykłe punkty z pomarańczowym ptaszkiem, bez tła, ramek i pomarańczowej kreski.
- Strona 404 bez pomarańczowego kształtu w nagłówku (sam ciemny pas).
- Landingi: szablon `pages/[landing].tsx` jak `/motorrad-ankauf` (ciemny pas z h1 i podtytułem h2, 3 zdjęcia, treść HTML 1:1 z produkcji, panel „Kontaktieren Sie uns”). Dane w `content/landings.de.ts`: Berlin i Aprilia. W stopce wszystkie miasta → `/ankauf-motorrad-berlin`, wszystkie marki → `/motorradankauf-aprilia` (`sampleLandingFor` w `components/Footer.tsx`).
- `/impressum`: treść 1:1 z produkcji (`content/impressum.de.ts`) w białej karcie pod ciemnym pasem (`styles/Legal.module.css`).
- `/agb` i `/datenschutzerklaerung`: treść 1:1 z produkcji (`content/agb.de.ts`, `content/datenschutz.de.ts`) w szablonie Impressum. Krótkie akapity-tytuły („1. Geltungsbereich”, „<strong>Hosting</strong>”) stylowane jako śródtytuły (klasa `legal-heading`, tekst bez zmian).
- `/sitemap`: nagłówki i linki 1:1 z produkcji (`content/sitemap.de.ts`) — h2 „Mototop Sitemap”, grupy „Sitemap”, „bundesweiter Motorradankauf”, „Ankauf aller Motorradmarken” w białych kartach, panel kontaktu z prawej. Miasta → Berlin, marki → Aprilia (jak w stopce).
- Slider zdjęć na podstronach (`components/ImageSlider.tsx`) zamiast siatki 3 zdjęć: `/uber-uns` (oba zestawy), `/motorrad-ankauf`, landingi. Jedno zdjęcie, kropki na dole (okrągłe jak na produkcji, aktywna z pomarańczową obwódką), strzałki (na hover / zawsze na dotyku), ←/→ i przesunięcie palcem. Bez auto-przewijania (WCAG 2.2.2). Wszystkie zdjęcia zostają w DOM z alt z produkcji. Nowe etykiety a11y DO WERYFIKACJI: „Bilder”, „Bild N von M”.
- Landingi usług: `/wir-kaufen-dein-motorrad` i `/unfall-motorrad-verkaufen` (typ „other”) w szablonie `pages/[landing].tsx`, treść i zdjęcia 1:1 z produkcji.
- Strony prawne (AGB, Datenschutz, Impressum): karta z treścią na pełną szerokość kontenera (wcześniej 760 px).
- AGB i Datenschutz: na górze karty spis treści „Inhaltsverzeichnis” (DO WERYFIKACJI) z linkami do śródtytułów (`components/LegalArticle.tsx`, kotwice `#abschnitt-N`, 2–3 kolumny). AGB: 13 pozycji, Datenschutz: 23.
- `/ankaufsformular` krok 1: blok tekstów pod formularzem („Jedes Motorrad anbieten…”) ma 760 px i jest wyśrodkowany na tej samej osi co karta formularza; tekst wyrównany do lewej.
- Wdrożone na Vercel (2026-11-30, na prośbę): https://moto-top-six.vercel.app — wszystkie główne trasy 200, nieistniejąca strona 404.
- Poprzednie warianty zostają w kodzie: `/` wraca do chmury słów po usunięciu `tabs="center"` w `pages/index.tsx`; `/v5` wraca do poprzednich zakładek po zmianie na `tabs="split"` w `pages/v5/index.tsx`.

## Zmiany 2026-11-26

- Formularz (krok 2–5): ukończone kroki bez pomarańczowego podkreślenia — zostaje pomarańczowy kwadrat z ptaszkiem; ciemna belka tylko pod aktywnym krokiem.
- Stopka, „Ihre Vorteile:”: uproszczone — bez obramowań, ikon i komórek; sam szary tekst w kolumnach (1 kolumna na telefonie). Ikony zostały w `Footer.tsx`, ukryte w CSS (`.advList svg { display: none }`) — łatwo wrócić.
- Stopka od 1024 px: CTA „Möchten Sie ihr Motorrad verkaufen?” po lewej (szersza kolumna), „Ihre Vorteile:” po prawej za cienką linią.
- Stopka: telefon i WhatsApp w jednym rzędzie z przyciskiem „Zum Ankaufsformular” (od 480 px; gdy brak miejsca — schodzą niżej).
- „Ihre Vorteile:” jeszcze ciaśniej: jeden ciągły tekst 13 px rozdzielony pomarańczowymi kropkami (kropki na początku wiersza przycięte `clip-path`).
- `/` (tylko wersja główna, wariant zakładek „classic”): listy „Wir kaufen hauptsächlich / aber auch” jako chmura słów kluczowych — wyśrodkowane frazy w różnych rozmiarach i kolorach (inspiracja od Mario). Teksty 1:1, kontrast wszystkich słów ≥ 5:1.

## Zmiany 2026-11-14

- Strona główna, zakładki (wariant classic, także `/v5`): rozmiar wg Figmy `54:893` — trzy równe zakładki na całą
  szerokość, 88 px wysokości, nazwa 20 px (ikony bez zmian). Sekcja to biały pas na całą szerokość ekranu,
  zdjęcie pół na pół i na całą wysokość panelu. Listy „Wir kaufen …” jako kafelki z ptaszkiem: „hauptsächlich”
  ciepłe pomarańczowe, „aber auch” neutralne.
- Podstrony: boczny panel węższy o ok. 100 px — Kontakt i Referenzen 7/5 kolumn (≥1280 px), pozostałe 8/4; od 1024 px 7/5.
- `/unsere-referenzen`: karty opinii z pomarańczowym cudzysłowem, cieniem, ciemniejszym tekstem i inicjałem autora w kwadracie.
- Nagłówki podstron (wszystkie, także `/ankaufsformular` i `/uber-uns`) wg Figmy `63:4599`: ciemny pas `#2b2b2b`,
  biały breadcrumb i h1, od 1024 px z prawej pomarańczowy kształt (ten sam co w hero `/v5`). Karta z prawej kolumny
  zaczyna się 137 px nad dolną krawędzią pasa. Na telefonie i tablecie pas bez kształtu.
- `/v5`: hero na ciemnym tle `#2b2b2b` z białymi tekstami; karta formularza zostaje biała.
- Nawigacja we wszystkich wersjach wg Figmy `63:5097`: pomarańczowe linki, aktywna pozycja pogrubiona z paskiem
  `#FF8300` 3 px, przed telefonem ukośna pomarańczowa kreska (wcześniej tylko na `/v5`). Kolor tekstu linków to
  `#B85A00` (4.67:1), nie `#FF8904` z projektu (2.38:1 — za mały kontrast dla tekstu 15 px; do decyzji). Na `/v2` też
  aktywna „Startseite”. Przy okazji: sekcja partnerów dawała 84 px poziomego scrolla przy 1024 px — poprawione.
- `/` (wersja główna): nowe hero wg Figmy `63:5140` — ciemne tło `#2b2b2b`, z lewej zdjęcie salonu Moto-Top
  (do 50% + 656 px szerokości, kadr przesunięty w lewo jak w projekcie) z gradientem −81.61° od 70% czerni (z lewej)
  do przezroczystego (z prawej), z prawej pomarańczowy obrócony kształt (na bardzo szerokich ekranach pomarańcz do krawędzi),
  biały h1 (56/60.48 px) i h2 po lewej, biała karta formularza z brązową ramką 2 px (`#663a0c`) po prawej.
  ≥1280 px wysokość 740 px jak w projekcie. Telefon/tablet: zdjęcie jako tło z mocniejszym ściemnieniem, karta pod tekstem, bez kształtu.
- `/motorrad-ankauf`: „Unser Tipp” jako wyróżniona wskazówka (ciepłe tło, kreska z lewej, żarówka).
- Karta „Kontaktieren Sie uns” na podstronach bez linii pod etykietą.
- `/v5`: w nawigacji ukośna pomarańczowa kreska przed telefonem zamiast szarej pionowej (Figma `53:12`).
- `/v5`: własny wariant zakładek („split”): podkreślone nazwy na jednej linii, panel bez ramki, duże zdjęcie z ukośnym
  pomarańczowym blokiem, listy „Wir kaufen …” jako lista kontrolna w dwóch kolumnach. `/` zostaje z zakładkami classic.
- Strona główna i `/v5`: biały pas z zakładkami zaczyna się tuż pod hero (bez beżowej przerwy).
- `/ankaufsformular` w układzie podstron: biały pas z breadcrumbem i h1, pod nim „Wir freuen uns auf ihr Angebot” i ciemne
  „Benötigen Sie Hilfe?” obok siebie, karta formularza (680 px) na środku jak na moto-top.de, pod nią teksty.
  Opinie z hero usunięte (na produkcji ich tu nie ma). Kroki 2–5: bez karty — pod nagłówkiem duży pasek kroków
  na całą szerokość kontenera (pięć segmentów: ukończone z pomarańczowym ✓ i belką, aktywny z ciemną belką, przyszłe szare),
  stojący na linii nad formularzem; jasny formularz na białym pasie na całą szerokość ekranu (pola do 960 px, wyśrodkowane),
  przyciski wyśrodkowane („Zurück” po lewej od „Weiter”).
  Na telefonie zostaje „Schritt X von 5” z paskiem postępu.
  `/v2/ankaufsformular` bez zmian (ciemny pas ze zdjęciem).
- Nowa strona `/motorrad` (Motorrad kaufen), treść 1:1 z produkcji: h1 + h2 w pasie nagłówka, sortowanie,
  zalety jako kafelki, „Wieso Moto-Top?” i „Neu im Angebot” w bocznej kolumnie.

## Czego jeszcze nie ma

Linki do tych stron są jak na produkcji, ale w prototypie dają 404:
25 stron miast, marek i usług (`/motorradankauf-*`, `/wir-kaufen-dein-motorrad`, `/unfall-motorrad-verkaufen` itd.),
`/agb`, `/datenschutzerklaerung`, `/impressum`, `/sitemap`.

## Problemy z produkcji, których nie poprawiałem

- `/motorrad-verkaufen`: lista zalet ma „Ankauf fast aller Motorräder” dwa razy, a w danych jest niewyświetlana
  pozycja „kostenlose Abmeldung” (`section_1.li_6`) — wygląda na błąd w kodzie produkcji. Zostawione 1:1.
- `/motorrad`: lista motocykli i „Neu im Angebot” są na produkcji puste — w prototypie też (sortowanie nic nie
  sortuje, pod „Neu im Angebot” zostaje sam nagłówek). Ostatni akapit kończy się zwykłym tekstem „weiter lesen”
  (nie jest linkiem) — zostawione 1:1. Do decyzji: co pokazywać, gdy nie ma ofert.
- Literówki w treści, np. „Őffnungszeiten” na `/kontakt`, „Präses” na `/uber-uns`, „stehts” na `/ablauf`.

- „EINIGE MOTORRÄDER AUS UNSEREM AKTUELLEN BESTAND” → `/motorrad-verkaufen` zamiast `/motorrad` (`// TODO(link)`).
- Menu mobile ma inną listę niż desktop (brak „Kontakt”, drugi „Startseite”, inna kolejność podmenu).
- Alty techniczne: „main-slider-image”, „Slider ankauf document”; ilustracje w kroku 4 („motor”, „steering wheel”) dostały `alt=""`.
- Na home sekcje pod hero są poza `<main>` na produkcji — w prototypie wszystko jest w `<main>`.
