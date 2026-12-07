// Strona podziękowania /thankyou/[context] — teksty 1:1 z produkcji (https://moto-top.de/locales/de/thankYou.json,
// pobrane 2026-11-30). Warianty jak w kodzie produkcji: „accepted” (oferta przyjęta), „expired” (oferta wygasła),
// każdy inny context — zapytanie przyjęte („Vielen Dank!”). Numer identyfikacyjny przychodzi w ?hashId=…
// Nie poprawiaj literówek (np. „Übergabetermin z vereinbaren”, „Bestätigungsmail.Sollten”, telefon bez „+”).

export const thankYou = {
  "page_title": "Motorrad verkaufen - einfach & schnell mit Moto-Top",
  "email_address": "motorrad-ankauf@moto-top.de",
  "id_label_title": "ihre Identifikations-Nummer lautet",
  "offer_accepted": "Angebot angenommen",
  "offer_congratulations": "Herzlichen Glückwunsch! Sie haben ihr Fahrzeug erfolgreich\nverkauft.",
  "offer_contact_body": "Sie werden in den nächsten Tagen von unserer Spedition kontaktiert, um einen Übergabetermin z vereinbaren.",
  "offer_expired": "Dieses Angebot wurde überboten oder ist abgelaufen",
  "offer_expired_description": "Bitte prüfen Sie ob Ihnen weitere eMails von uns vorliegen.\nUnsere Angebote sind zeitlich begrenzt und können innerhalb von 7 Tagen angenommen\nwerden.",
  "offer_expired_subdesc": "Wenn Sie ihr Fahrzeug weiterhin verkaufen möchten kontaktieren Sie uns bitte:",
  "offer_thank_you": "Vielen Dank für ihr Vertrauen",
  "text_estimating": "Ihre Anfrage ist bei uns eingegangen und wird nun bearbeitet. In den meisten Fällen erhalten Sie bereits in den ersten 24h ein Angebot für ihr Fahrzeug.",
  "text_id": "Nutzen Sie hierbei Ihre Identifikationsnummer",
  "text_inquiry": "Zusätzlich senden wir Ihnen eine Bestätigungsmail.Sollten Sie\ndiese nicht erhalten, prüfen Sie bitte ihren Spam-Ordner oder nehmen mit uns\nKontakt auf:",
  "text_questions": "Bei Fragen können Sie uns auch per E-Mail erreichen:",
  "text_subject_field": "in der Betreffzeile.",
  "thank_you": "Vielen Dank!",
  "phone": "49 173 7009 292",
} as const;

/** Przykładowy numer, gdy w adresie nie ma ?hashId (w prototypie nic nie jest wysyłane) — PRZYKŁADOWE */
export const sampleHashId = "MT-2611-4821";
