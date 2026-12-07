import { PhoneIcon } from "@heroicons/react/24/outline";
import { common } from "@/content/common.de";
import { phone, whatsapp } from "@/content/layout.de";
import { ButtonLink } from "./Button";
import styles from "./SideContact.module.css";

const t = common.landing_right_col;

/**
 * Boczna kolumna podstron: „Kontaktieren Sie uns”, CTA i „Ihre Vorteile”. Teksty i linki jak na produkcji.
 * Na produkcji przycisk, telefon i lista są wewnątrz h3 — tu poza nagłówkami, tagi nagłówków te same.
 */
export function SideContact() {
  return (
    <>
      <div className={styles.card}>
        <h3 className={styles.label}>{t.contact_us}</h3>
        <h3 className={styles.title}>{t.sell_your_bike}</h3>
        <p className={styles.sub}>{t.we_are_buying}</p>
        <ButtonLink href={t.form_link} arrow block>
          {t.form_link_text}
        </ButtonLink>
        <p className={styles.links}>
          <a href={phone.tel}>
            <PhoneIcon aria-hidden="true" width={20} height={20} />
            {t.phone_2}
          </a>
          <a href={whatsapp.href}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={whatsapp.icon} alt="" width={20} height={20} />
            {whatsapp.label}
          </a>
        </p>
      </div>

      <div className={styles.profits}>
        <h3 className={styles.profitsTitle}>{t.your_profits_title}</h3>
        <ul>
          {t.your_profits.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </div>
    </>
  );
}
