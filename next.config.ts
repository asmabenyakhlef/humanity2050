import type { NextConfig } from "next";
import { locales } from "./src/lib/i18n";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  devIndicators: false,
  redirects: async () => [
    { source: `/:lang(${locales.join("|")})/:old(event|archive|timeline|exhibitions|tour|lab)/:rest*`, destination: "/:lang", permanent: true },
  ],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
