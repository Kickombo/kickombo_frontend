import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const nextConfig: NextConfig = {
  // Each build is a release; the service worker is registered with it, so installed apps update (plan 0003, A4)
  env: { NEXT_PUBLIC_APP_VERSION: process.env.APP_VERSION ?? String(Date.now()) },
  // The service worker must never be cached, or browsers miss new releases
  async headers() {
    return [{ source: "/sw.js", headers: [{ key: "Cache-Control", value: "no-cache, no-store, must-revalidate" }] }];
  },
};

// Links src/i18n/request.ts (locale + messages per request) to next-intl
const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

export default withNextIntl(nextConfig);
