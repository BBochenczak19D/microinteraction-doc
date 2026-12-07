// Opinie klientów 1:1 z https://moto-top.de/unsere-referenzen (pobrane 2026-10-27).
// Na produkcji model i treść są jednym napisem bez odstępu („Suzuki VL 1500 LCSuper fairer…”);
// tu rozdzielone na dwa pola tylko do wyświetlenia — `model + text` daje dokładnie oryginał.
// Odznaka mobile.de (4,8 / 22 opinie) celowo pominięta: ma dopisek „Stand vom 12.05.2016”.

export const referencesLink = { label: "unsere Referenzen", href: "/unsere-referenzen" } as const;

export const heroReviews = [
  {
    model: "Yamaha FJR 1300",
    text: "Schnelle Reaktion auf Anfrage und reelles Angebot, Abholung im tiefsten Winter im vereinbarten Zeitraum durch sehr freundlichen Mitarbeiter, keine Nachverhandlungen: Daumen hoch!",
    author: "TCS",
  },
  {
    model: "Suzuki VL 1500 LC",
    text: "Super fairer Preis. Schneller Ablauf und Ankauf. Jederzeit wieder.",
    author: "Serdal",
  },
] as const;

// Podstrona /unsere-referenzen — wygenerowane z produkcji (przestrzeń nazw „ourReferences” w __NEXT_DATA__).
export const referenzenPage = {
  "page_title": "Bewertungen, Referenzen und Erfahrungen  | MOTO-TOP - Motorrad ankauf",
  "page_description": "Erfahrungen mit Moto-Top ? Wir zeigen wie Kunden das Unternehmen bewerten und geben die Möglichkeit eine Rezension zu verfassen.",
  "page_name": "Unsere Referenzen",
  "paragraph_1": "Bewertungen, Rezensionen und Erfahrungen mit und über Unternehmen sind ein wichtiges Mittel um Vertrauen in der heutigen Geschäftswelt zu schaffen.",
  "paragraph_2": "Moto-Top ist stets bemüht jedem Kunden das Gefühl zu geben sich für einen guten und vertrauenswürdigen Motorradhändler entschieden zu haben. Egal ob im Motorrad-Ankauf oder im Verkauf; alle Mitarbeitet bemühen sich immer um einen positiven Eindruck zu hinterlassen. Dieses soll sich möglichst in einer Vielzahl positiver und einem Minimum an negativen Bewertungen wiederspiegeln.",
  "paragraph_3": "Diese Erfahrungen möchten wir dabei auf mehreren Plattformen zugänglich machen. Jeder , der Moto-Top sein Motorrad verkauft oder eins erworben hat, kann daher direkt eine Rezension schreiben. Zusätzlich besteht die Möglichkeit das Unternehmen Moto-Top über ein neues System der Verkaufsplattform mobile zu bewerten. Moto-Top sammelt dabei Spitzenwerte in Beratung, Freundlichkeit und Antwortzeit. Nahezu alle Kunden würden Moto-Top weiterempfehlen. Egal ob Ankauf oder Verkauf: Moto-Top hält sein Wort.",
  "header_title": "Herzlichen Dank für ihr Vertrauen",
  "header_subtitle": "Die Zufriedenheit unserer Kunden ist der beste Beweis für eine hohe Qualität unserer Dienstleistungen rund um das Thema Motorradankauf. Wir freuen uns auch auf ihre Meinung zu unserem Unternehmen.",
  "form_title": "Schreiben Sie uns ihre Bewertung",
  "name_label": "Name *",
  "email_label": "Email*",
  "text_label": "Referenz *",
  "send": "Senden",
  "successfully_sent": "Sent, Danke!"
} as const;

export const mobileRating = {
  href: "https://www.mobile.de/bewertungen/MOTO-TOP-MOTORRAD-ANKAUF#1",
  src: "/images/rank_from_mobile.png",
  alt: "mobile",
  width: 237,
  height: 240,
} as const;

