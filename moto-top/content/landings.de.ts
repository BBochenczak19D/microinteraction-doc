// Landingi miast i marek (na produkcji jeden szablon /[id], pageProps.landingData) — treść 1:1 z produkcji,
// pobrane 2026-11-30. W prototypie po jednym przykładzie: Berlin (miasto) i Aprilia (marka) + oba landingi usług
// („Wir kaufen dein Motorrad”, „Unfall- oder defektes Motorrad verkaufen?”, typ „other”). Wszystkie linki miast
// w stopce prowadzą do Berlina, wszystkie linki marek do Aprilii (components/Footer.tsx).
// Nie poprawiaj literówek (np. alt „Aprilla”, brak kropki na końcu akapitów).

export type Landing = {
  id: string;
  type: "city" | "motorbike" | "other";
  meta_title: string;
  meta_description: string;
  page_title: string;
  page_subtitle: string;
  /** HTML 1:1 z produkcji (statyczna treść w repo) */
  contentHtml: string;
  images: { img: string; alt: string }[];
};

export const landings: Landing[] = [
  {
    "id": "ankauf-motorrad-berlin",
    "type": "city",
    "meta_title": "Motorradankauf Berlin | Moto-Top.de | MOTO-TOP - Motorrad ankauf",
    "meta_description": "Ankauf von Motorrädern in Berlin » Umgehende Abholung ✓ Bargeld ✓ seriös & faire Preise ✓bundesweiter Ankauf von Motorrädern zu Top Preisen. Jetzt unverbindlich Anfragen!",
    "page_title": "Motorradankauf Berlin",
    "page_subtitle": "Ankauf für Ihr Motorrad in Berlin & Brandenburg",
    "contentHtml": "<p>Herzlich Willkommen bei Moto-Top. Wenn Sie einen fairen und seriösen Partner für den Motorrad Ankauf in Berlin suchen, stellen wir Ihnen nachfolgend unseren Service gerne ausführlicher vor. Wir suchen ganzjährig gebrauchte Motorräder in Berlin und Umgebung und holen Ihr Motorrad mit unserer hauseigenen Spedition kostenlos ab. Bieten Sie uns Ihr gebrauchtes Motorrad an, wenn Sie in Berlin wohnen, in <strong>Potsdam, Frankfurt an der Oder, Neuruppin</strong> oder Brandenburg an der Havel. Moto-Top macht Ihnen den Motorrad Verkauf so einfach wie möglich, denn kompliziert gibt es genug. Wir kaufen alle gängigen Marken und Motorräder in fast jedem Zustand. Schauen Sie doch mal wieder in Ihre Garage und überlegen Sie, ob Sie für Ihr Zweirad, das Sie seit fünf Jahren nicht mehr gefahren sind, einen guten Preis erzielen möchten. Es lohnt sich</p>\n<h2>Welche Motorrad Marken kaufen wir an?</h2>\n<p>Wir kaufen alle gängigen Motorradmarken an. Darunter die Marken Honda und Kawasaki, Suzuki und Yamaha, Harley-Davidson und Triumph, KTM und Ducati und auch die Marke Aprilia. Ganz egal wie viel PS Ihr Motorrad hat, welche Zusatzteile Sie angebaut haben und welche Laufleistung das Zweirad hat, wir sind grundsätzlich erst einmal an jedem Motorrad interessiert. Nutzen Sie für den Ankauf des Motorrades in Berlin gerne unser Ankaufsformular. Füllen Sie dieses so genau wie möglich aus und senden Sie es gleich online ab. Sie erhalten schnellstmöglich ein Angebot von uns. Selbstverständlich ist Ihre Kaufanfrage kostenlos und unverbindlich für Sie. Sie können das Angebot annehmen oder ablehnen und gehen bei einer Ablehnung keinerlei Verpflichtung ein</p>\n<h2>Unser Service als Motorrad Ankauf in Berlin</h2>\n<p>Seit 2003 arbeiten wir täglich für unsere Leidenschaft, den Ankauf und Verkauf gebrauchter Motorräder. Moto-Top bietet Ihnen einen umfassenden Service, zum Beispiel die kostenlose Abholung durch unsere Motorradspedition. Auch das Abmelden übernehmen wir innerhalb von 3 Tagen kostenlos für Sie. Ihr Zweirad wird noch über einen Kredit finanziert? Unsere Experten helfen Ihnen bei der Kreditablöse und finden auch für Sie ein attraktives Angebot bei großen Banken mit denen wir zusammenarbeiten. Wir erstellen für jeden Kunden ein individuelles Angebot, so dass wir Ihnen immer den tagesaktuellen Höchstpreis bieten. Nutzen Sie unseren Ankauf gebrauchter Motorräder in Berlin und verkaufen Sie Ihr Zweirad sicher, schnell und seriös.</p>\n",
    "images": [
      {
        "img": "/images/motorradankauf_in_berlin-800x430.jpeg",
        "alt": "Motorradankauf Berlin"
      },
      {
        "img": "/images/motorrad_verkaufen_in_berlin-800x430.jpeg",
        "alt": "Motorrad verkaufen Berlin"
      },
      {
        "img": "/images/motorrad_ankauf_in_berlin-800x430.jpeg",
        "alt": "Motorrad ankauf Berlin"
      }
    ]
  },
  {
    "id": "motorradankauf-aprilia",
    "type": "motorbike",
    "meta_title": "Motorradankauf Ihrer Aprilia | Moto-Top | MOTO-TOP - Motorrad ankauf",
    "meta_description": "Motorrad Ankauf von Aprilia Modellen» Sofortige Abholung ✓ Barzahlung ✓ seriöse Abwicklung✓faire Preise ✓bundesweiter Motorradankauf",
    "page_title": "Motorradankauf Aprilia",
    "page_subtitle": "Motorradankauf für die italienische Marke Aprilia",
    "contentHtml": "<p>Klein, aber fein. Das ist die Motorradmarke Aprilia, deren Anteil in Deutschland gerade einmal 1,1% beträgt. Das Unternehmen, das bereits nach dem Zweiten Weltkrieg gegründet wurde, steht für Motorräder und Motorroller für echte Liebhaber der italienischen Marke. Dem Anteil entsprechend wenige Aprilia Motorräder werden auf dem Markt für gebrauchte Zweiräder angeboten und auch wir als Motorradankauf für die italienische Marke Aprilia sind immer auf der Suche nach gebrauchten Aprilia Maschinen. Wenn Sie sich von Ihrem Aprilia Motorrad trennen möchten, setzen Sie auf unseren erfahrenen und professionellen Motorradankauf. Moto-Top ist bundesweit als <a href=\"/motorrad-ankauf\">Ankauf für Motorräder</a> tätig, denn mit unserer eigenen Motorradspedition können wir in ganz Deutschland Zweiräder abholen. Dieser Service ist für Sie kostenlos. Zögern Sie nicht und senden Sie uns die Daten Ihres Aprilia Motorrades.</p>\n<h2>Individuell kalkulierter Höchstpreis für Sie</h2>\n<p>Standard Preislisten werden Sie bei Moto-Top nicht finden, denn wir kalkulieren jede Kaufanfrage ganz individuell für unsere Kunden. Damit können wir Ihnen immer den Höchstpreis anbieten, den wir bei Abholung gleich bar bezahlen. Wir holen Ihr Aprilia Motorrad kostenlos ab und melden es innerhalb von 3 Tagen nach Abholung kostenlos um. Sie müssen für den Verkauf Ihrer Aprilia Maschine nichts weiter tun, als das Ankaufsformular auszufüllen und gleich online abzusenden. Sagt Ihnen unser Angebot zu, vereinbaren wir telefonisch einen Abholtermin und geben Ihnen eine verbindliche Kaufzusage unsererseits. Das war es auch fast schon, denn Sie müssen am Abholtag nur noch Papiere und Schlüssel bereithalten. Unser Team verlädt das Motorrad</p>\n<h2>Bundesweiter Ankauf gebrauchter Aprilia Maschinen</h2>\n<p>In welchem Zustand kaufen wir gebrauchte Aprilia Maschinen an? In fast jedem Zustand, wir haben im Laufe unserer Geschäftstätigkeit nur sehr selten ein Kaufangebot ablehnen müssen. Sie können Ihr Aprilia Motorrad neu und neuwertig, top gepflegt und gut gebraucht, alt und pflegebedürftig, defekt und mit hoher Laufleistung anbieten. Auch <a href=\"/unfall-motorrad-verkaufen\">Unfall Motorräder</a> kaufen wir an. Lassen Sie sich einfach unverbindlich und kostenlos ein Angebot erstellen. Sie gehen kein Risiko ein und sagt Ihnen unser Angebot und unser Service zu, haben wir Ihr Aprilia Motorrad in wenigen Tagen gekauft. Schneller, bequemer und seriöser können Sie Ihr gebrauchtes Aprilia Motorrad nicht verkaufen.</p>\n",
    "images": [
      {
        "img": "/images/motorradankauf_aprilla-800x430.jpeg",
        "alt": "Motorradankauf Aprilla"
      },
      {
        "img": "/images/motorrad-verkaufen_aprilla-800x430.jpeg",
        "alt": "Motorrad verkaufen Aprilla"
      },
      {
        "img": "/images/motorrad_ankauf_aprilla-800x430.jpeg",
        "alt": "Motorrad ankauf Aprilla"
      }
    ]
  },
  {
    "id": "wir-kaufen-dein-motorrad",
    "type": "other",
    "meta_title": "Wir kaufen dein Motorrad | MOTO-TOP - Motorrad ankauf",
    "meta_description": "Wir kaufen dein Motorrad» Alle Marken ✓ Barzahlung ✓ seriöse Abwicklung ✓ fairer Preis ✓ Jetzt kostenfrei Angebot einholen ! und sofort online zum Festpreis verkaufen",
    "page_title": "Wir kaufen dein Motorrad",
    "page_subtitle": "schnell & einfach zum Bestpreis",
    "contentHtml": "<p>Du willst dein Motorrad schnell und einfach verkaufen, möchtest aber nicht monatelang lästige Anzeigen schalten und deine Zeit mit etlichen Telefonaten und Probefahrt-Terminen vergeuden ? Dann bist du bei Moto-Top richtig, denn wir kaufen dein Motorrad. Dabei ist es egal ob du einen alten Cruiser, eine Enduro mit etlichen Kilometern auf dem Tacho oder einen neuwertige Supersportler verkaufen möchtest. Wir kaufen Marken-, Zustands-, und Laufleistungs-Unabhängig so gut wie jedes Motorrad an. Somit kannst du uns nicht nur die gängigen Motorradmarken wie Honda, Yamaha, BMW oder Suzuki anbieten, sonder auch Exoten wie Victory, Indian oder MV-Agusta.</p>\n<h2>Wie funktioniert der Ankauf mit Moto-Top</h2>\n<p>Jeder, der sein Zweirad unkompliziert und schnell loswerden will, kann einfach über unsere <a href=\"/\">Ankaufsformular</a> seine Fahrzeugdaten eintragen. Noch ein paar aussagekräftige Bilder anhängen und abschicken. Wir bewerten die Motorräder täglich und versenden Angebote, die du dir bequem online anschauen kannst . Sagt dir eine Offerte zu, ist es Möglich den Verkauf gleich online abzuschließen. Du wartest danach lediglich bis wir dein Motorrad vor Ort abholen.</p>\n<h2>Wir kaufen dein Motorrad bundesweit – egal ob Hamburg, Berlin oder München</h2>\n<p>Ich will mein Motorrad loswerden, wohne aber am Ende der Welt? Kein Problem, denn Moto-Top kauft dein Motorrad in ganz Deutschland an. Durch unsere eigenen Motorradspedition sind wir in der Lage jeden Ankauf schnell und sicher abzuwickeln. Zusätzliche Service-Leistungen, wie die kostenlose Abmeldung und Hilfe bei einem laufenden Kredit gehören ebenfalls zu deinen Vorteilen bei Motorrad-Verkauf über Moto-Top. Nutze jetzt unser Anfrageformular. Wir kaufen dein Motorrad noch heute!</p>\n",
    "images": [
      {
        "img": "/images/motorradankauf-800x430.jpeg",
        "alt": "motorradankauf"
      },
      {
        "img": "/images/motorrad_verkaufen-800x430.jpeg",
        "alt": "motorrad_verkaufen"
      },
      {
        "img": "/images/motorrad_ankauf-800x430.jpeg",
        "alt": "motorrad_ankauf"
      }
    ]
  },
  {
    "id": "unfall-motorrad-verkaufen",
    "type": "other",
    "meta_title": "Unfall- oder defektes Motorrad verkaufen",
    "meta_description": "Hatten Sie einen Unfall oder einen unglücklichen Schaden mit ihrem Motorrad ? Verkaufen Sie ihr beschädigtes Motorrad zum fairen Preis ✓ Ankauf mit kostenloser Abholung ",
    "page_title": "Unfall- oder defektes Motorrad verkaufen?",
    "page_subtitle": "Moto-Top ist ihr Motorrad-Ankauf für verunfallten und beschädigte Motorrädern",
    "contentHtml": "<p>Hatten Sie einen Unfall oder einen unglücklichen Schaden mit ihrem Motorrad und wissen nun nicht so recht was Sie damit machen sollen ? Reparieren oder Instandsetzen ist zu aufwendig und würde zu viel Geld kosten. Bieten Sie ihr Unfallmotorrad Moto-Top zum Kauf an. Ein seriöser und erfahrener Motorradankauf rund um das Thema: Unfallmotorrad, Totalschaden, Motorschaden oder Verkauf als Ersatzteilträger mit allen Möglichen Defekten.</p>\n<h2>Ankauf aller Motorräder durch geprüfte Partner</h2>\n<p>Mit Moto-Top verkaufen Sie schnell ihr verunfalltes oder defektes Motorrad zum fairen Preis. Wir arbeiten mit vielen Partnern im In- und Ausland zusammen und können somit die besten Preise für beschädigte Motorräder erzielen. Sollten wir keine Verwendung für ihr Zweirad haben vermitteln wir es völlig kostenlos an einen seriösen Partner. Holen Sie sich ein kostenloses und unverbindliches Angebot ein und verkaufen Sie ihr Unfallmotorrad noch heute an einen seriösen Ankäufer</p>\n<h2>Motorradankauf mit Abholung, Abmeldung und Barzahlung</h2>\n<p>Durch einen Sturz oder Motorschaden ist man schon verärgert genug. Belasten Sie sich daher nicht auch noch mit dem umständlichen Verkauf ihrer beschädigten Maschine. Mit Moto-Top haben Sie einen starkes Unternehmen, dass Ihnen bei Ankauf eine kostenlose Abholung ihrer beschädigten Maschine mit sofortiger Barzahlung vor Ort zusichert.</p>\n<h2>Verkaufen Sie ihr Unfallmotorrad deutlich über Restwert</h2>\n<p>Ein Angebot von Moto-Top ist völlig kostenlos und unverbindlich. Oft können wir durch unsere geprüften Partner in ganz Europa höhere Preise als in Restwertangeboten von Versicherungen erzielen. Probieren Sie es einfach aus und bieten und ihr defektes Motorrad unkompliziert über unser Ankaufsformular an. Sie erhalten in kürzester Zeit einen fairen Ankaufspreis.</p>\n",
    "images": [
      {
        "img": "/images/unfallmotorrad-ankauf.jpeg",
        "alt": "unfallmotorrad ankauf"
      },
      {
        "img": "/images/unfallmotorradankauf.jpeg",
        "alt": "unfallmotorradankauf"
      },
      {
        "img": "/images/unfall-motorrad-ankauf.jpeg",
        "alt": "unfall motorrad ankauf"
      }
    ]
  }
];

/** Prototyp: każdy link miasta → Berlin, każdy link marki → Aprilia */
export const sampleLandingFor = { city: "/ankauf-motorrad-berlin", motorbike: "/motorradankauf-aprilia" } as const;

export function findLanding(id: string) {
  return landings.find((l) => l.id === id);
}
