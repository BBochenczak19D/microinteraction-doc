import Head from "next/head";
import { useRouter } from "next/router";
import { useState } from "react";
import { FirstStepForm } from "@/components/FirstStepForm";
import { HeroProof } from "@/components/HeroProof";
import { HomeSectionsV3 } from "@/components/HomeSectionsV3";
import type { TabsVariant } from "@/components/HomeTabsV3";
import { Layout } from "@/components/Layout";
import { VersionBar } from "@/components/VersionBar";
import { home as t } from "@/content/home.de";
import { STEP1_STORAGE_KEY, type AnkaufValues } from "@/lib/ankauf";
import styles from "@/styles/HomeV3.module.css";

type Step1 = Pick<AnkaufValues, "brand" | "model" | "general_condition">;

/** Wersje sekcji pod hero do przełączania w pasku prototypu (?sekcja=…) */
const sectionVersions: { value: string; label: string; tabs: TabsVariant | "grid" }[] = [
  { value: "1", label: "1", tabs: "center" }, // Figma 113:334
  { value: "2", label: "2", tabs: "duo" }, // Figma 111:145
  { value: "3", label: "3", tabs: "stacked" }, // Figma 113:421
  { value: "4", label: "4", tabs: "grid" }, // siatka z liniami (inspiracja od zespołu, bez Figmy)
  { value: "5", label: "5", tabs: "autoplay" }, // jedno zdjęcie, dwie karty z timerem (inspiracja, bez Figmy)
];

/**
 * Wersje hero (?hero=…): 1 — ciemne ze zdjęciem w tle (Figma 63:5140), 2 — jasne, zdjęcie pasem pod nagłówkiem (Figma 53:53).
 * 3 i 4 to tylko układy na telefon (Figma 146:2624 i 146:3008); od 1024 px wyglądają jak wersja 1.
 * Wersja 1 na telefonie: układ wersji 3, ale pomarańczowe tło i skos zamiast czarnych.
 */
const heroVersions = [
  { value: "1", label: "1" },
  { value: "2", label: "2" },
  { value: "3", label: "3" },
  { value: "4", label: "4" },
];

/** Styl zakładek pod hero (?taby=…): 1 — obecne kafelki, 2 — pomarańczowo-czarne „pigułki” */
const tabStyles = [
  { value: "1", label: "1" },
  { value: "2", label: "2" },
];

/**
 * Wersje wybrane przez zespół (2026-12-03): hero 3 (desktop wygląda jak hero 1, na telefonie ciemne tło ze skosem),
 * sekcja pod hero 3 (stacked), taby 1. Inne wersje nadal działają z adresu (?hero=1, ?sekcja=1 …).
 */
const DEFAULTS = { hero: "3", sekcja: "3", taby: "1" } as const;

/** Wersja z adresu, a gdy jej nie ma albo jest nieznana — domyślna */
function pick<T extends { value: string }>(list: T[], query: string | string[] | undefined, fallback: string): T {
  return list.find((v) => v.value === query) ?? list.find((v) => v.value === fallback)!;
}

/** Pasek prototypu ukryty (zespół wybrał wersje). Kod i opcje zostają — `true` przywraca pasek. */
const SHOW_PROTOTYPE_BAR = false;

/** Nagłówek hero w dwóch liniach (wersje 3 i 4): „Sie möchten ihr” / „Motorrad verkaufen ?” — ten sam tekst co produkcja */
const headerSplit = t.page_header.indexOf("Motorrad");

/**
 * v3 — jasna, edytorska wersja strony głównej. Ta sama treść, nagłówki i linki co produkcja
 * (wyrenderowana z JS i po akceptacji cookies — dopiero wtedy produkcja pokazuje „Ihre Vorteile”
 * i „Motorrad-kaufen”). Pod hero zakładki Motorradankauf / Motorradverkauf / Deshalb wir (jak na produkcji),
 * potem opinie z /unsere-referenzen i zalety (na produkcji niżej — to główne argumenty sprzedającego).
 * Ciemne tylko akcenty: znacznik aktywnej zakładki, ikona „Motorrad-kaufen”, CTA.
 * Zdjęcia: produkcyjne (hero: salon Moto-Top z Figmy 63:5140; dalej salon i odbiór).
 */
