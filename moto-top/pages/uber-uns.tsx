import Head from "next/head";
import Link from "next/link";
import { ImageSlider } from "@/components/ImageSlider";
import { Layout } from "@/components/Layout";
import { PageHead } from "@/components/PageHead";
import { PartnersV3 } from "@/components/PartnersV3";
import { aboutUs as t } from "@/content/pages.de";
import sub from "@/styles/Subpage.module.css";
import styles from "@/styles/UberUns.module.css";

const gallery1 = [
  { src: "/images/Uber-uns-307-800x430.jpeg", alt: "angekaufte Motorräder im Ausstellungsraum" },
  { src: "/images/Uber-uns-0309-800x430.jpeg", alt: "Geschäftsräume von Moto-Top" },
  { src: "/images/uber-uns-0362-800x430.jpeg", alt: "Mitarbeiter verlädt ein angekauftes Motorrad" },
];

const gallery2 = [
  { src: "/images/uber-uns-400-800x430.jpeg", alt: "Motorrad verkaufen - mit kostenloser Abholung" },
  { src: "/images/uber-uns-0312-800x430.jpeg", alt: "Kawasaki und Yamaha nach erfolgreichem Motorradankauf" },
  { src: "/images/uber-uns-0367-800x430.jpeg", alt: "Motorradankauf - richtige Sicherung" },
];

function Gallery({ images }: { images: typeof gallery1 }) {
  return <ImageSlider images={images} />;
}

/** „Über Uns”: osobista historia firmy — tytuł po lewej, tekst po prawej, zdjęcia z produkcji między sekcjami. */
export default function UberUns() {
  return (
    <Layout theme="theme-v2 theme-v3">
      <Head>
        <title>{t.page_title}</title>
        <meta name="description" content={t.page_description} />
      </Head>

      <div className={sub.page}>
        <PageHead title={t.page_name} />

        <div className={`container ${styles.content}`}>
          <Gallery images={gallery1} />

          <section className={styles.story}>
            <h2 className={sub.h2}>{t.section_1_title}</h2>
            <div className={sub.block}>
              <p className={sub.text}>{t.section_1_paragraph_1}</p>
              <p className={sub.text}>{t.section_1_paragraph_2}</p>
              <p className={sub.text}>{t.section_1_paragraph_3}</p>
            </div>
          </section>

          <section className={styles.story}>
            <h2 className={sub.h2}>{t.section_2_title}</h2>
            <div className={sub.block}>
              <p className={sub.text}>{t.section_2_paragraph_1}</p>
              <p className={sub.text}>
                {t.section_2_paragraph_2}
                <br />
                {t.section_2_paragraph_3} <Link href="/motorrad-ankauf">{t.home_page_link}</Link> {t.section_2_paragraph_4}
              </p>
              <p className={styles.signature}>{t.signature}</p>
            </div>
          </section>

          <Gallery images={gallery2} />

          <section>
            <PartnersV3 />
          </section>
        </div>
      </div>
    </Layout>
  );
}
