import Head from "next/head";
import { useRouter } from "next/router";
import { ClockIcon } from "@heroicons/react/24/outline";
import { Layout } from "@/components/Layout";
import { sampleHashId, thankYou as t } from "@/content/thankyou.de";
import styles from "@/styles/ThankYou.module.css";
import sub from "@/styles/Subpage.module.css";

/**
 * Strona podziękowania (/thankyou/[context]) w stylu v3 — treść i warianty 1:1 z produkcji:
 * „accepted” — oferta przyjęta, „expired” — oferta wygasła, inny context — zapytanie przyjęte.
 * Na produkcji jedyny nagłówek to h1. Numer identyfikacyjny z ?hashId=… (w prototypie przykładowy).
 */
export default function ThankYouPage() {
  const { query, isReady } = useRouter();
  const context = String(query.context ?? "");
  const hashId = typeof query.hashId === "string" && query.hashId ? query.hashId : sampleHashId;
  const mail = `mailto:${t.email_address}`;

  return (
    <Layout theme="theme-v2 theme-v3">
      <Head>
        <title>{t.page_title}</title>
        <meta name="robots" content="noindex" />
      </Head>

      <div className={`${sub.page} ${styles.page}`}>
        <div className={`${styles.band} on-dark`} aria-hidden="true" />
        <div className={`container ${styles.wrap}`}>
          {/* Treść dopiero po odczytaniu adresu (isReady) — bez mignięcia wariantu „Vielen Dank!” przed „accepted”/„expired” */}
          <section className={styles.card} style={isReady ? undefined : { visibility: "hidden" }}>
            {context === "accepted" ? (
              <>
                <span className={styles.icon} aria-hidden="true">
                  {/* Kciuk z Figmy (137:689) */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img className={styles.thumb} src="/images/vorteile/daumen.png" alt="" width={112} height={112} />
                </span>
                <h1 className={styles.title}>{t.offer_accepted}!</h1>
                <p className={styles.text}>
                  {t.offer_congratulations}
                  <br />
                  {t.offer_contact_body}
                </p>
                <p className={styles.thanks}>{t.offer_thank_you}</p>
              </>
            ) : context === "expired" ? (
              <>
                <span className={`${styles.icon} ${styles.iconWarn}`} aria-hidden="true">
                  <ClockIcon width={64} height={64} />
                </span>
                <h1 className={styles.title}>{t.offer_expired}</h1>
                <p className={styles.text}>{t.offer_expired_description}</p>
                <p className={styles.text}>
                  {t.offer_expired_subdesc}
                  <br />
                  <a href="tel:+491737009292" className={styles.link}>
                    {t.phone}
                  </a>
                  <a href={mail} className={styles.link}>
                    {" "}
                    ({t.email_address}){" "}
                  </a>
                </p>
              </>
            ) : (
              <>
                <span className={styles.icon} aria-hidden="true">
                  {/* Ikona „check” z Figmy (154:3703) — po wysłaniu zgłoszenia */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img className={styles.check} src="/images/thankyou/check.png" alt="" width={96} height={96} />
                </span>
                <h1 className={styles.title}>{t.thank_you}</h1>
                <p className={styles.text}>{t.text_estimating}</p>
              </>
            )}

            <div className={styles.idBlock}>
              <p className={styles.idLabel}>{`${t.id_label_title}: `}</p>
              <p className={styles.id}>{hashId}</p>
            </div>

            <p className={styles.info}>
              <span>{t.text_questions}</span>
              <a href={mail} className={styles.link}>{` (${t.email_address}) `}</a>.
              <br />
              <span>{t.text_id}</span>
              <span>
                <strong> {hashId} </strong>
                {t.text_subject_field}
              </span>
            </p>

            <div className={styles.footer}>
              <span>
                {t.text_inquiry}
                <a href={mail} className={styles.link}>{` (${t.email_address}) `}</a>
              </span>
            </div>
          </section>
        </div>
      </div>
    </Layout>
  );
}
