import Link from "next/link";
import { useEffect, useId, useState, type ReactNode } from "react";
import {
  BanknotesIcon,
  ChevronDownIcon,
  CreditCardIcon,
  DocumentCheckIcon,
  DocumentMinusIcon,
  ScaleIcon,
  TruckIcon,
  BoltIcon,
} from "@heroicons/react/24/outline";
import { common, landings } from "@/content/common.de";
import { sampleLandingFor } from "@/content/landings.de";
import { copyright, legalLinks, phone, social, whatsapp } from "@/content/layout.de";
import { ButtonLink } from "./Button";
import { GoogleRatingBadge } from "./GoogleRatingBadge";
import styles from "./Footer.module.css";

const f = common.footer;

function useIsDesktop() {
  // SSR i pierwszy render: desktop (wszystko otwarte, nic nie znika bez JS)
  const [desktop, setDesktop] = useState(true);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return desktop;
}

/**
 * Grupa stopki: nagłówek + treść. Od 2026-12-03 domyślnie zawsze rozwinięta, także na telefonie (bez akordeonu).
 * open={false} przywraca akordeon na telefonie (przycisk z aria-expanded w h3).
 */
function Group({ title, children, className, open: alwaysOpen = true }: { title: string; children: ReactNode; className?: string; open?: boolean }) {
  const desktop = useIsDesktop() || alwaysOpen;
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div className={[styles.group, className].filter(Boolean).join(" ")}>
      <h3 className={styles.groupTitle}>
        {desktop ? (
          <span>{title}</span>
        ) : (
          <button type="button" className={styles.accordion} aria-expanded={open} aria-controls={id} onClick={() => setOpen((v) => !v)}>
            <span>{title}</span>
            <ChevronDownIcon aria-hidden="true" width={20} height={20} />
          </button>
        )}
      </h3>
      <div id={id} hidden={!desktop && !open} className={styles.groupBody}>
        {children}
      </div>
    </div>
  );
}

function LinkList({ items }: { items: readonly { text: string; link: string }[] }) {
  return (
    <ul className={styles.links}>
      {items.map((l, i) => (
        <li key={`${l.link}-${i}`}>
          <Link href={l.link}>{l.text}</Link>
        </li>
      ))}
    </ul>
  );
}

// Prototyp: jest po jednym landingu (content/landings.de.ts) — każde miasto prowadzi do Berlina, każda marka do Aprilii.
// Na produkcji każdy link ma własną stronę `/${l.id}`.
const cities = landings.filter((l) => l.type === "city").map((l) => ({ text: l.page_title, link: sampleLandingFor.city }));
const brands = landings.filter((l) => l.type === "motorbike").map((l) => ({ text: l.page_title, link: sampleLandingFor.motorbike }));

// „| Faire Preise | … | Barankauf |” — pionowe kreski to separatory, pozycje te same
const advantages = f.our_advantages_list
  .split("|")
  .map((s) => s.trim())
  .filter(Boolean);
const advantageIcons = [ScaleIcon, DocumentCheckIcon, BoltIcon, TruckIcon, DocumentMinusIcon, CreditCardIcon, BanknotesIcon];

function FacebookIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
      <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.4H8v3h2.6V21h2.9Z" />
    </svg>
  );
}

function YouTubeIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
      <path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8ZM10 15V9l5.2 3L10 15Z" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className={styles.footer}>
      {/* FooterUpperSection */}
      <div className={styles.upperBand}>
        <div className={`container ${styles.upper}`}>
          <Group title={f.free_offer}>
            <p className={styles.text}>{f.free_offer_desc}</p>
          </Group>
          <Group title={f.fast_service}>
            <p className={styles.text}>{f.fast_service_desc}</p>
          </Group>
          <Group title={f.interestiing}>
            <LinkList items={f.interestiing_links} />
          </Group>
          <Group title={f.useful}>
            <LinkList items={f.useful_links} />
          </Group>
        </div>
      </div>

      {/* FooterBottomSection */}
      <div className={`container ${styles.lower}`}>
        {/* Miasta i marki: na telefonie bardzo małe linki jeden pod drugim (prośba 2026-12-03) */}
        <Group title={f.cities_landings} className={styles.compact}>
          <LinkList items={cities} />
        </Group>
        <Group title={f.brands_landings} className={styles.compact}>
          <LinkList items={brands} />
        </Group>
        <Group title={f.for_sale_moto}>
          <LinkList items={f.custom_landings} />
        </Group>
      </div>

      <div className={styles.formSection}>
        <div className={`container ${styles.formInner}`}>
          <div className={styles.formCta}>
            <h3 className={styles.formTitle}>{f.sell_your_motorbike_title}</h3>
            <strong className={styles.formSub}>{f.sell_your_motorbike_subtitle}</strong>
            <ButtonLink href={f.form_link} arrow className={styles.formButton}>
              {f.form_button_text}
            </ButtonLink>
            <strong className={styles.formPhone}>
              <a href={phone.tel}>{f.mototop_phone_2}</a>
              <a href={whatsapp.href} className={styles.whatsapp}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={whatsapp.icon} alt="" width={16} height={16} />
                {whatsapp.label}
              </a>
            </strong>
          </div>
          <div className={styles.advantages}>
            <p className={styles.advTitle}>{f.our_advantages}</p>
            <ul className={styles.advList}>
              {advantages.map((a, i) => {
                const Icon = advantageIcons[i];
                return (
                  <li key={a}>
                    <Icon aria-hidden="true" width={28} height={28} />
                    <span>{a}</span>
                  </li>
                );
              })}
            </ul>
            {/* Ocena Google pod zaletami (DO WERYFIKACJI) — z Google Places API, gdy jest klucz na Vercelu */}
            <GoogleRatingBadge className={styles.rating} />
          </div>
        </div>
      </div>

      <div className={styles.legal}>
        <div className={`container ${styles.legalInner}`}>
          <ul className={styles.legalLinks}>
            {legalLinks.map((l) => (
              <li key={l.label}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
          <div className={styles.copyright}>
            <p>
              {copyright.prefix}
              {new Date().getFullYear()}
              {copyright.suffix}
            </p>
            <div className={styles.social}>
              {social.map((s) => (
                <a key={s.label} href={s.href} aria-label={s.label}>
                  {s.label === "Facebook" ? <FacebookIcon /> : <YouTubeIcon />}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
