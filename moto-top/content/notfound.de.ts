// DO WERYFIKACJI — strona 404. Na produkcji to domyślna strona Next.js po angielsku
// („404 / This page could not be found.”), bez menu i stopki. Tu nowe teksty po niemiecku; linki to istniejące
// pozycje menu (etykiety 1:1 z nawigacji).
export const notFound = {
  code: "404",
  title: "Seite nicht gefunden",
  text: "Die aufgerufene Seite gibt es nicht oder nicht mehr. Vielleicht hilft Ihnen einer dieser Links weiter:",
  page_title: "Seite nicht gefunden | MOTO-TOP - Motorrad ankauf",
} as const;
