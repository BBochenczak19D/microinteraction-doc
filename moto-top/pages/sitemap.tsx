import Head from "next/head";
import Link from "next/link";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import { Layout } from "@/components/Layout";
import { PageHead } from "@/components/PageHead";
import { SideContact } from "@/components/SideContact";
import { landings } from "@/content/common.de";
import { sampleLandingFor } from "@/content/landings.de";
import { sitemap as t } from "@/content/sitemap.de";
import styles from "@/styles/Sitemap.module.css";
import sub from "@/styles/Subpage.module.css";

// Prototyp: jak w stopce — miasta prowadzą do Berlina, marki do Aprilii (na produkcji każdy do własnej strony)
const cities = landings.filter((l) => l.type === "city").map((l) => ({ name: l.page_title, href: sampleLandingFor.city }));
const brands = landings.filter((l) => l.type === "motorbike").map((l) => ({ name: l.page_title, href: sampleLandingFor.motorbike }));

function Links({ items }: { items: readonly { name: string; href: string }[] }) {
  return (
    <ul role="list" className={styles.list}>
      {items.map((i) => (
        <li key={i.name}>
          <Link href={i.href} className={styles.link}>
            {i.name}
            <ArrowRightIcon aria-hidden="true" width={16} height={16} />
          </Link>
        </li>
      ))}
    </ul>
  );
}

/**
 * Sitemap (/sitemap) — nagłówki i linki 1:1 z produkcji: h1 „Sitemap”, h2 „Mototop Sitemap”, potem trzy grupy
 * (h2 „Sitemap”, „bundesweiter Motorradankauf”, „Ankauf aller Motorradmarken”), z prawej panel kontaktu.
 */
export default function Sitemap() {
  return (
    <Layout theme="theme-v2 theme-v3">
      <Head>
        <title>{t.meta_title}</title>
        <meta name="description" content={t.meta_description} />
      </Head>

      <div className={sub.page}>
        <PageHead title={t.page_title} />

        <div className={`container ${sub.grid}`}>
          <div className={sub.main}>
            <h2 className={sub.h2}>{t.title_header}</h2>
            <section className={styles.group}>
              <h2 className={styles.groupTitle}>{t.sitemap}</h2>
              <Links items={t.sitemap_liks} />
            </section>
            <section className={styles.group}>
              <h2 className={styles.groupTitle}>{t.cities}</h2>
              <Links items={cities} />
            </section>
            <section className={styles.group}>
              <h2 className={styles.groupTitle}>{t.motorbikes}</h2>
              <Links items={brands} />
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
