import { common } from "@/content/common.de";
import styles from "./PartnersV3.module.css";

const p = common.partners_section;

/** Partnerzy: w kartach tylko logotypy, opisy pod kartami. Strona główna i Über Uns. */
export function PartnersV3() {
  return (
    <>
      <h4 className={styles.title}>{p.title}</h4>
      <ul className={styles.partners}>
        <li>
          <a href="https://estimoto.de/" className={styles.logoBox}>
            {/* Nowe oficjalne logo z estimoto.de (/images/estimoto-logo.png, 521 × 99, przezroczyste tło) — pobrane 2026-12-03 */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/partners_estimoto.png" alt="Estimoto logo" width={521} height={99} />
          </a>
          <div className={styles.partnerDesc}>
            <a href="https://estimoto.de/motorrad-verkaufen">{p.estimoto_title}</a> {p.estimoto_desc}
          </div>
        </li>
        <li>
          <span className={styles.logoBox}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/credit-plus.jpeg" alt="Credit plus" width={220} height={85} />
          </span>
          <div className={styles.partnerDesc}>{p.real_grant_desc}</div>
        </li>
        <li>
          <span className={styles.logoBox}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/partners_nobel.png" alt="Nöbel" width={220} height={85} />
          </span>
          <div className={styles.partnerDesc}>{p.nobel_desc}</div>
        </li>
        <li>
          {/* Spedimoto zamiast Moto-Top Transport (ta sama firma po zmianie nazwy). Logo ze spedimoto.de */}
          <a href="https://spedimoto.de/" className={styles.logoBox}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/partners_spedimoto.png" alt="Spedimoto logo" width={361} height={63} />
          </a>
          <div className={styles.partnerDesc}>{p.spedimoto_desc}</div>
        </li>
      </ul>
    </>
  );
}
