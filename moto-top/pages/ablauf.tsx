import Head from "next/head";
import Link from "next/link";
import { Layout } from "@/components/Layout";
import { PageHead } from "@/components/PageHead";
import { SideContact } from "@/components/SideContact";
import { howItWorks as t } from "@/content/pages.de";
import styles from "@/styles/Ablauf.module.css";
import sub from "@/styles/Subpage.module.css";

const { section_1: s1, section_2: s2, section_3: s3, section_4: s4, section_5: s5, section_6: s6 } = t;

const steps = [
  {
    header: s1.header,
    body: (
      <p className={sub.text}>
        {s1.p_1} <Link href="/ankaufsformular">{s1.form_link}</Link> {s1.p_2}
      </p>
    ),
  },
  { header: s2.header, body: <p className={sub.text}>{s2.p_1}</p> },
  { header: s3.header, body: <p className={sub.text}>{s3.p_1}</p> },
  { header: s4.header, body: <p className={sub.text}>{s4.p_1}</p> },
  {
    header: s5.header,
    body: (
      <>
        <p className={sub.text}>{s5.p_1}</p>
        <p className={sub.text}>{s5.p_2}</p>
      </>
    ),
  },
];

/** „Ablauf”: pięć kroków z produkcji jako oś czasu. Numery to dekoracja (`aria-hidden`), lista jest numerowana semantycznie. */
export default function Ablauf() {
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
            <section className={sub.block}>
              <h2 className={sub.h2}>{t.title_header}</h2>
              <ol role="list" className={styles.steps}>
                {steps.map((s, i) => (
                  <li key={s.header}>
                    <span className={styles.num} aria-hidden="true">
                      {i + 1}
                    </span>
                    <div className={sub.block}>
                      <h3 className={sub.h3}>{s.header}</h3>
                      {s.body}
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            <section className={`${sub.card} ${sub.block}`}>
              <h3 className={sub.h3}>{s6.header}</h3>
              <ul className={sub.bullets}>
                {[s6.li_1, s6.li_2, s6.li_3, s6.li_4, s6.li_5, s6.li_6].map((b) => (
                  <li key={b}>{b}</li>
                ))}
                <li>
                  <span>
                    {s6.li_7} <Link href="/motorrad-verkaufen">{s6.link}</Link>
                  </span>
                </li>
              </ul>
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
