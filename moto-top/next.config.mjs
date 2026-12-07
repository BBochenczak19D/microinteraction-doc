import { fileURLToPath } from "node:url";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Prototyp ma własny package-lock w podfolderze repo dokumentacji mikrointerakcji
  outputFileTracingRoot: fileURLToPath(new URL(".", import.meta.url)),
  // v3 jest teraz domyślną stroną główną
  redirects: async () => [{ source: "/v3", destination: "/", permanent: false }],
  // Prototyp z treścią moto-top.de pod publicznym adresem — bez indeksowania, żeby nie dublować prawdziwej strony
  headers: async () => [{ source: "/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }],
};

export default nextConfig;
