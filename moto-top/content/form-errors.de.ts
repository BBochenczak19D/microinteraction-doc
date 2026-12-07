// DO WERYFIKACJI — nowe copy, nie zatwierdzone.
// Na produkcji pola pokazują tylko czerwoną ramkę bez tekstu. Krótkie, neutralne komunikaty,
// jeden na pole; klucze = nazwy pól z produkcyjnego formularza.

export const formErrors = {
  brand: "Bitte wählen Sie eine Marke.",
  model: "Bitte geben Sie das Modell ein.",
  general_condition: "Bitte wählen Sie den allgemeinen Zustand.",

  first_registration: "Bitte wählen Sie Monat und Jahr der Erstzulassung.",
  total_mileage: "Bitte geben Sie die Gesamtfahrleistung in km ein.",
  number_of_previous_owners: "Bitte wählen Sie die Anzahl der Vorbesitzer.",
  import_description: "Bitte wählen Sie das Herkunftsland.",
  next_hu: "Bitte wählen Sie Monat und Jahr der nächsten HU.",

  service_booklet: "Bitte wählen Sie eine Angabe zum Scheckheft.",
  consumables_condition: "Bitte wählen Sie den Zustand der Verschleißteile.",
  tires_age: "Bitte wählen Sie das Reifenalter.",
  tires_condition: "Bitte wählen Sie das Reifenprofil.",
  defects_description: "Bitte beschreiben Sie die Schäden oder Mängel.",
  rental_description: "Bitte wählen Sie die Art der Nutzung.",

  suggested_retail_price: "Bitte geben Sie Ihre Preisvorstellung ein.",
  selling_period: "Bitte wählen Sie, wie dringend der Verkauf ist.",
  gender: "Bitte wählen Sie eine Anrede.",
  first_name: "Bitte geben Sie Ihren Vornamen ein.",
  last_name: "Bitte geben Sie Ihren Namen ein.",
  zip_code: "Bitte geben Sie eine PLZ mit 4 bis 6 Ziffern ein.",
  email: "Bitte geben Sie eine gültige E-Mail-Adresse ein.",
  phone_number: "Bitte geben Sie Ihre Telefonnummer ein.",

  // Formularze wiadomości na /unsere-referenzen i /kontakt (imię i e-mail: last_name, email)
  reference: "Bitte schreiben Sie Ihre Bewertung.",
  inquiry: "Bitte schreiben Sie Ihre Anfrage.",
} as const;

export type FormErrorKey = keyof typeof formErrors;
