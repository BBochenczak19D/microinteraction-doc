import { useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { ArrowDownIcon, ArrowLeftIcon, ArrowRightIcon, BanknotesIcon, BuildingStorefrontIcon, HeartIcon } from "@heroicons/react/24/outline";
import { CheckIcon, PauseIcon, PlayIcon } from "@heroicons/react/20/solid";
import { ButtonLink } from "@/components/Button";
import { a11y } from "@/content/a11y.de";
import { home as t } from "@/content/home.de";
import styles from "./HomeTabsV3.module.css";

type SpecGroup = {
  title: string;
  items: string[];
  /** „hauptsächlich” — pomarańczowe ptaszki; reszta ciemne */
  main?: boolean;
  /** Zdjęcie karty w wariancie „center” (Figma 113:334) — ozdobne, bez alt */
  /** position — object-position kadru (np. żeby logo na ścianie nie ucinało się w wąskich polach) */
  img: { src: string; width: number; height: number; position?: string };
  /** Inne zdjęcie tylko w kartach „showcase”/„stacked” (wersja 3 w przełączniku) */
  showcaseImg?: { src: string; width: number; height: number; position?: string };
  /** Kolejność pozycji w wariancie „center” wg Figmy (te same teksty, najdłuższa fraza na końcu) */
  centerItems?: string[];
};

type Tab = {
  label: string;
  Icon: typeof BanknotesIcon;
  /** Ikona w pasku zakładek (Figma 151:3667, 150:3581, 150:3556): ciemna + pomarańczowa; „-hell” — biała + pomarańczowa na ciemne tło */
  tabIcon: string;
  img: { src: string; alt: string; width: number; height: number };
  kicker: string;
  title: string;
  text: string;
  /** Końcówka opisu wyróżniona na pomarańczowo w wariancie „showcase” (fragment tego samego tekstu) */
  highlight?: string;
  specs?: SpecGroup[];
  button: { href: string; label: string; long?: boolean };
};

// Te same trzy zakładki co na produkcji (etykiety, nagłówki h2, teksty, zdjęcia i linki 1:1)
const tabs: Tab[] = [
  {
    label: "Motorradankauf",
    Icon: BanknotesIcon,
    tabIcon: "motorrad",
    img: { src: "/images/slider-ankauf-document.jpeg", alt: "Slider ankauf document", width: 500, height: 333 },
    kicker: t.mototop_will_buy_your_motorbike,
    title: t.mototop_will_buy_your_motorbike_2,
    text: t.mototop_service_description,
    highlight: "seriöser Beratung und schneller, unkomplizierter Abwicklung.",
    specs: [
      {
        title: t.kinds_of_motorbikes,
        items: [t.kind_1, t.kind_2, t.kind_3],
        main: true,
        img: { src: "/images/v3/tabs-ankauf-showroom-logo.jpg", width: 1360, height: 1020, position: "20% 50%" },
      },
      {
        title: t.kinds_of_motorbikes_for_export,
        items: [t.export_kind_1, t.export_kind_2, t.export_kind_3, t.export_kind_4, t.export_kind_5],
        centerItems: [t.export_kind_2, t.export_kind_4, t.export_kind_5, t.export_kind_3, t.export_kind_1],
        img: { src: "/images/v3/tabs-ankauf-older.jpg", width: 516, height: 387 },
        // Wersja 3: cruisery w salonie (zdjęcie od zespołu)
        showcaseImg: { src: "/images/v3/tabs-ankauf-cruiser.webp", width: 954, height: 621, position: "50% 42%" },
      },
    ],
    button: { href: t.form_link, label: t.form },
  },
  {
    label: "Motorradverkauf",
    Icon: BuildingStorefrontIcon,
    tabIcon: "geld",
    img: { src: "/images/Motorradverkauf-295.jpeg", alt: t.selling_moto_alt, width: 900, height: 600 },
    kicker: t.selling_moto_title,
    title: t.selling_moto_title_2,
    text: t.selling_moto_description,
    // TODO(link): na produkcji ten przycisk prowadzi do /motorrad-verkaufen zamiast /motorrad (lista motocykli). Zostawione 1:1.
    button: { href: t.our_motorcycles_link, label: t.our_motorcycles, long: true },
  },
  {
    label: "Deshalb wir",
    Icon: HeartIcon,
    tabIcon: "herz",
    img: { src: "/images/uber-uns-0399.jpeg", alt: t.why_mototop_img_alt, width: 900, height: 600 },
    kicker: t.why_mototop_title,
    title: t.why_mototop_title_2,
    text: t.why_mototop_description,
    button: { href: t.our_references_link, label: t.our_references },
  },
];

function Title({ tab }: { tab: Tab }) {
  return (
    <h2 className={styles.title}>
      <span className={styles.kicker}>{tab.kicker}</span>
      <br />
      {tab.title}
    </h2>
  );
}

function Cta({ tab }: { tab: Tab }) {
  return (
    <ButtonLink href={tab.button.href} arrow className={tab.button.long ? styles.longButton : undefined}>
      {tab.button.label}
    </ButtonLink>
  );
}

/** Dwie listy jako wiersze o tej samej formie (tytuł + pozycje w linii) — warianty classic, cards, split */
function Specs({ groups }: { groups: SpecGroup[] }) {
  return (
    <div className={styles.specs}>
      {groups.map((l) => (
        <div key={l.title} className={`${styles.specRow} ${l.main ? styles.specMain : ""}`}>
          <p className={styles.specTitle}>{l.title}</p>
          {/* role="list": display:flex zdejmuje semantykę listy w Safari/VoiceOver */}
          <ul role="list" className={styles.specList}>
            {l.items.map((k) => (
              <li key={k}>
                {/* Ptaszek tylko w wariantach classic i split; w „cards” zostaje kwadratowy punktor */}
                <CheckIcon aria-hidden="true" width={16} height={16} className={styles.specCheck} />
                {k}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

/** Opis; w „showcase” końcówka (highlight) jest pogrubiona i pomarańczowa — tekst ten sam, tylko podzielony */
function Text({ tab, highlight }: { tab: Tab; highlight: boolean }) {
  const at = highlight && tab.highlight ? tab.text.lastIndexOf(tab.highlight) : -1;
  if (at < 0) return <p className={styles.text}>{tab.text}</p>;
  return (
    <p className={styles.text}>
      {tab.text.slice(0, at)}
      <strong className={styles.textHighlight}>{tab.highlight}</strong>
    </p>
  );
}

/**
 * „showcase” (/v5, Figma 113:267): dwie karty jedna pod drugą. Pierwsza szeroka — zdjęcie, duży pomarańczowy
 * ukośny kształt po prawej i biała ramka z listą „hauptsächlich”. Druga niższa — lista „aber auch” po lewej,
 * przyciemnione zdjęcie po prawej odcięte białym skosem.
 */
function ShowcaseCards({ groups, first }: { groups: SpecGroup[]; first: boolean }) {
  const [main, more] = groups;
  const moreImg = more.showcaseImg ?? more.img;
  const list = (g: SpecGroup) => (
    <ul role="list" className={styles.cardList}>
      {g.items.map((k) => (
        <li key={k}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={g.main ? "/images/v3/check-orange.svg" : "/images/v3/check-dark.svg"} alt="" width={21.9961} height={21.9961} />
          {k}
        </li>
      ))}
    </ul>
  );
  return (
    <div className={styles.showcaseCards}>
      <div className={styles.scMain}>
        <figure className={styles.scMainPhoto}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={main.img.src} alt="" width={main.img.width} height={main.img.height} style={{ objectPosition: main.img.position }} loading={first ? "eager" : "lazy"} />
        </figure>
        <span className={styles.scOrange} aria-hidden="true">
          <span>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/v5/tabs-orange-shape.svg" alt="" width={949.896} height={906.559} />
          </span>
        </span>
        <div className={styles.scMainBox}>
          <p className={styles.cardTitle}>{main.title}</p>
          {list(main)}
        </div>
      </div>
      <div className={styles.scMore}>
        <div className={styles.scMoreBox}>
          <p className={styles.cardTitle}>{more.title}</p>
          {list(more)}
        </div>
        {/* Dolna karta: własne zdjęcie grupy „aber auch” (wcześniej to samo zdjęcie salonu co u góry) */}
        <figure className={styles.scMorePhoto}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={moreImg.src} alt="" width={moreImg.width} height={moreImg.height} style={{ objectPosition: moreImg.position }} loading="lazy" />
        </figure>
        <span className={styles.scWedge} aria-hidden="true">
          <span>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/v5/tabs-white-wedge.svg" alt="" width={291.126} height={178.534} />
          </span>
        </span>
      </div>
    </div>
  );
}

/**
 * „duo” (strona główna, wersja 2 w przełączniku — Figma 111:145): dwie karty obok siebie. Lewa szeroka —
 * zdjęcie salonu, pomarańczowy ukośny kształt i biała ramka z listą „hauptsächlich”. Prawa węższa —
 * przyciemnione zdjęcie, pod nim lista „aber auch”.
 */
function DuoCards({ groups, first }: { groups: SpecGroup[]; first: boolean }) {
  const [main, more] = groups;
  const list = (g: SpecGroup, items: string[]) => (
    <ul role="list" className={styles.cardList}>
      {items.map((k) => (
        <li key={k}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={g.main ? "/images/v3/check-orange.svg" : "/images/v3/check-dark.svg"} alt="" width={21.9961} height={21.9961} />
          {k}
        </li>
      ))}
    </ul>
  );
  return (
    <div className={styles.duoCards}>
      <div className={styles.duoMain}>
        <figure className={styles.duoMainPhoto}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={main.img.src} alt="" width={main.img.width} height={main.img.height} style={{ objectPosition: main.img.position }} loading={first ? "eager" : "lazy"} />
        </figure>
        <span className={styles.duoOrange} aria-hidden="true">
          <span>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/v6/tabs-orange-shape.svg" alt="" width={459.946} height={385.428} />
          </span>
        </span>
        <div className={styles.duoMainBox}>
          <p className={styles.cardTitle}>{main.title}</p>
          {list(main, main.items)}
        </div>
      </div>
      <div className={styles.duoMore}>
        <figure className={styles.duoMorePhoto}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={more.img.src} alt="" width={more.img.width} height={more.img.height} style={{ objectPosition: more.img.position }} loading="lazy" />
        </figure>
        <div className={styles.duoMoreBox}>
          <p className={styles.cardTitle}>{more.title}</p>
          {list(more, more.centerItems ?? more.items)}
        </div>
      </div>
    </div>
  );
}

/** Czas jednej karty w „autoplay” (pasek postępu to animacja CSS o tej długości) */
const AUTOPLAY_MS = 6000;

/**
 * „autoplay” (strona główna, wersja 5): jedno zdjęcie na środku, po bokach dwie karty z listami
 * „hauptsächlich” / „aber auch”. Aktywna karta jest podświetlona, na jej dole biegnie pasek postępu —
 * po jego końcu przełącza się karta i zdjęcie. Klik w kartę wybiera ją od razu.
 * Timer stoi, gdy: panel zakładki jest ukryty, sekcja jest poza ekranem, kursor lub fokus jest nad kartami,
 * użytkownik wcisnął pauzę albo system ma „ograniczony ruch” (wtedy startuje na pauzie).
 */
function AutoplayCards({ groups, visible, first }: { groups: SpecGroup[]; visible: boolean; first: boolean }) {
  const [cur, setCur] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hold, setHold] = useState(false);
  const [inView, setInView] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const imgId = useId();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPaused(true);
    const el = rootRef.current;
    if (!el || !("IntersectionObserver" in window)) return setInView(true);
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const running = visible && inView && !paused && !hold;
  const next = () => setCur((c) => (c + 1) % groups.length);

  return (
    <div
      ref={rootRef}
      className={styles.apRoot}
      style={{ "--ap-ms": `${AUTOPLAY_MS}ms` } as CSSProperties}
      onMouseEnter={() => setHold(true)}
      onMouseLeave={() => setHold(false)}
      onFocus={() => setHold(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setHold(false);
      }}
    >
      <figure className={styles.apPhoto} id={imgId}>
        {groups.map((g, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={g.title}
            src={g.img.src}
            alt=""
            width={g.img.width}
            height={g.img.height}
            style={{ objectPosition: g.img.position }}
            loading={first && i === 0 ? "eager" : "lazy"}
            className={i === cur ? styles.apPhotoActive : undefined}
          />
        ))}
      </figure>
      {groups.map((g, i) => (
        <div key={g.title} className={`${styles.apCard} ${i === cur ? styles.apCardActive : ""} ${i === 0 ? styles.apCardA : styles.apCardB}`}>
          <span className={styles.apNum} aria-hidden="true">
            [0{i + 1}]
          </span>
          <p className={styles.cardTitle}>
            <button type="button" className={styles.apSelect} aria-pressed={i === cur} aria-controls={imgId} onClick={() => setCur(i)}>
              {g.title}
            </button>
          </p>
          <ul role="list" className={styles.cardList}>
            {(g.centerItems ?? g.items).map((k) => (
              <li key={k}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={g.main ? "/images/v3/check-orange.svg" : "/images/v3/check-dark.svg"} alt="" width={20} height={20} />
                {k}
              </li>
            ))}
          </ul>
          <span className={styles.apTrack} aria-hidden="true">
            {i === cur && (
              <span
                key={cur}
                className={styles.apBar}
                style={{ animationPlayState: running ? "running" : "paused" }}
                onAnimationEnd={next}
              />
            )}
          </span>
        </div>
      ))}
      <button
        type="button"
        className={styles.apToggle}
        aria-label={paused ? a11y.autoplayPlay : a11y.autoplayPause}
        onClick={() => setPaused((p) => !p)}
      >
        {paused ? <PlayIcon aria-hidden="true" width={16} height={16} /> : <PauseIcon aria-hidden="true" width={16} height={16} />}
      </button>
    </div>
  );
}

/**
 * Wariant „center” (Figma 113:334): wyśrodkowany nagłówek, opis i przycisk, pod nimi dwie karty —
 * zdjęcie + lista „Wir kaufen …” z kwadratowymi ptaszkami (pomarańczowe w karcie z pomarańczową ramką: hauptsächlich,
 * ciemne na przyciemnionym zdjęciu: aber auch).
 * Zakładki bez list pokazują jedno szerokie zdjęcie.
 */
function CenterPanel({
  tab,
  first,
  showcase,
  highlight,
  duo,
  autoplay,
  visible,
}: {
  tab: Tab;
  first: boolean;
  showcase: boolean;
  highlight: boolean;
  duo: boolean;
  autoplay: boolean;
  visible: boolean;
}) {
  return (
    <>
      <div className={styles.head}>
        <Title tab={tab} />
        <Text tab={tab} highlight={highlight} />
        <Cta tab={tab} />
      </div>
      {tab.specs && showcase ? (
        <ShowcaseCards groups={tab.specs} first={first} />
      ) : tab.specs && duo ? (
        <DuoCards groups={tab.specs} first={first} />
      ) : tab.specs && autoplay ? (
        <AutoplayCards groups={tab.specs} first={first} visible={visible} />
      ) : tab.specs ? (
        <div className={styles.cards}>
          {tab.specs.map((g) => (
            <div key={g.title} className={`${styles.card} ${g.main ? styles.cardMain : ""}`}>
              <figure className={styles.cardMedia}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={g.img.src} alt="" width={g.img.width} height={g.img.height} style={{ objectPosition: g.img.position }} loading={first ? "eager" : "lazy"} />
              </figure>
              <div className={styles.cardBody}>
                <p className={styles.cardTitle}>{g.title}</p>
                <ul role="list" className={styles.cardList}>
                  {(g.centerItems ?? g.items).map((k) => (
                    <li key={k}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={g.main ? "/images/v3/check-orange.svg" : "/images/v3/check-dark.svg"} alt="" width={21.9961} height={21.9961} />
                      {k}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <figure className={styles.media}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={tab.img.src} alt={tab.img.alt} width={tab.img.width} height={tab.img.height} loading="lazy" />
        </figure>
      )}
    </>
  );
}

/**
 * v3 — zakładki Motorradankauf / Motorradverkauf / Deshalb wir (wzorzec ARIA tabs).
 * Jedna karta: na górze przełączniki (nieaktywne uniesione z obrysem, cieniem i strzałką w dół — zachęta do
 * przejścia; aktywny ciemny z „dziobkiem” wskazującym treść), pod nimi panel. Strzałki, Home i End przełączają.
 * Wszystkie panele leżą w tej samej komórce siatki — karta ma wysokość najwyższego, więc nic nie skacze
 * przy przełączaniu. Nieaktywne są w DOM (treść w HTML jak na produkcji), ukryte przez visibility: hidden.
 * Pod panelem pasek nawigacji jak w karuzeli: segmenty postępu, „wstecz” i przycisk z nazwą następnej zakładki;
 * treść wjeżdża z boku w kierunku przełączania. Bez nowych tekstów — przyciski używają nazw zakładek.
 */
export type TabsVariant = "classic" | "cards" | "split" | "center" | "showcase" | "duo" | "stacked" | "autoplay";

/**
 * variant „classic” (strona główna /): typowe zakładki jak w segregatorze — rząd zakładek oddzielonych liniami,
 * aktywna biała i połączona z panelem, bez paska nawigacji. „cards” (/v4): przełączniki jako karty + pasek pod panelem.
 * „split” (/v5): zakładki jako podkreślone nazwy na jednej linii, panel bez ramki — duże zdjęcie z ukośnym
 * pomarańczowym akcentem (motyw v5), listy „Wir kaufen …” jako lista kontrolna w dwóch kolumnach.
 * „center” (strona główna / od 2026-11-30, Figma 113:334): wyśrodkowane zakładki i nagłówek, listy w dwóch kartach ze zdjęciami.
 * „showcase” (/v5, Figma 113:267): jak „center”, ale karty z ukośnymi kształtami i wyróżnioną końcówką opisu.
 * „duo” (strona główna, wersja 2 w przełączniku, Figma 111:145): jak „center”, ale dwie karty obok siebie —
 * szeroka ze zdjęciem i pomarańczowym skosem, wąska z listą pod zdjęciem.
 * „stacked” (strona główna, wersja 3 w przełączniku, Figma 113:421): karty z „showcase” (te same kształty),
 * ale nagłówek i opis jak w „center” — bez wyróżnionej końcówki, więc wersje różnią się tylko kartami.
 * „autoplay” (strona główna, wersja 5): jak „center”, ale jedno zdjęcie i dwie karty przełączane timerem.
 * „classic” zostaje w kodzie (chmura słów) — do ewentualnego powrotu.
 */
/** pills — wersja 2 zakładek w przełączniku (?taby=2): pomarańczowo-czarne „pigułki” zamiast kafelków */
export function HomeTabsV3({ variant = "classic", pills = false }: { variant?: TabsVariant; pills?: boolean }) {
  const [active, setActive] = useState(0);
  // Kierunek animacji: 1 — treść wjeżdża z prawej (dalej), -1 — z lewej (wstecz)
  const [dir, setDir] = useState(1);
  const id = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const last = tabs.length - 1;
  const prev = active === 0 ? last : active - 1;
  const next = active === last ? 0 : active + 1;

  // focusTab: z klawiatury w tabliście fokus idzie za zakładką; z przycisków pod panelem zostaje na przycisku
  function select(i: number, focusTab = true) {
    if (i === active) return;
    setDir(i > active ? 1 : -1);
    setActive(i);
    if (focusTab) tabRefs.current[i]?.focus();
  }

  function onKeyDown(e: KeyboardEvent) {
    const to =
      e.key === "ArrowRight" ? next
      : e.key === "ArrowLeft" ? prev
      : e.key === "Home" ? 0
      : e.key === "End" ? last
      : null;
    if (to === null) return;
    e.preventDefault();
    select(to);
  }

  const centered =
    variant === "center" || variant === "showcase" || variant === "duo" || variant === "stacked" || variant === "autoplay";
  const showcaseCards = variant === "showcase" || variant === "stacked";

  return (
    <div className={`${styles.root} ${variant === "classic" ? styles.classic : ""} ${variant === "split" ? styles.split : ""} ${centered ? styles.center : ""} ${showcaseCards ? styles.showcase : ""} ${variant === "stacked" ? styles.stacked : ""} ${variant === "duo" ? styles.duo : ""} ${variant === "autoplay" ? styles.autoplay : ""} ${pills ? styles.pills : ""}`}>
      <div role="tablist" className={styles.tablist} onKeyDown={onKeyDown}>
        {tabs.map(({ label, tabIcon }, i) => (
          <button
            key={label}
            ref={(el) => {
              tabRefs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`${id}-tab-${i}`}
            aria-selected={i === active}
            aria-controls={`${id}-panel-${i}`}
            tabIndex={i === active ? 0 : -1}
            className={styles.tab}
            onClick={() => select(i)}
          >
            <span className={styles.tabIcon}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className={styles.tabIconDark} src={`/images/tabs/${tabIcon}.svg`} alt="" width={62} height={62} />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className={styles.tabIconLight} src={`/images/tabs/${tabIcon}-hell.svg`} alt="" width={62} height={62} />
            </span>
            <span className={styles.tabLabel}>{label}</span>
            <ArrowDownIcon aria-hidden="true" width={20} height={20} className={styles.tabArrow} />
          </button>
        ))}
      </div>

      <div className={styles.panels} style={{ "--dir": dir } as CSSProperties}>
        {tabs.map((tab, i) => (
          <div
            key={tab.label}
            role="tabpanel"
            id={`${id}-panel-${i}`}
            aria-labelledby={`${id}-tab-${i}`}
            className={`${styles.panel} ${i === active ? styles.panelActive : ""}`}
          >
            {centered ? (
              <CenterPanel
                tab={tab}
                first={i === 0}
                showcase={showcaseCards}
                highlight={variant === "showcase"}
                duo={variant === "duo"}
                autoplay={variant === "autoplay"}
                visible={i === active}
              />
            ) : (
              <>
                <figure className={styles.media}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={tab.img.src} alt={tab.img.alt} width={tab.img.width} height={tab.img.height} loading={i === 0 ? "eager" : "lazy"} />
                </figure>
                <div className={styles.body}>
                  <Title tab={tab} />
                  <p className={styles.text}>{tab.text}</p>
                  {tab.specs && <Specs groups={tab.specs} />}
                  <Cta tab={tab} />
                </div>
              </>
            )}
          </div>
        ))}
      </div>

      {variant === "cards" && (
        <div className={styles.pager}>
          <div className={styles.progress} aria-hidden="true">
            {tabs.map((t, i) => (
              <span key={t.label} className={i === active ? styles.segActive : styles.seg} />
            ))}
            <span className={styles.count}>
              {active + 1} / {tabs.length}
            </span>
          </div>
          <div className={styles.pagerButtons}>
            <button
              type="button"
              className={styles.prev}
              aria-label={tabs[prev].label}
              aria-controls={`${id}-panel-${prev}`}
              onClick={() => select(prev, false)}
            >
              <ArrowLeftIcon aria-hidden="true" width={20} height={20} />
            </button>
            <button type="button" className={styles.next} aria-controls={`${id}-panel-${next}`} onClick={() => select(next, false)}>
              <span>{tabs[next].label}</span>
              <ArrowRightIcon aria-hidden="true" width={20} height={20} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
/** Dane zakładek dla wariantów bez zakładek (wersja 4 na stronie głównej — components/HomeGridV4.tsx) */
export { tabs as homeTabs };
export type { Tab as HomeTab, SpecGroup as HomeSpecGroup };
