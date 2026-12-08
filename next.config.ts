import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Once NEXT_PUBLIC_SITE_URL is set to the real domain, production *.vercel.app addresses
  // send a permanent (301/308) redirect there, so search engines keep one address.
  async redirects() {
    const target = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
    if (process.env.VERCEL_ENV !== "production" || !target || target.includes("vercel.app")) return [];
    return [{ source: "/:path*", has: [{ type: "host", value: "(?<host>.*)\\.vercel\\.app" }], destination: `${target}/:path*`, permanent: true }];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
