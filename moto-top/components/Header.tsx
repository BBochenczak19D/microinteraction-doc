import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useId, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { Bars3Icon, ChevronDownIcon, MinusIcon, PhoneIcon, PlusIcon, XMarkIcon } from "@heroicons/react/24/outline";
import { a11y } from "@/content/a11y.de";
import { desktopNav, logo, mobileNav, phone, whatsapp } from "@/content/layout.de";
import styles from "./Header.module.css";

type NavItem = { label: string; href: string; children?: readonly { label: string; href: string }[] };

function isActive(item: NavItem, path: string) {
  return item.href === path || Boolean(item.children?.some((c) => c.href === path));
}

function DesktopItem({ item, path }: { item: NavItem; path: string }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const ref = useRef<HTMLLIElement>(null);
  const active = isActive(item, path);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onPointer = (e: PointerEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  if (!item.children) {
    return (
      <li className={[styles.item, active && styles.active].filter(Boolean).join(" ")}>
        <Link href={item.href} className={styles.link} aria-current={item.href === path ? "page" : undefined}>
          {item.label}
        </Link>
      </li>
    );
  }

  return (
    <li
      ref={ref}
      className={[styles.item, styles.hasMenu, active && styles.active, open && styles.open].filter(Boolean).join(" ")}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget as Node) && setOpen(false)}
    >
      <Link href={item.href} className={styles.link} aria-current={item.href === path ? "page" : undefined}>
        {item.label}
      </Link>
      <button
        type="button"
        className={styles.toggle}
        aria-expanded={open}
        aria-controls={id}
        aria-label={item.label}
        onClick={() => setOpen((v) => !v)}
      >
        <ChevronDownIcon aria-hidden="true" width={16} height={16} />
      </button>
      <ul id={id} className={styles.submenu}>
        {item.children.map((c) => (
          <li key={c.href}>
            <Link href={c.href} className={styles.subLink} aria-current={c.href === path ? "page" : undefined}>
              {c.label}
            </Link>
          </li>
        ))}
      </ul>
    </li>
  );
}

function MobileItem({ item, path, chevron }: { item: NavItem; path: string; chevron?: boolean }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <li className={styles.mItem}>
      <div className={styles.mRow}>
        <Link href={item.href} className={styles.mLink} aria-current={item.href === path ? "page" : undefined}>
          {item.label}
        </Link>
        {item.children && (
          <button
            type="button"
            className={styles.mToggle}
            aria-expanded={open}
            aria-controls={id}
            aria-label={item.label}
            onClick={() => setOpen((v) => !v)}
          >
            {chevron ? (
              <ChevronDownIcon aria-hidden="true" width={24} height={24} />
            ) : open ? (
              <MinusIcon aria-hidden="true" width={20} height={20} />
            ) : (
              <PlusIcon aria-hidden="true" width={20} height={20} />
            )}
          </button>
        )}
      </div>
      {item.children && (
        <ul id={id} hidden={!open} className={styles.mSub}>
          {item.children.map((c) => (
            <li key={c.href}>
              <Link href={c.href} className={styles.mSubLink} aria-current={c.href === path ? "page" : undefined}>
                {c.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}

/**
 * v3: menu mobilne na cały ekran (dialog). Własny pasek z logo i przyciskiem zamknięcia, duże pozycje,
 * na dole telefon i WhatsApp (te same teksty co w nagłówku i stopce). Blokuje przewijanie strony,
 * Escape zamyka i oddaje fokus na przycisk menu, Tab krąży wewnątrz.
 */
function MobileSheet({ id, path, onClose }: { id: string; path: string; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    ref.current?.querySelector<HTMLElement>("[data-close]")?.focus();
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  function onKeyDown(e: ReactKeyboardEvent) {
    if (e.key === "Escape") {
      e.preventDefault();
      onClose();
      return;
    }
    if (e.key !== "Tab") return;
    const focusables = [...(ref.current?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])") ?? [])].filter(
      (el) => el.offsetParent !== null,
    );
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last?.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first?.focus();
    }
  }

  return (
    <div ref={ref} id={id} role="dialog" aria-modal="true" aria-label={a11y.mainNav} className={styles.sheet} onKeyDown={onKeyDown}>
      <div className={`container ${styles.sheetBar}`}>
        <Link href="/" className={styles.logo}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logo.src} alt={logo.alt} width={logo.width} height={logo.height} />
        </Link>
        <button type="button" data-close className={styles.sheetClose} aria-label={a11y.menuToggle} onClick={onClose}>
          <XMarkIcon aria-hidden="true" width={28} height={28} />
        </button>
      </div>

      <nav aria-label={a11y.mainNav} className={styles.sheetNav}>
        <ul className="container">
          {mobileNav.map((item, i) => (
            <MobileItem key={`${item.label}-${i}`} item={item} path={path} chevron />
          ))}
        </ul>
      </nav>

      <div className={styles.sheetFoot}>
        <div className={`container ${styles.sheetFootInner}`}>
          <a href={phone.tel} className={styles.sheetPhone}>
            <PhoneIcon aria-hidden="true" width={22} height={22} />
            <span>{phone.label}</span>
          </a>
          <a href={whatsapp.href} className={styles.sheetWhatsapp}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={whatsapp.icon} alt="" width={22} height={22} />
            {whatsapp.label}
          </a>
        </div>
      </div>
    </div>
  );
}

export function Header({ variant }: { variant?: "v3" }) {
  const router = useRouter();
  // /v2, /v4 i /v5 to warianty strony głównej — w menu aktywna „Startseite”
  const pathname = ["/v2", "/v4", "/v5"].includes(router.pathname)
    ? "/"
    : router.pathname.startsWith("/motorrad/") // podstrona oferty — aktywne „Motorrad kaufen”
      ? "/motorrad"
      : router.pathname;
  const [menuOpen, setMenuOpen] = useState(false);
  const menuId = useId();
  const burgerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => setMenuOpen(false), [pathname]);

  function closeSheet() {
    setMenuOpen(false);
    burgerRef.current?.focus();
  }

  return (
    <header className={[styles.header, variant === "v3" && styles.v3].filter(Boolean).join(" ")}>
      <div className={`container ${styles.bar}`}>
        <Link href="/" className={styles.logo}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logo.src} alt={logo.alt} width={logo.width} height={logo.height} />
        </Link>

        <nav aria-label={a11y.mainNav} className={styles.desktopNav}>
          <ul className={styles.list}>
            {desktopNav.map((item) => (
              <DesktopItem key={item.label} item={item} path={pathname} />
            ))}
          </ul>
        </nav>

        <a href={phone.tel} className={styles.phone}>
          <PhoneIcon aria-hidden="true" width={20} height={20} />
          <span>{phone.label}</span>
        </a>

        <button
          ref={burgerRef}
          type="button"
          className={styles.burger}
          aria-label={a11y.menuToggle}
          aria-expanded={menuOpen}
          aria-controls={menuId}
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? <XMarkIcon aria-hidden="true" width={28} height={28} /> : <Bars3Icon aria-hidden="true" width={28} height={28} />}
        </button>
      </div>

      {variant === "v3" ? (
        menuOpen && <MobileSheet id={menuId} path={pathname} onClose={closeSheet} />
      ) : (
        <nav id={menuId} aria-label={a11y.mainNav} className={styles.mobileNav} hidden={!menuOpen}>
          <ul className="container">
            {mobileNav.map((item, i) => (
              <MobileItem key={`${item.label}-${i}`} item={item} path={pathname} />
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
