// DO WERYFIKACJI — nowe teksty dostępności. Niewidoczne na ekranie (poza skip linkiem,
// który pojawia się po Tab), czytane tylko przez czytniki ekranu.
// „Zum Inhalt springen” i wzorzec „Hilfe: [etykieta]” są wymagane w briefie; reszta to minimum,
// bez którego kontrolka nie ma nazwy.

export const a11y = {
  skipLink: "Zum Inhalt springen",
  menuToggle: "Menü",
  mainNav: "Hauptnavigation",
  breadcrumb: "Breadcrumb",
  help: (label: string) => `Hilfe: ${label}`,
  month: "Monat",
  year: "Jahr",
  removePhoto: (name: string) => `Foto entfernen: ${name}`,
  // Galerie na podstronie oferty /motorrad/[id]
  gallery: "Bildergalerie",
  prevPhoto: "Vorheriges Bild",
  nextPhoto: "Nächstes Bild",
  // Spis treści na AGB / Datenschutz (widoczny tekst)
  toc: "Inhaltsverzeichnis",
  // Slider zdjęć na podstronach
  slider: "Bilder",
  slide: (i: number, n: number) => `Bild ${i} von ${n}`,
  // Wersja 5 sekcji pod hero: karty przełączane automatycznie (przycisk pauzy)
  autoplayPause: "Automatischen Wechsel anhalten",
  autoplayPlay: "Automatischen Wechsel fortsetzen",
} as const;
