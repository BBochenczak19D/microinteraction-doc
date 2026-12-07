import { ButtonLink } from "@/components/Button";
import { homeTabs, type HomeSpecGroup, type HomeTab } from "./HomeTabsV3";
import styles from "./HomeGridV4.module.css";

/**
 * Wersja 4 sekcji pod hero (przełącznik na stronie głównej, ?sekcja=4) — inspiracja: przegląd usług w siatce
 * z cienkich linii, komórki z tekstem i ilustracją na przemian, mała ikona w kwadracie, kicker nad tytułem.
 * Bez zakładek: treść trzech zakładek z produkcji (te same h2, teksty, zdjęcia, linki) widoczna od razu,
 * listy „Wir kaufen …” jako osobny rząd pod Motorradankauf. Bez nowych tekstów.
 * Zamiast ilustracji izometrycznych — zdjęcia z produkcji na pomarańczowej „płycie” przesuniętej w bok.
 */
function TextCell({ tab }: { tab: HomeTab }) {
  const { Icon } = tab;
  return (
    <div className={styles.text}>
      <span className={styles.icon}>
        <Icon aria-hidden="true" width={22} height={22} />
      </span>
      <h2 className={styles.title}>
        <span className={styles.kicker}>{tab.kicker}</span>
        <br />
        {tab.title}
      </h2>
      <p className={styles.desc}>{tab.text}</p>
      <ButtonLink href={tab.button.href} arrow size="m" className={styles.cta}>
        {tab.button.label}
      </ButtonLink>
    </div>
  );
}

function ImageCell({ src, alt, width, height, eager }: { src: string; alt: string; width: number; height: number; eager?: boolean }) {
  return (
    <div className={styles.media}>
      <span className={`${styles.mark} ${styles.markA}`} aria-hidden="true" />
      <span className={`${styles.mark} ${styles.markB}`} aria-hidden="true" />
      <figure className={styles.photo}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} width={width} height={height} loading={eager ? "eager" : "lazy"} />
      </figure>
    </div>
  );
}

function ListCell({ group }: { group: HomeSpecGroup }) {
  return (
    <div className={`${styles.list} ${group.main ? styles.listMain : ""}`}>
      <p className={styles.listTitle}>{group.title}</p>
      <ul role="list">
        {(group.centerItems ?? group.items).map((k) => (
          <li key={k}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={group.main ? "/images/v3/check-orange.svg" : "/images/v3/check-dark.svg"} alt="" width={20} height={20} />
            {k}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function HomeGridV4() {
  const [ankauf, verkauf, why] = homeTabs;
  const [main, more] = ankauf.specs ?? [];
  return (
    <div className={styles.frame}>
      <div className={styles.grid}>
        <div className={`${styles.row} ${styles.textFirst}`}>
          <TextCell tab={ankauf} />
          <ImageCell {...ankauf.img} eager />
        </div>
        {main && more && (
          <div className={`${styles.row} ${styles.lists}`}>
            <ListCell group={main} />
            <ListCell group={more} />
          </div>
        )}
        <div className={`${styles.row} ${styles.imageFirst}`}>
          <ImageCell {...verkauf.img} />
          <TextCell tab={verkauf} />
        </div>
        <div className={`${styles.row} ${styles.textFirst}`}>
          <TextCell tab={why} />
          <ImageCell {...why.img} />
        </div>
      </div>
    </div>
  );
}
