import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import { useState } from "react";
import { ArrowRightIcon, CheckIcon, PhoneIcon } from "@heroicons/react/24/outline";
import { ButtonLink } from "@/components/Button";
import { FirstStepForm } from "@/components/FirstStepForm";
import { HeroReviews } from "@/components/HeroReviews";
import { Layout } from "@/components/Layout";
import { secondStepForm as steps } from "@/content/ankaufsformular.de";
import { common } from "@/content/common.de";
import { home as t } from "@/content/home.de";
import { phone } from "@/content/layout.de";
import { STEP1_STORAGE_KEY, type AnkaufValues } from "@/lib/ankauf";
import styles from "@/styles/HomeV2.module.css";

const p = common.partners_section;
const tabs = ["Motorradankauf", "Motorradverkauf", "Deshalb wir"] as const;
const stepNames = Object.values(steps.progres_bar_options);

type Step1 = Pick<AnkaufValues, "brand" | "model" | "general_condition">;

/**
 * v2 — ta sama treść i struktura co v1 / produkcja, nowocześniejsza forma:
 * zdjęcie motocyklisty z produkcji jako tło hero; nagłówek, podtytuł i opinie klientów po lewej, formularz po prawej,
 * zaokrąglone karty i kontrolki z design systemu (motyw .theme-v2).
 */
