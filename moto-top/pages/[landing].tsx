import type { GetStaticPaths, GetStaticProps } from "next";
import Head from "next/head";
import { ImageSlider } from "@/components/ImageSlider";
import { Layout } from "@/components/Layout";
import { PageHead } from "@/components/PageHead";
import { SideContact } from "@/components/SideContact";
import { findLanding, landings, type Landing } from "@/content/landings.de";
import sub from "@/styles/Subpage.module.css";
import styles from "@/styles/Landing.module.css";

/**
 * Landing miasta / marki (na produkcji szablon /[id]) w stylu podstron v3 — jak /motorrad-ankauf:
 * ciemny pas z h1 i podtytułem (h2), po lewej 3 zdjęcia i treść (HTML 1:1 z produkcji, h2 w treści),
 * po prawej panel „Kontaktieren Sie uns”. W prototypie tylko Berlin i Aprilia.
 */
export default function LandingPage({ landing }: { landing: Landing }) {
  return (
    <Layout theme="theme-v2 theme-v3">
      <Head>
        <title>{landing.meta_title}</title>
        <meta name="description" content={landing.meta_description} />
      </Head>

      <div className={sub.page}>
        <PageHead title={landing.page_title} subtitle={landing.page_subtitle} />

        <div className={`container ${sub.grid}`}>
          <div className={sub.main}>
            <ImageSlider images={landing.images.map((i) => ({ src: i.img, alt: i.alt }))} />
            {/* Treść to HTML 1:1 z produkcji (statyczny plik w repo) */}
            <div className={styles.content} dangerouslySetInnerHTML={{ __html: landing.contentHtml }} />
          </div>

          <div className={sub.side}>
            <SideContact />
          </div>
        </div>
      </div>
    </Layout>
  );
}

export const getStaticPaths: GetStaticPaths = async () => ({
  paths: landings.map((l) => ({ params: { landing: l.id } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps<{ landing: Landing }> = async ({ params }) => {
  const landing = findLanding(String(params?.landing));
  return landing ? { props: { landing } } : { notFound: true };
};
