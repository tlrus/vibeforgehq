import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/", destination: "/recovered-landing/en.html" },
        { source: "/assets/:path*", destination: "/recovered-landing/assets/:path*" },
        { source: "/:page(en|ru|pilot|pilot-ru|stabilization|stabilization-ru).html", destination: "/recovered-landing/:page.html" },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
  env: {
    NEXT_PUBLIC_DEMO_MODE: process.env.DEMO_MODE ?? "true",
    NEXT_PUBLIC_SUPABASE_STORAGE_BUCKET: process.env.SUPABASE_STORAGE_BUCKET ?? "vibeforge-windows",
  },
};
export default nextConfig;
