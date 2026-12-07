import Head from "next/head";
import { GoogleReviews } from "@/components/GoogleReviews";
import { Layout } from "@/components/Layout";
import { MessageForm } from "@/components/MessageForm";
import { PageHead } from "@/components/PageHead";
import { formErrors } from "@/content/form-errors.de";
import { mobileRating, referenzenPage as t } from "@/content/referenzen.de";
import styles from "@/styles/Referenzen.module.css";
import sub from "@/styles/Subpage.module.css";

const QUOTE_PATH =
  "M0 24V13.5C0 6 4.5 1.5 12 0v5C8.5 6 6.8 8.2 6.5 11H13v13H0Zm19 0V13.5C19 6 23.5 1.5 31 0v5c-3.5 1-5.2 3.2-5.5 6H32v13H19Z";

/**
 * „Unsere Referenzen” w stylu strony głównej: biały pas z nagłówkiem, karta formularza po prawej nachodzi na pas.
 * Treść, nagłówki i kolejność nagłówków jak na produkcji. Na telefonie formularz jest przed opiniami.
 */
export default function Referenzen() {
  return (
    <Layout theme="theme-v2 theme-v3">
      <Head>
        <title>{t.page_title}</title>
        <meta name="description" content={t.page_description} />
      </Head>

      <div className={sub.page}>
        <PageHead title={t.page_name} narrow />

        <div className={`container ${sub.grid} ${sub.wideSide}`}>
          <div className={`${sub.main} ${styles.intro}`}>
            <p className={styles.lead}>{t.paragraph_1}</p>
            <p className={styles.text}>{t.paragraph_2}</p>
            <p className={styles.text}>{t.paragraph_3}</p>

            <div className={`${styles.thanks} on-dark`}>
              <svg className={styles.quote} viewBox="0 0 32 24" width="32" height="24" fill="currentColor" aria-hidden="true">
                <path d={QUOTE_PATH} />
              </svg>
              <div>
                <h3 className={styles.thanksTitle}>{t.header_title}</h3>
                <p className={styles.thanksText}>{t.header_subtitle}</p>
              </div>
            </div>
          </div>

          <div className={sub.side}>
            <MessageForm
              title={t.form_title}
              labels={{ name: t.name_label, email: t.email_label, text: t.text_label }}
              send={t.send}
              textError={formErrors.reference}
              logLabel="Referenz payload"
            />
            <a href={mobileRating.href} className={styles.rating}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={mobileRating.src} alt={mobileRating.alt} width={mobileRating.width} height={mobileRating.height} />
            </a>
          </div>

          {/* Zamiast suchych opinii z produkcji (content/referenzen.de.ts → references, zostają w danych) — opinie z Google */}
          <GoogleReviews className={sub.main} />
        </div>
      </div>
    </Layout>
  );
}
