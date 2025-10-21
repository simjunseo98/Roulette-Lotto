/** @type {import('next').NextConfig} */

const nextConfig = {
  output: 'standalone',
  reactStrictMode: true,
  webpack: (config) => {
    config.module.rules.push({
      test: /\.svg$/i,
      issuer: /\.[jt]sx?$/,
      use: ['@svgr/webpack'],
    });
    return config;
  },
  swcMinify: true,
  compiler: {
    styledComponents: true,
  },
  eslint: {
    // ignoreDuringBuilds: true, // 빌드 시 ESLint 경고/오류 무시
  },

  images: {
    // domains: ["localhost", "wereview.fun"], // next.js 14이전 버전
    remotePatterns: [
      { protocol: 'https', hostname: 'localhost' },
      { protocol: 'https', hostname: 'wereview.fun' },
      { protocol: 'https', hostname: 'brwxundgapiayyzczvrw.supabase.co' }, // 추가: Supabase 스토리지
    ],
  },
};
export default nextConfig;
