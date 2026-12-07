import Link from "next/link";
import { ArrowRightIcon, CalendarIcon, CheckIcon, PhoneIcon } from "@heroicons/react/24/outline";
import { StarIcon } from "@heroicons/react/24/solid";
import { home as t } from "@/content/home.de";
import { phone } from "@/content/layout.de";
import { stock, stockUi } from "@/content/stock.de";
import styles from "@/styles/HomeV3.module.css";
import { ButtonLink } from "./Button";
import { GaugeIcon } from "./GaugeIcon";
import { HomeGridV4 } from "./HomeGridV4";
import { HomeReviews } from "./HomeReviews";
import { HomeTabsV3, type TabsVariant } from "./HomeTabsV3";
import { PartnersV3 } from "./PartnersV3";


const v = t.icons_section;
const s = t.selling_section;

// „Ihre Vorteile beim Motorrad-Verkauf” — 8 pozycji z produkcji (tam karuzela po 3), tu w siatce.
// Ikony z Figmy (130:507), public/images/vorteile. `fit` odtwarza położenie grafiki w polu 70 × 70 z projektu
// (w % pola, żeby na mobile działało też w mniejszym polu): pełne pole, wyśrodkowana mniejsza grafika
// albo grafika większa od pola, zaczepiona w lewym górnym rogu.
type AdvFit = "full" | "barankauf" | "abholung" | "kaufzusagen";
const advantages: { title: string; desc: string; src: string; fit: AdvFit }[] = [
  { title: v.icon_1_title, desc: v.icon_1_desc, src: "/images/vorteile/1-abwicklung.png", fit: "full" },
  { title: v.icon_2_title, desc: v.icon_2_desc, src: "/images/vorteile/2-barankauf.png", fit: "barankauf" },
  { title: v.icon_3_title, desc: v.icon_3_desc, src: "/images/vorteile/3-abholung.svg", fit: "abholung" },
  { title: v.icon_4_title, desc: v.icon_4_desc, src: "/images/vorteile/4-abmeldung.svg", fit: "full" },
  { title: v.icon_5_title, desc: v.icon_5_desc, src: "/images/vorteile/5-fachpersonal.png", fit: "full" },
  { title: v.icon_6_title, desc: v.icon_6_desc, src: "/images/vorteile/6-kreditabloese.png", fit: "full" },
  { title: v.icon_7_title, desc: v.icon_7_desc, src: "/images/vorteile/7-preise.png", fit: "full" },
  { title: v.icon_8_title, desc: v.icon_8_desc, src: "/images/vorteile/8-kaufzusagen.svg", fit: "kaufzusagen" },
];

