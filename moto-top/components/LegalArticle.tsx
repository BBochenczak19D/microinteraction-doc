import { a11y } from "@/content/a11y.de";
import styles from "@/styles/Legal.module.css";

const HEADING = /<p>((?:\d+\.\s[^<]{2,70})|(?:<strong>[^<]{2,70}<\/strong>))<\/p>/g;

/**
 * Nazwa części doklejona na końcu akapitu tuż przed nową numeracją „1. …” (w AGB z produkcji: „… gesetzlichen Regelungen.\nDisclaimer</p>”).
 * Wydzielamy ją do osobnego akapitu-śródtytułu — tekst bez zmian, zmienia się tylko struktura.
 */
const PART = /\n([A-ZÄÖÜ][A-Za-zÄÖÜäöüß ]{2,30})<\/p>(\s*<p>1\.\s)/g;

type Heading = { id: string; text: string; num: number | null };
type Group = { label: string | null; items: Heading[] };

/**
 * Treść strony prawnej (HTML 1:1 z produkcji). Krótkie akapity-tytuły („1. Geltungsbereich”, „<strong>Hosting</strong>”)
 * dostają klasę śródtytułu i id; z nich powstaje spis treści na górze karty (linki do kotwic).
 * Gdy numeracja zaczyna się od nowa (AGB: punkty 1–10, potem „Disclaimer” 1–3), spis dzieli się na grupy,
 * a nazwa części (np. „Disclaimer”) staje się podpisem grupy i śródtytułem w treści.
 * Tekst treści bez zmian — dochodzi tylko etykieta spisu (DO WERYFIKACJI, content/a11y.de.ts).
 */
export function LegalArticle({ html, toc = false }: { html: string; toc?: boolean }) {
  const parts: { id: string; label: string }[] = [];
  const withParts = html.replace(PART, (_m, label: string, next: string) => {
    const id = `teil-${parts.length + 1}`;
    parts.push({ id, label: label.trim() });
    return `</p>\n<p id="${id}" class="legal-part">${label.trim()}</p>${next}`;
  });

  const headings: Heading[] = [];
  const body = withParts.replace(HEADING, (_m, inner: string) => {
    const text = inner.replace(/<[^>]+>/g, "").trim();
    const id = `abschnitt-${headings.length + 1}`;
    const num = /^(\d+)\./.exec(text);
    headings.push({ id, text, num: num ? Number(num[1]) : null });
    return `<p id="${id}" class="legal-heading">${inner}</p>`;
  });

  // Grupy spisu: nowa grupa, gdy numer nie rośnie (1–10, potem znowu 1–3); podpis z kolejnej wydzielonej części
  const groups: Group[] = [];
  let partIndex = 0;
  for (const h of headings) {
    const last = groups[groups.length - 1];
    const prev = last?.items[last.items.length - 1];
    if (!last || (h.num !== null && prev?.num != null && h.num <= prev.num)) {
      groups.push({ label: last ? (parts[partIndex++]?.label ?? null) : null, items: [h] });
    } else {
      last.items.push(h);
    }
  }

  return (
    <article className={styles.card}>
      {toc && headings.length > 1 && (
        <nav className={styles.toc} aria-labelledby="toc-title">
          <p id="toc-title" className={styles.tocTitle}>
            {a11y.toc}
          </p>
          {groups.map((g, gi) => (
            <div key={gi} className={styles.tocGroup}>
              {g.label && <p className={styles.tocGroupLabel}>{g.label}</p>}
              <ol className={styles.tocList}>
                {g.items.map((h) => (
                  <li key={h.id}>
                    <a href={`#${h.id}`}>{h.text}</a>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </nav>
      )}
      {/* HTML 1:1 z produkcji (statyczny plik w repo) */}
      <div className={styles.body} dangerouslySetInnerHTML={{ __html: body }} />
    </article>
  );
}
