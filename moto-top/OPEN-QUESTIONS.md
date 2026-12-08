# Moto-Top — otwarte sprawy przed produkcją

Rzeczy niezatwierdzone albo wymagające decyzji. W kodzie są oznaczone komentarzem **„DO WERYFIKACJI”**
(szukaj tej frazy w `components/`, `pages/`, `content/`, `styles/`). Szczegóły i historia w `README.md`.

## Prawo i treść

1. **Informacja o pochodzeniu opinii (UWG § 5b ust. 3).** W Niemczech strona pokazująca opinie musi podać, czy i jak
   sprawdza, że pochodzą od klientów. Zdanie „Die Bewertungen stammen aus unserem Google-Unternehmensprofil …” zostało
   usunięte z widoku na prośbę zespołu; tekst jest w `content/google-reviews.de.ts` → `homeReviewsUi.note`.
   **Do decyzji prawnika**, czy musi wrócić.
2. **Nowe teksty (niemieckie) do zatwierdzenia**, m.in.:
   - opinie: „Das sagen unsere Kunden”, „Alle Rezensionen auf Google”, „Auf Google ansehen”, „Weiterlesen auf Google”,
     „Google-Bewertung”, „135 Rezensionen ansehen”, „Stimmen unserer Kunden”, „Zitate anhalten / abspielen”
     (`content/google-reviews.de.ts`);
   - przycisk „Zum Angebot” (nazwa dla czytników ekranu, `content/stock.de.ts`);
   - pozycja menu „Transport” (`content/layout.de.ts`);
   - komunikaty błędów formularzy (`content/form-errors.de.ts`), etykiety dostępności (`content/a11y.de.ts`),
     strona 404 (`content/notfound.de.ts`), opis partnera Spedimoto (`content/common.de.ts`).
3. **Cytaty klientów w hero** to fragmenty prawdziwych opinii z Google z nazwiskiem skróconym do inicjału
   (Björn E., Manuel F., Ines R., Thomas K.). Do decyzji, czy pokazywać imiona i logo Google.
4. **Zdjęcie w hero** (`public/images/hero-m/hero3-showroom.webp`, z Figmy 146:2624) wygląda na wygenerowane
   i może pokazywać motocykle, których nie ma w salonie. Do potwierdzenia albo podmiany na prawdziwe zdjęcie.

## Dostępność (świadome wyjątki od tokenów)

5. **Pomarańcz #FF8300 jako kolor tekstu na białym** (kontrast ok. 2,3:1, poniżej WCAG AA):
   - ceny w kartach ofert na stronie głównej,
   - nazwy motocykli na `/motorrad`,
   - telefony i e-mail na `/kontakt`.

   Wcześniej był ciemniejszy `--mt-orange-text` #A65000 (5,57:1). Zmiana na prośbę zespołu, **do decyzji**
   przed produkcją.

## Dane i integracje

6. **Opinie Google na żywo — ostatni krok wdrożenia.** W designie opinie są makietą; docelowo prawdziwe dane z Google,
   ale podpięcie można zostawić na koniec. Kod gotowy (`pages/api/google-rating.ts`, `lib/useGoogleRating.ts`). Potrzebne:
   projekt w Google Cloud z rozliczeniem, włączone „Places API (New)”, klucz ograniczony do tego API, Place ID
   Moto-Top, zmienne `GOOGLE_PLACES_API_KEY` i `GOOGLE_PLACE_ID` na serwerze. Do sprawdzenia: koszt (pole `reviews`
   to droższy poziom) i czy przechowywanie odpowiedzi 1 godz. w CDN zgadza się z warunkami Google Maps Platform.
   Google zwraca maks. 5 opinii, które wybiera sam.
7. **Pole „Frau / Herr” usunięte z formularza** (krok 5): formularz nie wysyła już `gender`. Do sprawdzenia, czy
   backend produkcji przyjmujący zgłoszenia go nie wymaga.
8. **Oferty motocykli**: w prototypie przepisane ręcznie; na produkcji z API. Do decyzji, co pokazać, gdy ofert
   nie ma (na produkcji lista bywa pusta). Sortowanie na `/motorrad` w prototypie nie sortuje.
9. **Landingi miast i marek**: w prototypie tylko Berlin i Aprilia jako wzór szablonu `pages/[landing].tsx`;
   pozostałe 12 miast i 9 marek trzeba podpiąć do danych produkcji.

## Odstępstwa od produkcji (do akceptacji)

10. Strona główna: opinie zaraz pod zakładkami, „Ihre Vorteile” wyżej niż na produkcji, oferty w osobnym białym pasie.
11. Nagłówek: bez telefonu w pasku na desktopie; nowa pozycja „Transport” (spedimoto.de). Linki „Moto-top Transport”
    i „Motorradspedition” w stopce nadal prowadzą do transport.moto-top.de jak na produkcji.
12. Stopka na telefonie bez akordeonów.
13. AGB: słowo „Disclaimer” wydzielone z akapitu 10 b) jako śródtytuł (tekst bez zmian, tylko struktura).
14. Krok 1 formularza: „Weiter” aktywny i pokazuje błędy (na produkcji wyłączony do wypełnienia).
15. Telefony jako linki `tel:` (na produkcji zwykły tekst).
16. Alt zdjęcia w hero „main-slider-image” (techniczny, z produkcji): do decyzji, czy zmienić.

## Błędy produkcji zostawione 1:1 (nie poprawiane w prototypie)

- Literówki w treści (np. „Leistunqsbeschreibunq” w AGB, „Őffnungszeiten”, „stehts”).
- `/motorrad-verkaufen`: „Ankauf fast aller Motorräder” dwa razy w liście zalet.
- Menu mobilne ma inną listę niż desktop (brak „Kontakt”, drugi „Startseite”).
- „EINIGE MOTORRÄDER AUS UNSEREM AKTUELLEN BESTAND” → link do `/motorrad-verkaufen` zamiast `/motorrad` (`TODO(link)`).
