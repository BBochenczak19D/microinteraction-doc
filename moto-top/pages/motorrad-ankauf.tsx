import Head from "next/head";
import { LightBulbIcon } from "@heroicons/react/24/outline";
import { ImageSlider } from "@/components/ImageSlider";
import { Layout } from "@/components/Layout";
import { PageHead } from "@/components/PageHead";
import { SideContact } from "@/components/SideContact";
import { SideReviews } from "@/components/SideReviews";
import { motorcyclePurchase as t } from "@/content/pages.de";
import sub from "@/styles/Subpage.module.css";

const { section_1: s1, section_2: s2, section_3: s3, section_4: s4, section_5: s5 } = t;

const gallery = [
  { src: "/images/motorrad-ankauf-1.jpeg", alt: "Ankauf aller Marken" },
  { src: "/images/motorrad-ankauf-2.jpeg", alt: "Ankauf aller Motorradmodelle" },
  { src: "/images/motorrad-ankauf-3.jpeg", alt: "Verladung nach Motorradankauf" },
];

export default function MotorradAnkauf() {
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
            <ImageSlider images={gallery} />

            <div className={sub.block}>
              <p className={sub.text}>{s1.p_1}</p>
              <ul className={`${sub.card} ${sub.bullets}`}>
                {[s1.li_1, s1.li_2, s1.li_3, s1.li_4].map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
              <p className={sub.text}>{s1.p_2}</p>
            </div>

            <section className={sub.block}>
              <h2 className={sub.h2}>{s2.header}</h2>
              <p className={sub.text}>{s2.p_1}</p>
            </section>

            <section className={sub.block}>
              <h3 className={sub.h3}>{s3.header}</h3>
              <p className={sub.text}>{s3.p_1}</p>
            </section>

            <section className={sub.block}>
              <h3 className={sub.h3}>{s4.header}</h3>
              <p className={sub.text}>{s4.p_1}</p>
              <div className={sub.tip}>
                <span className={sub.tipIcon} aria-hidden="true">
                  <LightBulbIcon width={26} height={26} />
                </span>
                <p className={sub.tipText}>
                  <strong>{s4.bold_text}</strong> {s4.p_2}
                </p>
              </div>
              <p className={sub.text}>{s4.p_3}</p>
            </section>

            <section className={sub.block}>
              <h3 className={sub.h3}>{s5.header}</h3>
              <p className={sub.text}>{s5.p_1}</p>
            </section>
          </div>

          <div className={sub.side}>
            <SideContact />
            {/* Opinie z Google (DO WERYFIKACJI) — jak w panelu /motorrad */}
            <SideReviews />
          </div>
        </div>
      </div>
    </Layout>
  );
}
