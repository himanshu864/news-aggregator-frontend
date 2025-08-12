import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  /* config options here */
  // reactStrictMode: false,
  eslint: {
    // Warning: This allows production builds to successfully
    // complete even if your project has ESLint errors.
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
  output: 'standalone',
}

export default nextConfig
