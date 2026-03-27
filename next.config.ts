import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // 启用 MDX 支持
  experimental: {
    // 如果需要 turbo 模式的 mdx 支持
  },
  // 图片优化配置
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
};

export default nextConfig;