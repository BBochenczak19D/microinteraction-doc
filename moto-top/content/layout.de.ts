// Treść 1:1 z DOM produkcji (elementy, których nie ma w słowniku i18n).
import { common } from "./common.de";

const h = common.header;

/**
 * DO WERYFIKACJI — nowa pozycja menu (nie ma jej na produkcji): „Transport” prowadzi do spedimoto.de
 * (dawniej Moto-Top Transport, ta sama firma po zmianie nazwy — jak logo Spedimoto w sekcji „Partner”).
 */
const transportLink = { label: "Transport", href: "https://spedimoto.de/" };

/** Menu desktop — kolejność z Header_navigationWrapper; „Transport” dodany przed „Kontakt” */
export const desktopNav = [
  { label: h.main_page, href: h.main_page_link },
  { label: h.about_us, href: h.about_us_link, children: [{ label: h.references, href: h.references_link }] },
  {
    label: h.selling_motorcycles,
    href: h.selling_motorcycles_link,
    children: [
      { label: h.formular, href: h.formular_link },
      { label: h.selling_process, href: h.selling_process_link },
      { label: h.motorcycle_purchase, href: h.motorcycle_purchase_link },
    ],
  },
  { label: h.buy_motorbike, href: h.buy_motorbike_link },
  transportLink,
  { label: h.contact, href: h.contact_link },
] as const;

/**
 * Menu mobile — na produkcji ma INNĄ listę niż desktop: inna kolejność podmenu „Motorrad verkaufen”,
 * brak „Kontakt” i drugi „Startseite” na końcu. Zostawione 1:1 — patrz README (problemy znalezione). „Transport” dodany po „Motorrad kaufen”.
 */
export const mobileNav = [
  { label: h.main_page, href: h.main_page_link },
  { label: h.about_us, href: h.about_us_link, children: [{ label: h.references, href: h.references_link }] },
  {
    label: h.selling_motorcycles,
    href: h.selling_motorcycles_link,
    children: [
      { label: h.formular, href: h.formular_link },
      { label: h.motorcycle_purchase, href: h.motorcycle_purchase_link },
      { label: h.selling_process, href: h.selling_process_link },
    ],
  },
  { label: h.buy_motorbike, href: h.buy_motorbike_link },
  transportLink,
  { label: h.main_page, href: h.main_page_link },
] as const;

export const logo = { src: "/images/mototop-logo.png", alt: "Mototop logo", width: 181, height: 65 };

export const phone = { label: "+49 173 7009 292", tel: "tel:+491737009292" };

export const whatsapp = {
  href: "https://api.whatsapp.com/send/?phone=491737009292",
  icon: "/images/wa.png",
  label: " WhatsApp ",
};

/** Dolny pasek stopki — na produkcji rozdzielone „ |  ” (separator wizualny) */
export const legalLinks = [
  { label: "Startseite", href: "/" },
  { label: "AGB", href: "/agb" },
  { label: "Datenschutzerklärung", href: "/datenschutzerklaerung" },
  { label: "Impressum", href: "/impressum" },
  { label: "Sitemap", href: "/sitemap" },
  { label: "Moto-top Transport", href: "https://transport.moto-top.de/" },
  { label: common.cookie_manage, href: "#" },
] as const;

export const copyright = { prefix: "Copyright © 2008-", suffix: " Moto-Top Motorradankauf" };

export const social = [
  { label: "Facebook", href: "https://www.facebook.com/MotoTop.de" },
  { label: "YouTube", href: "https://www.youtube.com/channel/UCp00DLXai_tRU35rWBpvX5A" },
] as const;