/** Strona główna pod hero — wspólna dla `/` (v3) i `/v4`; różnią się hero i wyglądem zakładek. */
/** tabs="grid" — wersja 4 na stronie głównej: siatka bez zakładek (HomeGridV4) */
/** reviews — opinie z Google pod zakładkami (tylko strona główna `/`; /v4 i /v5 bez nich) */
export function HomeSectionsV3({
  tabs = "classic",
  pills = false,
  reviews = false,
}: {
  tabs?: TabsVariant | "grid";
  pills?: boolean;
  reviews?: boolean;
}) {
  return (
    <>
    {/* ---------- Motorradankauf / Motorradverkauf / Deshalb wir — zakładki jak na produkcji, zaraz pod hero ---------- */}
    <section className={`${styles.tabsSection} ${tabs !== "cards" ? styles.tabsBand : ""}`}>
      <div className="container">
        {tabs === "grid" ? <HomeGridV4 /> : <HomeTabsV3 variant={tabs} pills={pills} />}
      </div>
    </section>

    {/* ---------- Opinie z Google (DO WERYFIKACJI) — zaraz pod zakładkami, przed zaletami ---------- */}
    {reviews && (
      <section className={styles.section}>
        <div className="container">
          <HomeReviews />
        </div>
      </section>
    )}

    {/* ---------- Ihre Vorteile — na produkcji pod „Über uns” w karuzeli; tu wyżej, bo to główne argumenty.
         Osiem równych kafelków, każdy z ilustracją z Figmy ---------- */}
    <section className={styles.section}>
      <div className="container">
        <div className={styles.adv}>
          <h3 className={`${styles.sectionTitle} ${styles.advHead}`}>{v.title}</h3>
          <ul className={styles.advList}>
            {advantages.map(({ title, desc, src, fit }) => (
              <li key={title}>
                <span className={styles.advIcon}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img className={styles[`advFit_${fit}`]} src={src} alt="" />
                </span>
                <h3 className={styles.advItemTitle}>{title}</h3>
                <p className={styles.advDesc}>{desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>

    {/* ---------- Motorrad-kaufen + aktueller Bestand ---------- */}
    <section className={styles.section}>
      <div className="container">
        <div className={styles.buy}>
          <div className={styles.buyText}>
            <h3 className={styles.sectionTitle}>{s.title}</h3>
            <div className={styles.buyHead}>
              <span className={styles.buyIcon}>
                {/* Kciuk z Figmy (137:689) */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/vorteile/daumen.png" alt="" width={80} height={80} />
              </span>
              <h4 className={styles.buyTitle}>{s.left_column_title}</h4>
            </div>
            <p className={styles.lead}>{s.selling_description}</p>
            <ButtonLink href={s.button_href} arrow>
              {s.button_text}
            </ButtonLink>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className={styles.buyImg} src="/images/Uber-uns-307-800x430.jpeg" alt="" width={800} height={430} />
        </div>

      </div>
    </section>

    {/* ---------- Aktueller Bestand — własny biały pas na całą szerokość, żeby oferty odróżniały się od sekcji
         „Motorrad-kaufen” nad nimi (2026-12-03; ciemny i jasnopomarańczowy odrzucone) ---------- */}
    <section className={styles.stockBand}>
      <div className="container">
        <div className={styles.stock}>
          <div className={styles.stockHead}>
            <h3 className={styles.stockTitle}>{s.moto_carousel_title}</h3>
            <p className={styles.newChip}>
              <StarIcon aria-hidden="true" width={16} height={16} />
              {s.new_bikes}
            </p>
          </div>
          {/* Na produkcji karuzela jest zasilana z API i teraz pusta. W prototypie 4 prawdziwe ogłoszenia Moto-Top
              z Kleinanzeigen (content/stock.de.ts), link do podstrony oferty /motorrad/[id]: zdjęcie, tytuł, cena, moc i pojemność, przebieg i data pierwszej rejestracji
              — te same dane co na starym moto-top.de */}
          <ul role="list" className={styles.stockList}>
            {stock.map((o) => (
              <li key={o.href} className={styles.offer}>
                <Link href={o.href} className={styles.offerLink}>
                  <span className={styles.offerImg}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={o.img} alt="" width={800} height={600} loading="lazy" />
                  </span>
                  <span className={styles.offerTitle}>{o.title}</span>
                </Link>
                <p className={styles.offerPrice}>{o.price}</p>
                <p className={styles.offerSpecs}>
                  Leistung: {o.power}; Hubraum: {o.displacement}
                </p>
                {/* Dół karty: przebieg i data po lewej, po prawej mały pomarańczowy przycisk ze strzałką do oferty
                    (DO WERYFIKACJI). Nazwa dla czytników: „Zum Angebot: tytuł oferty” */}
                <div className={styles.offerFoot}>
                  <ul role="list" className={styles.offerChips}>
                    <li>
                      <GaugeIcon />
                      {o.km}
                    </li>
                    <li>
                      <CalendarIcon aria-hidden="true" width={16} height={16} />
                      {o.ez}
                    </li>
                  </ul>
                  <Link href={o.href} className={styles.offerArrow} aria-label={`${stockUi.toOffer}: ${o.title}`}>
                    <ArrowRightIcon aria-hidden="true" width={20} height={20} />
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>

    {/* ---------- Partner ---------- */}
    <section className={styles.section}>
      <div className="container">
        <PartnersV3 />
      </div>
    </section>

    {/* ---------- CTA — ciemna karta (jak v2, bez pomarańczowej krawędzi) ---------- */}
    <section className={`${styles.section} ${styles.ctaSection}`}>
      <div className="container">
        <div className={`${styles.cta} on-dark`}>
          <div>
            <h1 className={styles.ctaTitle}>{t.form_link_section.title}</h1>
            <h4 className={styles.ctaSub}>{t.form_link_section.sub_title}</h4>
          </div>
          <a href={phone.tel} className={styles.ctaPhone}>
            <PhoneIcon aria-hidden="true" width={28} height={28} />
            <span>{t.form_link_section.phone_number}</span>
          </a>
          <ButtonLink href={t.form_link_section.form_link} arrow className={styles.ctaButton}>
            {t.form_link_section.form}
          </ButtonLink>
        </div>
      </div>
    </section>
    </>
  );
}
