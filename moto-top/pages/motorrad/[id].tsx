import type { GetStaticPaths, GetStaticProps } from "next";
import Head from "next/head";
import { EnvelopeIcon, MapPinIcon, PhoneIcon } from "@heroicons/react/24/outline";
import { Layout } from "@/components/Layout";
import { OfferGallery } from "@/components/OfferGallery";
import { PageHead } from "@/components/PageHead";
import { whatsapp } from "@/content/layout.de";
import { findOffer, motorcycleOffers, singleMotorcycle as t, type MotorcycleOffer } from "@/content/motorrad-offers.de";
import styles from "@/styles/Offer.module.css";
import sub from "@/styles/Subpage.module.css";

/**
 * Podstrona oferty (/motorrad/[id]) w stylu podstron v3. Treść, nagłówki i alt zdjęć 1:1 z produkcji
 * (h1 nazwa, h3 cena, h3 nazwa nad opisem, h3 „Kontakt!”). Układ: galeria po lewej, karta z ceną i danymi
 * oraz kontakt po prawej (nachodzi na ciemny pas jak na innych podstronach), opis pod galerią.
 * Na telefonie: galeria → cena i dane → kontakt → opis.
 */
export default function MotorradOffer({ offer }: { offer: MotorcycleOffer }) {
  const specs: [string, string][] = [
    [t.brand_and_model, offer.name],
    [t.first_registration, offer.first_registration],
    [t.total_mileage, offer.total_mileage],
    [t.capacity, offer.capacity],
    [t.drive_type, offer.drive_type],
    [t.next_hu, offer.next_hu],
    [t.previous_owners, offer.previous_owners],
  ];

  return (
    <Layout theme="theme-v2 theme-v3">
      <Head>
        <title>{offer.name + t.page_title}</title>
        <meta name="description" content={t.meta_description + offer.name} />
      </Head>

      <div className={sub.page}>
        <PageHead title={offer.name} compact />

        <div className={`container ${styles.layout}`}>
          <div className={styles.galleryCol}>
            <OfferGallery photos={offer.photos} name={offer.name} />
          </div>

          <aside className={styles.aside}>
            <div className={styles.priceCard}>
              <h3 className={styles.price}>{offer.price}</h3>
              <p className={styles.vat}>{t.gross_price}</p>
              <dl className={styles.specs}>
                {/* Wszystkie wiersze w jednym układzie: etykieta po lewej, wartość po prawej (także „Marke, Modell”, prośba 2026-12-03) */}
                {specs.map(([label, value]) => (
                  <div key={label} className={styles.specRow}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className={`${styles.contact} on-dark`}>
              <h3 className={styles.contactTitle}>{t.contact}</h3>
              <p className={styles.contactLead}>{t.contact_us}</p>
              <ul role="list" className={styles.contactList}>
                <li>
                  <a href={`tel:${t.phone_2.replace(/\s/g, "")}`} className={styles.contactPhone}>
                    <PhoneIcon aria-hidden="true" width={22} height={22} />
                    {t.phone_2}
                  </a>
                </li>
                <li>
                  {/* Na produkcji WhatsApp na tej stronie prowadzi do numeru skupu (+49 173 7009292), nie do numeru sprzedawcy — zostawione 1:1 */}
                  <a href={whatsapp.href} className={styles.contactLink}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={whatsapp.icon} alt="" width={20} height={20} />
                    {whatsapp.label}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${t.email}`} className={styles.contactLink}>
                    <EnvelopeIcon aria-hidden="true" width={20} height={20} />
                    {t.email}
                  </a>
                </li>
                <li className={styles.contactAddress}>
                  <MapPinIcon aria-hidden="true" width={20} height={20} />
                  {t.address}
                </li>
              </ul>
            </div>
          </aside>

          <section className={styles.info}>
            <h3 className={sub.h3}>{offer.name}</h3>
            <p className={styles.infoLabel}>{t.info}</p>
            {/* Opis to HTML 1:1 z produkcji (statyczny plik w repo). Zepsuty link do Kleinanzeigen zostawiony — patrz README */}
            <div className={`${sub.text} ${styles.description}`} dangerouslySetInnerHTML={{ __html: offer.description_html }} />
          </section>
        </div>
      </div>
    </Layout>
  );
}

export const getStaticPaths: GetStaticPaths = async () => ({
  paths: motorcycleOffers.map((o) => ({ params: { id: o.id } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps<{ offer: MotorcycleOffer }> = async ({ params }) => {
  const offer = findOffer(String(params?.id));
  return offer ? { props: { offer } } : { notFound: true };
};
