import Head from "next/head";
import Link from "next/link";
import { Layout } from "@/components/Layout";
import { PageHead } from "@/components/PageHead";
import { SideContact } from "@/components/SideContact";
import { sellMotorcycle as t } from "@/content/pages.de";
import sub from "@/styles/Subpage.module.css";

const { section_1: s1, section_2: s2, section_3: s3, section_4: s4 } = t;

// Kolejność jak na produkcji: pozycja li_2 jest tam wyświetlana dwa razy, a li_6 („kostenlose Abmeldung”)
// wcale. Zostawione 1:1 — patrz „Problemy z produkcji” w README.
const benefits = [s1.li_1, s1.li_2, s1.li_2, s1.li_3, s1.li_4, s1.li_5];

export default function MotorradVerkaufen() {
  return (
    <Layout theme="theme-v2 theme-v3">
      <Head>
        <title>{t.meta_title}</title>
        <meta name="description" content={t.meta_description} />
      </Head>

      <div className={sub.page}>
        <PageHead title={t.page_title} narrow />

        <div className={`container ${sub.grid}`}>
          <div className={sub.main}>
            <div className={sub.block}>
              <p className={sub.text}>{s1.p_1}</p>
              <ul className={`${sub.card} ${sub.bullets}`}>
                {benefits.map((b, i) => (
                  <li key={`${b}-${i}`}>{b}</li>
                ))}
              </ul>
            </div>

            <section className={sub.block}>
              <h2 className={sub.h2}>{s2.header}</h2>
              <p className={sub.text}>
                {s2.p_1} <Link href="/ablauf">{s2.selling_proccess}</Link> {s2.p_2} <strong>{s2.in_24_hours}</strong> {s2.p_3}{" "}
                <a href="https://transport.moto-top.de/">{s2.spedition}</a> {s2.p_4}
              </p>
            </section>

            <section className={sub.block}>
              <h2 className={sub.h2}>{s3.header}</h2>
              <p className={sub.text}>{s3.p_1}</p>
            </section>

            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/ablauf.jpeg" alt={t.main_image_alt} width={1080} height={3067} loading="lazy" />

            <section className={sub.block}>
              <h3 className={sub.h3}>{s4.header}</h3>
              <p className={sub.text}>{s4.p_1}</p>
              <ul className={`${sub.card} ${sub.bullets}`}>
                {[s4.li_1, s4.li_2, s4.li_3].map((q) => (
                  <li key={q}>{q}</li>
                ))}
              </ul>
              <p className={sub.text}>{s4.p_2}</p>
              <p className={sub.text}>{s4.p_3}</p>
              <p className={sub.text}>
                {s4.p_4} <Link href="/wir-kaufen-dein-motorrad">{s4.we_are_buying}</Link> {s4.p_5}
              </p>
            </section>
          </div>

          <div className={sub.side}>
            <SideContact />
          </div>
        </div>
      </div>
    </Layout>
  );
}
