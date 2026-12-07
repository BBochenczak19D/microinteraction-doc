import Link from "next/link";
import { a11y } from "@/content/a11y.de";
import styles from "./PageHead.module.css";

/**
 * Ciemny pas podstrony v3 (Figma 63:4599): breadcrumb, h1 i opcjonalny h2 na #2b2b2b, z prawej pomarańczowy kształt.
 * `narrow`: zostawione dla zgodności — tytuł i tak stoi w lewej kolumnie od 1024 px.
 * `subtitle`: h2 pod tytułem (jak na produkcji na /motorrad).
 * `compact`: mniejszy h1 dla długich tytułów (podstrony ofert) — mieści się w 2 liniach.
 */
export function PageHead({ title, subtitle, compact }: { title: string; subtitle?: string; narrow?: boolean; compact?: boolean }) {
  return (
    <section className={`${styles.head} ${compact ? styles.compact : ""} on-dark`}>
      <span className={styles.shape} aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/v5/orange-shape.svg" alt="" width={822} height={717} />
      </span>
      <div className={`container ${styles.inner}`}>
        <nav aria-label={a11y.breadcrumb}>
          <ol className={styles.crumbs}>
            <li>
              <Link href="/">MOTO-TOP - Motorrad ankauf</Link>
            </li>
            <li aria-hidden="true">&gt;</li>
            <li aria-current="page">{title}</li>
          </ol>
        </nav>
        <h1 className={styles.h1}>{title}</h1>
        {subtitle && <h2 className={styles.subtitle}>{subtitle}</h2>}
      </div>
    </section>
  );
}
