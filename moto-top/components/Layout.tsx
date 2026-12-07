import type { ReactNode } from "react";
import { a11y } from "@/content/a11y.de";
import { Footer } from "./Footer";
import { Header } from "./Header";

/** topBar — pasek prototypu nad nagłówkiem (np. przełącznik wersji na stronie głównej) */
export function Layout({ children, theme, topBar }: { children: ReactNode; theme?: string; topBar?: ReactNode }) {
  return (
    <div className={theme}>
      <a href="#inhalt" className="skip-link">
        {a11y.skipLink}
      </a>
      {topBar}
      <Header variant={theme?.split(" ").includes("theme-v3") ? "v3" : undefined} />
      <main id="inhalt" tabIndex={-1}>
        {children}
      </main>
      <Footer />
    </div>
  );
}
