import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import styles from "./Button.module.css";

type Common = {
  variant?: "primary" | "secondary" | "outline-dark" | "dark";
  /** Strzałka w prawo (tylko prawa — nigdy obie). */
  arrow?: boolean;
  block?: boolean;
  size?: "m" | "l";
  className?: string;
  children: ReactNode;
};

function classes({ variant = "primary", block, size = "l", className }: Common) {
  return [styles.button, styles[variant], styles[size], block && styles.block, className].filter(Boolean).join(" ");
}

function Content({ arrow, children }: Pick<Common, "arrow" | "children">) {
  return (
    <>
      <span>{children}</span>
      {arrow && <ArrowRightIcon aria-hidden="true" width={24} height={24} className={styles.icon} />}
    </>
  );
}

export function Button(props: Common & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children">) {
  const { variant, arrow, block, size, className, children, type = "button", ...rest } = props;
  return (
    <button type={type} className={classes({ variant, block, size, className, children })} {...rest}>
      <Content arrow={arrow}>{children}</Content>
    </button>
  );
}

export function ButtonLink(props: Common & { href: string }) {
  const { href, arrow, children } = props;
  return (
    <Link href={href} className={classes(props)}>
      <Content arrow={arrow}>{children}</Content>
    </Link>
  );
}
