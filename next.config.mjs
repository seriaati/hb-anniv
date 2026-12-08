// The install page moved to the main site. Keys are this site's locales, values the
// main site's URL prefixes; ru and fr have no page there and fall back to English.
const INSTALL_LOCALES = {
  en: '',
  'zh-TW': '/zh-tw',
  'zh-CN': '/zh-cn',
  ja: '/ja',
  es: '/es-es',
  nl: '/nl',
  vi: '/vi',
  ru: '',
  pt: '/pt-br',
  fr: '',
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: '/install', destination: 'https://hb.seria.moe/install/', permanent: true },
      ...Object.entries(INSTALL_LOCALES).map(([locale, prefix]) => ({
        source: `/${locale}/install`,
        destination: `https://hb.seria.moe${prefix}/install/`,
        permanent: true,
      })),
    ]
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 31536000,
  },
  experimental: {
    optimizePackageImports: ['framer-motion', 'lucide-react', '@radix-ui/react-slot'],
  },
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
  webpack: (config) => {
    config.module.rules.push({
      test: /\.ya?ml$/,
      use: 'js-yaml-loader',
    });
    return config;
  },
}

export default nextConfig
