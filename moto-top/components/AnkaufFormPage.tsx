import Head from "next/head";
import Link from "next/link";
import { ArrowRightCircleIcon, PhoneIcon } from "@heroicons/react/24/outline";
import { Button } from "./Button";
import { FirstStepForm } from "./FirstStepForm";
import { HeroReviews } from "./HeroReviews";
import { Layout } from "./Layout";
import { PageHead } from "./PageHead";
import { Stepper } from "./Stepper";
import { a11y } from "@/content/a11y.de";
import { firstStepFormPage as page, secondStepForm as t } from "@/content/ankaufsformular.de";
import { phone, whatsapp } from "@/content/layout.de";
import { stepNames, useAnkaufWizard } from "@/lib/useAnkaufWizard";
import styles from "@/styles/AnkaufV2.module.css";
import v3s from "@/styles/AnkaufV3.module.css";
import sub from "@/styles/Subpage.module.css";

/**
 * Strona formularza skupu: /ankaufsformular (motyw v3) i /v2/ankaufsformular.
 * v3: układ podstron (biały pas z breadcrumbem i h1, szare tło), jak na moto-top.de — pod nagłówkiem „Wir freuen uns”
 * i „Benötigen Sie Hilfe?” obok siebie, karta formularza na środku, pod nią teksty. Bez opinii (na produkcji ich tu nie ma).
 * v2: ciemny pas ze zdjęciem z hero. Krok 1: nagłówek, intro i pomoc po lewej, karta formularza po prawej
 * (jak hero v2). Kroki 2–5: niski pas, karta wyśrodkowana nachodzi na niego. Stepper w nagłówku karty.
 */