// `(model ?? "") + text` daje dokładnie treść z produkcji
export const references: readonly { author: string; model?: string; text: string }[] = [
  {
    "author": "Wolfgang Zimara",
    "text": "Super. Vielen Dank für die Gute Abwicklung. Ich werde Euch auf jedenfall weiterempfelen."
  },
  {
    "author": "Axel Bruckmann",
    "model": "Ducati Monster 600 Bj 1997",
    "text": "Ich habe bei der Fa. MotoTop meine o.g. Ducati zum Ankauf angeboten. Der Ablauf des Ankaufs ist so von statten gegengen wie in der präsentierten Internetseite angegeben. Angaben zum Kaufobjekt, Antwort mit Angebot seitens Hr. Lichon einen Tag später, danach Abholtermin vereinbart, dieser erfolgte pünktlich auf die Minute, der Mitarbeiter war sehr nett und kompetent trotz eines schon sehr langen Arbeitstages, Fahrzeugbesichtigung, Papiereprüfung und Probefahrt ausgeführt, Fahrtzeug verladen und beiderseits verhandelten Kaufpreis erhalten. Ich hoffe der nette Mitarbeiter ist nach dem anstrengenden Arbeitstag wohlbehalten zu Hause mit seiner geladenen wertvollen Fracht angekommen. Ich kann die Fa. MotoTop nur wärmstens weiter empfehlen."
  },
  {
    "author": "Serdal",
    "model": "Suzuki VL 1500 LC",
    "text": "Super fairer Preis. Schneller Ablauf und Ankauf. Jederzeit wieder."
  },
  {
    "author": "Detlef K",
    "model": "Yamaha FJR 1300",
    "text": "Unkomplizierte Inzahlungsnahme und Verkauf ohne große Nachverhandlungen .Ein Händler der gute Motorräder zu schätzen weis sowohl im Ankauf als auch im Verkauf.Sollte ich mal wieder auf der Suche sein werdet Ihr die Ersten sein bei denen ich suchen werde.Ich werde Euch weiter empfehlen, den hier passt der Name denn Ihr seid Top"
  },
  {
    "author": "Jakob.P",
    "model": "Yamaha XJR",
    "text": "Werde euch weiter empfehlen , alles SUPER gelaufen!! Termin und Preis wie vereinbart! Besonderen Gruß an den Abholer der nach einer kleinen Weltreise noch so gut drauf war!!!!"
  },
  {
    "author": "Roland K",
    "model": "Kawasaki ZR7",
    "text": "sehr faire und schnelle Abwicklung. Sehr empfehlenswerter Händler, da alles unkompliziert geregelt wurde"
  },
  {
    "author": "Mario S",
    "model": "VN900Classic",
    "text": "Der Name ist Programm – Top! Erstkontakt und Abholung, einfach nur perfekt. Sehr zu empfehlen. Macht weiter so."
  },
  {
    "author": "Max",
    "text": "Tip Top !! 11 Sterne von möglichen 10. Seriös, einfach und freundlich. Kann man nur weiter empfehlen. Ich bin absolut begeistert. Grüße Max"
  },
  {
    "author": "Sandra K.",
    "text": "Sehr zufrieden mit Abwicklung, Inzahlungnahme und Abholung. Und vorallem auch sehr nette, freundliche Spediteure!Absolut zu empfehlen!"
  },
  {
    "author": "Klaus Schleicher",
    "text": "Kann man nur weiterempfehlen – super schnelle Abwicklung , freundlicher Kontakt , sehr gutes Preis/Leistungsverhältnis. TOP !!!"
  },
  {
    "author": "Michael M",
    "text": "Hat alles gut geklappt beim ersten mal ! Ich bin sehr zu frieden. mfg M.Martin"
  },
  {
    "author": "TCS",
    "model": "Yamaha FJR 1300",
    "text": "Schnelle Reaktion auf Anfrage und reelles Angebot, Abholung im tiefsten Winter im vereinbarten Zeitraum durch sehr freundlichen Mitarbeiter, keine Nachverhandlungen: Daumen hoch!"
  },
  {
    "author": "Hans-Werner Engelmann",
    "model": "Yamaha XJ 900 S",
    "text": "War alles korrekt.Schnelle antwort auf meine anfrage.Abhollung der Maschine innerhalb weniger Tage.Preis war korrekt.War sehr zufrieden."
  },
  {
    "author": "Marco",
    "model": "Bandit 600 S",
    "text": "Bin sehr zufrieden: Angebot akzeptabel, Professionelle Prüfung der Maschine ohne Nachverhandlungen, sorgfältiges Aufladen und sichern der Maschine: hiermit 10 Pubkte an den sehr kompetenten und freundlichen Herrn Heinz. Alles rundum professionell und absolut fair. Grüße nach Helmstedt"
  },
  {
    "author": "Bärbel",
    "text": "Netter Kontakt. Aber unsere Preisvorstellung ging weit auseinander. Das wurde nix- will meine Maschine nicht verschenken! ( dafür gibt es ja Listen für Ankaufpreise)Verkaufe dann doch lieber Privat. Schade."
  }
];
