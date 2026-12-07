import Head from "next/head";
import { Layout } from "@/components/Layout";
import { MessageForm } from "@/components/MessageForm";
import { PageHead } from "@/components/PageHead";
import { formErrors } from "@/content/form-errors.de";
import { whatsapp } from "@/content/layout.de";
import { contact as t } from "@/content/pages.de";
import styles from "@/styles/Kontakt.module.css";
import sub from "@/styles/Subpage.module.css";

const lines = [
  { title: t.purchase_title, phone: t.purchase_phone_2, tel: "tel:+491737009292", wa: "https://api.whatsapp.com/send/?phone=491737009292" },
  { title: t.sell_title, phone: t.sell_phone_2, tel: "tel:+4915735718828", wa: "https://api.whatsapp.com/send/?phone=4915735718828" },
];

export default function Kontakt() {
  return (
    <Layout theme="theme-v2 theme-v3">
      <Head>
        <title>{t.page_title}</title>
        <meta name="description" content={t.page_description} />
      </Head>

      <div className={sub.page}>
        <PageHead title={t.breadScrumbs_title} narrow />

        <div className={`container ${sub.grid} ${sub.wideSide}`}>
          <div className={sub.main}>
            {/* Jedna biała karta, wszystko pod sobą: adres, e-mail, potem dwie linie telefoniczne. Bez linii podziału; ikona tylko przy WhatsAppie, telefony i e-mail w pomarańczu */}
            <section className={sub.block}>
              {/* Nagłówek (h2 jak wcześniej) w karcie, nad adresem */}
              <div className={`${sub.card} ${styles.box}`}>
                <h2 className={styles.title}>{t.contact_us}</h2>
                <div className={styles.group}>
                  <address className={styles.address}>
                    {t.address_1}
                    <br />
                    {t.address_2}
                    <br />
                    {t.address_3}
                  </address>
                  <a href={`mailto:${t.email}`} className={`${styles.link} ${styles.primary}`}>
                    {t.email}
                  </a>
                </div>

                {lines.map((l) => (
                  <section key={l.title} className={styles.group}>
                    <h3 className={styles.lineTitle}>{l.title}</h3>
                    <a href={l.tel} className={`${styles.link} ${styles.primary}`}>
                      {l.phone}
                    </a>
                    <a href={l.wa} className={`${styles.link} ${styles.whatsapp}`}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={whatsapp.icon} alt="" width={18} height={18} />
                      {whatsapp.label}
                    </a>
                  </section>
                ))}
              </div>
            </section>
          </div>

          <div className={sub.side}>
            <MessageForm
              intro={t.form_description}
              labels={{ name: t.name_label, email: t.email_label, phone: t.phone_label, text: t.text_label }}
              send={t.send}
              textError={formErrors.inquiry}
              logLabel="Kontakt payload"
            />
          </div>
        </div>
      </div>
    </Layout>
  );
}