export default function HomeV2() {
  const router = useRouter();
  const [step1, setStep1] = useState<Step1>({});

  return (
    <Layout theme="theme-v2">
      <Head>
        <title>{t.page_title}</title>
        <meta name="description" content={t.page_description} />
      </Head>

      {/* ---------- Hero: zdjęcie jako tło ---------- */}
      <section className={styles.hero}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className={styles.heroBg} src="/images/main-slider-image.jpeg" alt="main-slider-image" width={1920} height={1062} />
        <div className={styles.scrim} aria-hidden="true" />
        <div className={`container ${styles.heroInner}`}>
          <div className={styles.heroCopy}>
            <h1 className={styles.h1}>{t.page_header}</h1>
            <h2 className={styles.h2}>{t.page_header_2}</h2>
          </div>

          <div className={styles.heroCard}>
            <FirstStepForm
              values={step1}
              onChange={(patch) => setStep1((v) => ({ ...v, ...patch }))}
              onSubmit={() => {
                try {
                  sessionStorage.setItem(STEP1_STORAGE_KEY, JSON.stringify(step1));
                } catch {}
                router.push("/v2/ankaufsformular");
              }}
            />
            {/* Podgląd długości formularza — „Schritt 1 von 5” i nazwy kroków z produkcyjnego steppera */}
            <div className={styles.progress}>
              <p>
                {steps.step} 1 {steps.from} {stepNames.length}: {stepNames[0]}
              </p>
              <ol aria-hidden="true">
                {stepNames.map((n, i) => (
                  <li key={n} className={i === 0 ? styles.progressActive : undefined} />
                ))}
              </ol>
            </div>
          </div>

          {/* Social proof — prawdziwe opinie z /unsere-referenzen. W DOM po formularzu (na telefonie
              formularz zostaje wysoko), na desktopie w lewej kolumnie pod podtytułem. */}
          <HeroReviews className={styles.proof} />
        </div>
      </section>

      {/* ---------- Motorradankauf / Motorradverkauf ---------- */}
      <section className={styles.section}>
        <div className={`container ${styles.pair}`}>
          <article className={styles.card}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className={styles.cardImg} src="/images/slider-ankauf-document.jpeg" alt="Slider ankauf document" width={500} height={333} />
            <div className={styles.cardBody}>
              <p className={styles.badge}>{tabs[0]}</p>
              <h2 className={styles.title}>
                <span className={styles.kicker}>{t.mototop_will_buy_your_motorbike}</span>
                <br />
                {t.mototop_will_buy_your_motorbike_2}
              </h2>
              <p className={styles.body}>{t.mototop_service_description}</p>
              <div className={styles.lists}>
                <div>
                  <p className={styles.listTitle}>{t.kinds_of_motorbikes}</p>
                  <ul className={styles.list}>
                    {[t.kind_1, t.kind_2, t.kind_3].map((k) => (
                      <li key={k}>
                        <CheckIcon aria-hidden="true" width={18} height={18} />
                        {k}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className={styles.listTitle}>{t.kinds_of_motorbikes_for_export}</p>
                  <ul className={styles.list}>
                    {[t.export_kind_1, t.export_kind_2, t.export_kind_3, t.export_kind_4, t.export_kind_5].map((k) => (
                      <li key={k}>
                        <CheckIcon aria-hidden="true" width={18} height={18} />
                        {k}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className={styles.cardCta}>
                <ButtonLink href={t.form_link} arrow>
                  {t.form}
                </ButtonLink>
              </div>
            </div>
          </article>

          <article className={styles.card}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className={styles.cardImg} src="/images/Motorradverkauf-295.jpeg" alt={t.selling_moto_alt} width={900} height={600} />
            <div className={styles.cardBody}>
              <p className={styles.badge}>{tabs[1]}</p>
              <h2 className={styles.title}>
                <span className={styles.kicker}>{t.selling_moto_title}</span>
                <br />
                {t.selling_moto_title_2}
              </h2>
              <p className={styles.body}>{t.selling_moto_description}</p>
              <div className={styles.cardCta}>
                {/* TODO(link): na produkcji ten przycisk prowadzi do /motorrad-verkaufen zamiast /motorrad (lista motocykli). Zostawione 1:1. */}
                <ButtonLink href={t.our_motorcycles_link} variant="secondary" arrow>
                  {t.our_motorcycles}
                </ButtonLink>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* ---------- Deshalb wir / Über Uns ---------- */}
      <section className={styles.section}>
        <div className={`container ${styles.about}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className={styles.aboutImg} src="/images/uber-uns-0399.jpeg" alt={t.why_mototop_img_alt} width={900} height={600} />
          <div className={styles.aboutText}>
            <p className={styles.badge}>{tabs[2]}</p>
            <h2 className={styles.title}>
              <span className={styles.kicker}>{t.why_mototop_title}</span>
              <br />
              {t.why_mototop_title_2}
            </h2>
            <p className={styles.body}>{t.why_mototop_description}</p>
            <Link href={t.our_references_link} className={styles.textLink}>
              {t.our_references}
              <ArrowRightIcon aria-hidden="true" width={20} height={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- Partner ---------- */}
      <section className={styles.section}>
        <div className="container">
          <h4 className={styles.partnersTitle}>{p.title}</h4>
          <ul className={styles.partners}>
            <li>
              <a href="https://estimoto.de/" className={styles.logoBox}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/estimoto_Logo_1x.png" alt="Estimoto logo" width={220} height={85} />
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
              <a href="https://transport.moto-top.de/" className={styles.logoBox}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/partners_m-t-transport.png" alt="Motorrad Transport" width={220} height={85} />
              </a>
              <div className={styles.partnerDesc}>{p.mototop_transport}</div>
            </li>
          </ul>
        </div>
      </section>

      {/* ---------- CTA ---------- */}
      <section className={`${styles.section} ${styles.ctaSection}`}>
        <div className="container">
          <div className={`${styles.cta} on-dark`}>
            <div>
              <h1 className={styles.ctaTitle}>{t.form_link_section.title}</h1>
              <h4 className={styles.ctaSub}>{t.form_link_section.sub_title}</h4>
            </div>
            <a href={phone.tel} className={styles.ctaPhone}>
              <PhoneIcon aria-hidden="true" width={28} height={28} />
              <span>{t.form_link_section.phone_number}</span>
            </a>
            <ButtonLink href={t.form_link_section.form_link} arrow>
              {t.form_link_section.form}
            </ButtonLink>
          </div>
        </div>
      </section>
    </Layout>
  );
}
