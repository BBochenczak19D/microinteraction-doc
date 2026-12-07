import Head from "next/head";
import { useRouter } from "next/router";
import { useState } from "react";
import { FirstStepForm } from "@/components/FirstStepForm";
import { HomeSectionsV3 } from "@/components/HomeSectionsV3";
import { Layout } from "@/components/Layout";
import { home as t } from "@/content/home.de";
import { STEP1_STORAGE_KEY, type AnkaufValues } from "@/lib/ankauf";
import home from "@/styles/HomeV3.module.css";
import styles from "@/styles/HomeV4.module.css";

type Step1 = Pick<AnkaufValues, "brand" | "model" | "general_condition">;

/**
 * v4 — strona główna z innym hero wg Figmy (IqovCJhzedpgSKB13aBU4u, węzeł 46:799): zdjęcie na całą szerokość
 * ze ściemnieniem, biały nagłówek po lewej, biała karta formularza po prawej. Reszta strony jak w v3.
 * Tylko desktop: wersji mobilnej tego hero jeszcze nie ma.
 */
export default function HomeV4() {
  const router = useRouter();
  const [step1, setStep1] = useState<Step1>({});

  return (
    <Layout theme="theme-v2 theme-v3">
      <Head>
        <title>{t.page_title}</title>
        <meta name="description" content={t.page_description} />
      </Head>

      <div className={home.page}>
        <section className={styles.hero}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className={styles.photo} src="/images/v4/hero.jpg" alt="main-slider-image" width={3327} height={1349} />
          <div className={`container ${styles.inner}`}>
            <div className={styles.copy}>
              <h1 className={styles.h1}>{t.page_header}</h1>
              <h2 className={styles.h2}>{t.page_header_2}</h2>
            </div>
            <div className={styles.card}>
              <FirstStepForm
                hideTitle
                values={step1}
                onChange={(patch) => setStep1((v) => ({ ...v, ...patch }))}
                onSubmit={() => {
                  try {
                    sessionStorage.setItem(STEP1_STORAGE_KEY, JSON.stringify(step1));
                  } catch {}
                  router.push("/ankaufsformular");
                }}
              />
            </div>
          </div>
        </section>

        <HomeSectionsV3 tabs="cards" />
      </div>
    </Layout>
  );
}
