import Head from "next/head";
import { Layout } from "@/components/Layout";
import { LegalArticle } from "@/components/LegalArticle";
import { PageHead } from "@/components/PageHead";
import { datenschutz as t } from "@/content/datenschutz.de";
import styles from "@/styles/Legal.module.css";
import sub from "@/styles/Subpage.module.css";

/**
 * Datenschutzerklärung w stylu podstron v3 (szablon jak Impressum): ciemny pas z h1, pod nim biała karta z treścią HTML 1:1 z produkcji.
 */
export default function Datenschutz() {
  return (
    <Layout theme="theme-v2 theme-v3">
      <Head>
        <title>{t.meta_title}</title>
        <meta name="description" content={t.meta_description} />
      </Head>

      <div className={sub.page}>
        <PageHead title={t.page_title} />
        <div className={`container ${styles.wrap}`}>
          <LegalArticle html={t.contentHtml} toc />
        </div>
      </div>
    </Layout>
  );
}
