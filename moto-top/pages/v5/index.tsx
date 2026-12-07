import Head from "next/head";
import { useRouter } from "next/router";
import { useState } from "react";
import { FirstStepForm } from "@/components/FirstStepForm";
import { HomeSectionsV3 } from "@/components/HomeSectionsV3";
import { Layout } from "@/components/Layout";
import { home as t } from "@/content/home.de";
import { STEP1_STORAGE_KEY, type AnkaufValues } from "@/lib/ankauf";
import home from "@/styles/HomeV3.module.css";
import styles from "@/styles/HomeV5.module.css";

type Step1 = Pick<AnkaufValues, "brand" | "model" | "general_condition">;

/**
 * v5 — hero wg Figmy (IqovCJhzedpgSKB13aBU4u, węzeł 53:53): białe tło, nagłówek po lewej, karta formularza po prawej
 * na ukośnym pomarańczowym kształcie, pod spodem pas zdjęcia na całą szerokość, na który nachodzi karta.
 * Zdjęcie inne niż w projekcie: rząd zaparkowanych motocykli, wygenerowany w Figmie (AI) — szczegóły w README.
 * Pas zdjęcia wyższy niż w Figmie (480 zamiast 387 px). Reszta strony jak `/`.
 */
export default function HomeV5() {
  const router = useRouter();
  const [step1, setStep1] = useState<Step1>({});

  return (
    <Layout theme="theme-v2 theme-v3 theme-v5">
      <Head>
        <title>{t.page_title}</title>
        <meta name="description" content={t.page_description} />
      </Head>

      <div className={home.page}>
        <section className={styles.hero}>
          {/* Pomarańczowy kształt z projektu (dekoracja) */}
          <div className={styles.shape} aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/v5/orange-shape.svg" alt="" width={822} height={717} />
          </div>

          <div className={`container ${styles.grid}`}>
            <div className={styles.copy}>
              <h1 className={styles.h1}>{t.page_header}</h1>
              <h2 className={styles.h2}>{t.page_header_2}</h2>
            </div>

            <div className={styles.card}>
              <FirstStepForm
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

            <figure className={styles.photo}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/v5/motorcycles-row.jpg" alt="main-slider-image" width={1792} height={768} />
            </figure>
          </div>
        </section>

        <HomeSectionsV3 tabs="showcase" />
      </div>
    </Layout>
  );
}
