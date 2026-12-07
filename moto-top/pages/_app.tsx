import type { AppProps } from "next/app";
import { Montserrat } from "next/font/google";
import "@/styles/globals.css";
import "@/styles/theme-v2.css";
import "@/styles/theme-v3.css";

// Montserrat jako jedyny krój (bez Open Sans / Arial z produkcji)
const montserrat = Montserrat({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <style jsx global>{`
        :root {
          --font-montserrat: ${montserrat.style.fontFamily};
        }
      `}</style>
      <Component {...pageProps} />
    </>
  );
}