export default function Home() {
  const router = useRouter();
  const [step1, setStep1] = useState<Step1>({});
  const version = pick(sectionVersions, router.query.sekcja, DEFAULTS.sekcja);
  const hero = pick(heroVersions, router.query.hero, DEFAULTS.hero);
  const tabStyle = pick(tabStyles, router.query.taby, DEFAULTS.taby);

  /** Wersja domyślna (DEFAULTS) nie trafia do adresu */
  function setParam(key: keyof typeof DEFAULTS, value: string) {
    const query = { ...router.query };
    if (value === DEFAULTS[key]) delete query[key];
    else query[key] = value;
    router.replace({ pathname: router.pathname, query }, undefined, { shallow: true, scroll: false });
  }

  const form = (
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
  );

  return (
    <Layout
      theme="theme-v2 theme-v3"
      topBar={
        SHOW_PROTOTYPE_BAR && (
        <VersionBar
          groups={[
            { label: "Hero:", options: heroVersions, value: hero.value, onChange: (v) => setParam("hero", v) },
            {
              label: "Sekcja pod hero:",
              options: sectionVersions,
              value: version.value,
              onChange: (v) => setParam("sekcja", v),
            },
            { label: "Taby:", options: tabStyles, value: tabStyle.value, onChange: (v) => setParam("taby", v) },
          ]}
        />
        )
      }
    >
      <Head>
        <title>{t.page_title}</title>
        <meta name="description" content={t.page_description} />
      </Head>

      <div className={styles.page}>
        {hero.value === "2" ? (
          /* ---------- Hero 2 wg Figmy 53:53: jasne tło, ciemny nagłówek, pomarańczowy kształt z prawej u góry,
               pod spodem pas ze zdjęciem salonu (wyższy niż w projekcie), karta formularza nachodzi na zdjęcie ---------- */
          <section className={styles.hero2}>
            {/* Warstwa przycinająca kształt — sama sekcja nie ucina, żeby menu selecta mogło wyjść poniżej hero */}
            <div className={styles.heroDeco} aria-hidden="true">
              <div className={styles.hero2Shape}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/hero2/hero2-shape.svg" alt="" width={822.345} height={717.337} />
              </div>
            </div>
            <div className={`container ${styles.hero2Grid}`}>
              <div className={styles.hero2Copy}>
                <h1 className={styles.hero2H1}>{t.page_header}</h1>
                <h2 className={styles.hero2H2}>{t.page_header_2}</h2>
                {/* Social proof z Google pod nagłówkiem (DO WERYFIKACJI) */}
                <HeroProof />
              </div>
              <div className={styles.hero2Card}>{form}</div>
            </div>
            <figure className={styles.hero2Photo}>
              {/* alt jak na produkcji (techniczny, patrz README) */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/v3/hero-showroom-2.webp" alt="main-slider-image" width={954} height={621} />
            </figure>
          </section>
        ) : (
          <>
          {/* ---------- Hero wg Figmy 63:5140: ciemne tło, zdjęcie salonu z gradientem, pomarańczowy kształt,
               biały nagłówek po lewej, karta formularza (jedyne CTA) po prawej ---------- */}
          <section
            className={`${styles.hero} ${hero.value === "1" ? `${styles.heroM3} ${styles.heroM3Orange}` : ""} ${hero.value === "3" ? styles.heroM3 : ""} ${hero.value === "4" ? styles.heroM4 : ""}`}
          >
            {/* Zdjęcie i kształt w warstwie przycinającej (na telefonie display: contents) — sama sekcja nie ucina,
                żeby menu ostatniego selecta mogło wyjść poniżej hero */}
            <div className={styles.heroDeco}>
              <figure className={styles.heroPhoto}>
                {/* alt jak na produkcji (techniczny, patrz README). Zdjęcie z Figmy 146:2624 (hero 3 na telefonie) —
                    od 2026-12-03 także na desktopie, zamiast starego hero-showroom-2; na desktopie mocniejszy overlay w CSS */}
                <picture>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/images/hero-m/hero3-showroom.webp" alt="main-slider-image" width={1200} height={800} />
                </picture>
              </figure>
              <div className={styles.heroShape} aria-hidden="true">
                <div className={styles.heroShapeBox}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/images/v3/hero-shape.svg" alt="" width={1180} height={1026} />
                </div>
              </div>
            </div>

            <div className={`container ${styles.heroGrid}`}>
              <div className={styles.heroCopy}>
                {hero.value !== "2" ? (
                  <h1 className={styles.h1}>
                    {t.page_header.slice(0, headerSplit)}
                    <span className={styles.h1Accent}>{t.page_header.slice(headerSplit)}</span>
                  </h1>
                ) : (
                  <h1 className={styles.h1}>{t.page_header}</h1>
                )}
                <h2 className={styles.h2}>{t.page_header_2}</h2>
                {/* Social proof z Google pod nagłówkiem (DO WERYFIKACJI) — od 1024 px; na telefonie pod formularzem */}
                <div className={styles.proofTop}>
                  <HeroProof />
                </div>
              </div>

              {/* Na desktopie opakowanie znika (display: contents); w wersji 4 na telefonie trzyma pomarańczowy skos za kartą */}
              <div className={styles.heroCardWrap}>
                {hero.value === "4" && (
                  <span className={styles.heroM4Shape} aria-hidden="true">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/images/hero-m/hero4-shape.svg" alt="" width={406.499} height={504.143} />
                  </span>
                )}
                <div className={styles.heroCard}>{form}</div>
              </div>

              {/* Telefon i tablet: social proof pod formularzem, 3 osoby (DO WERYFIKACJI) */}
              <div className={styles.proofBottom}>
                <HeroProof limit={3} />
              </div>
            </div>
          </section>
          </>
        )}

        <HomeSectionsV3 tabs={version.tabs} pills={tabStyle.value === "2"} reviews />
      </div>
    </Layout>
  );
}
