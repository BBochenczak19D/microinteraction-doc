import Link from "next/link";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import { heroReviews, referencesLink } from "@/content/referenzen.de";
import styles from "./HeroReviews.module.css";

/** Social proof: dwie prawdziwe opinie z /unsere-referenzen + link do wszystkich. tone="light" — na jasnym tle (v3). */
export function HeroReviews({ className, tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  return (
    <div className={[styles.proof, tone === "light" && styles.light, className].filter(Boolean).join(" ")}>
      <ul className={styles.reviews}>
        {heroReviews.map((r) => (
          <li key={r.author}>
            <figure>
              <blockquote>
                <p>{r.text}</p>
              </blockquote>
              <figcaption>
                <span className={styles.reviewAuthor}>{r.author}</span>
                <span className={styles.reviewModel}>{r.model}</span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
      <Link href={referencesLink.href} className={styles.proofLink}>
        {referencesLink.label}
        <ArrowRightIcon aria-hidden="true" width={18} height={18} />
      </Link>
    </div>
  );
}
