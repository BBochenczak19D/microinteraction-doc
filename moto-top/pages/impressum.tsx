import Head from "next/head";
import { Layout } from "@/components/Layout";
import { PageHead } from "@/components/PageHead";
import { impressum as t } from "@/content/impressum.de";
import styles from "@/styles/Legal.module.css";
import sub from "@/styles/Subpage.module.css";

/**
 * Impressum w stylu podstron v3: ciemny pas z h1, pod nim biała karta z treścią (HTML 1:1 z produkcji: h2 z nazwą
 * firmy, adres, telefony, e-mail, konto, informacja ODR). Bez panelu bocznego — jak na produkcji.
 */
export default function Impressum() {
  return (
    <Layout theme="theme-v2 theme-v3">
      <Head>
        <title>{t.meta_title}</title>
        <meta name="description" content={t.meta_description} />
      </Head>

      <div className={sub.page}>
        <PageHead title={t.page_title} />
        <div className={`container ${styles.wrap}`}>
          {/* HTML 1:1 z produkcji (statyczny plik w repo) */}
          <article className={styles.card} dangerouslySetInnerHTML={{ __html: t.contentHtml }} />
        </div>
      </div>
    </Layout>
  );
}
