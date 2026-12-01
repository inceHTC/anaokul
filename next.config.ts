import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin();

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // İstek anında çalışan OG görselleri font ve MDX dosyalarını diskten okur;
  // bu dosyaların sunucusuz fonksiyon paketine dahil edilmesini garanti eder.
  outputFileTracingIncludes: {
    "/[locale]/opengraph-image": ["./src/assets/**"],
    "/[locale]/blog/[slug]/opengraph-image": [
      "./src/assets/**",
      "./content/blog/**",
    ],
  },
};

export default withNextIntl(nextConfig);
