import Head from "next/head";
import Link from "next/link";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import { ButtonLink } from "@/components/Button";
import { Layout } from "@/components/Layout";
import { desktopNav } from "@/content/layout.de";
import { notFound as t } from "@/content/notfound.de";
import { home } from "@/content/home.de";
import styles from "@/styles/NotFound.module.css";

/**
 * Własna strona 404 w stylu v3 (na produkcji domyślna strona Next.js bez menu). Ciemny pas z dużym „404”
 * (bez pomarańczowego kształtu), tytuł, krótki tekst, przycisk do formularza i linki z menu.
 * Teksty DO WERYFIKACJI (content/notfound.de.ts).
 */
export default function NotFoundPage() {
  const links = desktopNav.flatMap((i) => [{ label: i.label, href: i.href }, ...(("children" in i && i.children) || [])]);

  return (
    <Layout theme="theme-v2 theme-v3">
      <Head>
        <title>{t.page_title}</title>
        <meta name="robots" content="noindex" />
      </Head>

      <section className={`${styles.hero} on-dark`}>
        <div className={`container ${styles.inner}`}>
          <p className={styles.code} aria-hidden="true">
            {t.code}
          </p>
          <h1 className={styles.title}>{t.title}</h1>
          <p className={styles.text}>{t.text}</p>
          <ButtonLink href={home.form_link} arrow>
            {home.form}
          </ButtonLink>
        </div>
      </section>

      <div className={styles.linksBand}>
        <nav className="container" aria-label={t.title}>
          <ul role="list" className={styles.links}>
            {links.map((l) => (
              <li key={l.href + l.label}>
                <Link href={l.href} className={styles.link}>
                  {l.label}
                  <ArrowRightIcon aria-hidden="true" width={18} height={18} />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </Layout>
  );
}