export function AnkaufFormPage({ theme }: { theme: string }) {
  const { step, setStep, values, errors, set, next, back, stepperRef, StepBody, title } = useAnkaufWizard();

  // Ta sama karta: krok 1 w prawej kolumnie pasa, kroki 2–5 wyśrodkowane pod pasem
  const card = (
    <div className={styles.card}>
      <div className={styles.cardHead}>
        <Stepper ref={stepperRef} steps={stepNames} current={step} stepWord={t.step} fromWord={t.from} />
      </div>

      {step === 1 ? (
        <FirstStepForm values={values} onChange={set} onSubmit={() => setStep(2)} />
      ) : (
        StepBody && (
          <form onSubmit={next} noValidate>
            <div className={styles.cardBody}>
              <StepBody values={values} errors={errors} set={set} />
            </div>
            <div className={[styles.actions, step === 2 && styles.single].filter(Boolean).join(" ")}>
              {step > 2 && (
                <Button variant="secondary" onClick={back}>
                  {t.previous_page}
                </Button>
              )}
              <Button type="submit" arrow>
                {step === 5 ? t.submit : t.next_page}
              </Button>
            </div>
          </form>
        )
      )}
    </div>
  );

  const texts = (
    <>
      <h2>{page.section_1.header}</h2>
      <p>
        {page.section_1.p_1}
        {" "}
        <Link href="/motorrad-ankauf">{page.section_1.link_1}</Link>{" "}
        {page.section_1.p_2}
        {" "}
        <Link href="/unfall-motorrad-verkaufen">{page.section_1.link_2}</Link>{" "}
        {page.section_1.p_3}.
      </p>
      <h3>{page.section_2.header}</h3>
      <p>{page.section_2.p_1}</p>
      <h3>{page.section_3.header}</h3>
      <p>
        {page.section_3.p_1}
        {" "}
        <Link href="/motorrad-verkaufen">{page.section_3.link_1}</Link>{" "}
        {page.section_3.p_2}
      </p>
    </>
  );

  const helpLinks = (
    <p className={styles.helpLinks}>
      <a href={phone.tel}>
        <PhoneIcon aria-hidden="true" width={20} height={20} />
        {page.phone_2}
      </a>
      <a href={whatsapp.href}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={whatsapp.icon} alt="" width={20} height={20} />
        {whatsapp.label}
      </a>
    </p>
  );

  if (theme.split(" ").includes("theme-v3")) {
    return (
      <Layout theme={theme}>
        <Head>
          <title>{title}</title>
          <meta name="description" content={page.page_description} />
        </Head>

        <div className={`${sub.page} ${v3s.page}`}>
          {/* Kroki 2–5 bez ciemnego pasa z breadcrumbem (2026-12-01) — h1 zostaje dla czytników i SEO, niewidoczny */}
          {step === 1 ? (
            <PageHead title={page.breadScrumbs_title} />
          ) : (
            <h1 className="visually-hidden">{page.breadScrumbs_title}</h1>
          )}

          {step === 1 && (
            <div className={`container ${v3s.introRow}`}>
              <div className={v3s.intro}>
                <ArrowRightCircleIcon aria-hidden="true" width={32} height={32} className={v3s.introIcon} />
                <div>
                  <h3 className={v3s.introTitle}>{page.title_header}</h3>
                  <p className={v3s.introLead}>{page.subtitle_header}</p>
                </div>
              </div>
              <div className={`${v3s.help} on-dark`}>
                <h3 className={v3s.helpTitle}>{page.need_help}</h3>
                {helpLinks}
              </div>
            </div>
          )}

          {step === 1 ? (
            <>
              {/* Ta sama karta co w hero strony głównej (bez paska kroków): biała, ramka 2 px, FirstStepForm */}
              <div className={`container ${v3s.formCol}`}>
                <div className={v3s.homeCard}>
                  <FirstStepForm values={values} onChange={set} onSubmit={() => setStep(2)} />
                </div>
              </div>
              <div className={`container ${v3s.texts}`}>{texts}</div>
            </>
          ) : (
            // Kroki 2–5: duży pasek kroków na całą szerokość i jasny formularz bez karty
            <>
              <div className={`${v3s.stepBand} ${v3s.compact}`}>
                <div className="container">
                  <Stepper ref={stepperRef} steps={stepNames} current={step} stepWord={t.step} fromWord={t.from} variant="bar" tone="strong" />
                </div>
              </div>
              {StepBody && (
                <form onSubmit={next} noValidate className={`${v3s.wideForm} ${v3s.compact}`}>
                  <div className={`container ${v3s.wideBody}`}>
                    <StepBody values={values} errors={errors} set={set} />
                  </div>
                  <div className={v3s.actionsBand}>
                    <div className={`container ${v3s.wideActions}`}>
                      {step > 2 && (
                        <Button variant="secondary" onClick={back}>
                          {t.previous_page}
                        </Button>
                      )}
                      <Button type="submit" arrow>
                        {step === 5 ? t.submit : t.next_page}
                      </Button>
                    </div>
                  </div>
                </form>
              )}
            </>
          )}
        </div>
      </Layout>
    );
  }

  return (
    <Layout theme={theme}>
      <Head>
        <title>{title}</title>
        <meta name="description" content={page.page_description} />
      </Head>

      <section className={[styles.band, step > 1 && styles.bandSlim].filter(Boolean).join(" ")}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className={styles.bandBg} src="/images/main-slider-image.jpeg" alt="" width={1920} height={1062} />
        <div className={styles.scrim} aria-hidden="true" />
        {step === 1 && (
          <div className={`container ${styles.bandInner}`}>
            <div className={styles.bandCopy}>
              <div className={styles.crumbs}>
                <nav aria-label={a11y.breadcrumb}>
                  <ol className={styles.crumbList}>
                    <li>
                      <Link href="/">MOTO-TOP - Motorrad ankauf</Link>
                    </li>
                    <li aria-hidden="true">&gt;</li>
                    <li aria-current="page">{page.breadScrumbs_title}</li>
                  </ol>
                </nav>
                <h1 className={styles.pageTitle}>{page.breadScrumbs_title}</h1>
              </div>

              <div className={styles.intro}>
                <ArrowRightCircleIcon aria-hidden="true" width={28} height={28} className={styles.introIcon} />
                <div>
                  <h3 className={styles.introTitle}>{page.title_header}</h3>
                  <p className={styles.introLead}>{page.subtitle_header}</p>
                </div>
              </div>

              <div className={`${styles.help} on-dark`}>
                <h3 className={styles.helpTitle}>{page.need_help}</h3>
                {helpLinks}
              </div>
            </div>
            <div className={styles.bandCard}>{card}</div>
            {/* Opinie po karcie w DOM — na telefonie formularz zostaje wyżej; na desktopie pod pomocą po lewej */}
            <HeroReviews className={styles.bandProof} />
          </div>
        )}
      </section>

      {step > 1 && <div className={`container ${styles.column} ${styles.overlap}`}>{card}</div>}

      {step === 1 && <div className={`container ${styles.texts}`}>{texts}</div>}
    </Layout>
  );
}
