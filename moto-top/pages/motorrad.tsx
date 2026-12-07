import { useState } from "react";
import Head from "next/head";
import { CheckIcon } from "@heroicons/react/20/solid";
import { Layout } from "@/components/Layout";
import { PageHead } from "@/components/PageHead";
import { Select } from "@/components/Select";
import Link from "next/link";
import { CalendarIcon } from "@heroicons/react/24/outline";
import { motorcycleOffers } from "@/content/motorrad-offers.de";
import { motorradPage as t } from "@/content/motorrad.de";
import styles from "@/styles/Motorrad.module.css";
import sub from "@/styles/Subpage.module.css";
import { GaugeIcon } from "@/components/GaugeIcon";
import { SideReviews } from "@/components/SideReviews";

/**
 * „Motorrad kaufen” (/motorrad) w stylu podstron v3. Treść, nagłówki (h1, h2, h3) i kolejność jak na produkcji.
 * Lista ofert z content/motorrad-offers.de.ts (link do /motorrad/[id]); „Neu im Angebot” puste. Sortowanie zmienia tylko wybór w polu.
 */
export default function Motorrad() {
  const [sort, setSort] = useState<string>(t.sort_options[0].value);

  return (
    <Layout theme="theme-v2 theme-v3">
      <Head>
        <title>{t.page_title}</title>
        <meta name="description" content={t.page_description} />
      </Head>

      <div className={sub.page}>
        <PageHead title={t.title} subtitle={t.subtitle} narrow />

        <div className={`container ${sub.grid}`}>
          <div className={sub.main}>
            <div className={styles.toolbar}>
              <label htmlFor="sort" className={styles.sortLabel}>
                {t.sort_label}
              </label>
              {/* Ten sam Select co w formularzach (bez systemowej listy przeglądarki); label htmlFor="sort" → inputId */}
              <div className={styles.selectWrap}>
                <Select
                  id="sort"
                  describedBy={undefined}
                  invalid={false}
                  options={t.sort_options}
                  value={sort}
                  onChange={setSort}
                />
              </div>
            </div>

            {/* Lista ofert jak na produkcji (karta: zdjęcie, nazwa, cena, Leistung/Hubraum/Antriebsart, przebieg, data).
                Na produkcji jest też BMW R75/7 — w prototypie tylko oferta, dla której jest podstrona */}
            <ul role="list" className={styles.offers}>
              {motorcycleOffers.map((o) => (
                <li key={o.id} className={styles.offer}>
                  <Link href={`/motorrad/${o.id}`} className={styles.offerImg} tabIndex={-1} aria-hidden="true">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={o.photos[0].src} alt="" width={o.photos[0].width} height={o.photos[0].height} />
                  </Link>
                  <div className={styles.offerBody}>
                    <div className={styles.offerTop}>
                      <Link href={`/motorrad/${o.id}`} className={styles.offerName}>
                        {o.name}
                      </Link>
                      <p className={styles.offerPrice}>{o.list_price}</p>
                    </div>
                    <p className={styles.offerSpecs}>
                      Leistung: {o.power}; Hubraum: {o.capacity}; Antriebsart: {o.drive_type};
                    </p>
                    <ul role="list" className={styles.offerChips}>
                      <li>
                        <GaugeIcon />
                        {o.total_mileage}
                      </li>
                      <li>
                        <CalendarIcon aria-hidden="true" width={16} height={16} />
                        {o.first_registration}
                      </li>
                    </ul>
                  </div>
                </li>
              ))}
            </ul>

            <div className={sub.block}>
              <p className={sub.text}>{t.p_1}</p>
              {/* role="list": display:grid zdejmuje semantykę listy w Safari/VoiceOver */}
              <ul role="list" className={styles.tiles}>
                {t.list.map((item) => (
                  <li key={item}>
                    <span className={styles.check} aria-hidden="true">
                      <CheckIcon width={20} height={20} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <section className={sub.block}>
              <h2 className={sub.h2}>{t.h2_delivery}</h2>
              <p className={sub.text}>{t.p_delivery}</p>
            </section>

            <section className={sub.block}>
              <h2 className={sub.h2}>{t.h2_risk}</h2>
              <p className={sub.text}>{t.p_risk}</p>
            </section>
          </div>

          <div className={sub.side}>
            <div className={styles.why}>
              <h3 className={styles.whyTitle}>{t.why_title}</h3>
              <p className={styles.whyText}>{t.why_text}</p>
            </div>
            {/* Opinie z Google (DO WERYFIKACJI) — ten sam schemat co na stronie głównej */}
            <SideReviews />
            <div className={styles.newBox}>
              <h3 className={styles.newTitle}>{t.new_title}</h3>
              <ul className={styles.newList} />
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
