import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  output: process.env.NEXT_OUTPUT_STANDALONE === 'true' ? 'standalone'
    : process.env.NEXT_PUBLIC_STATIC_EXPORT === 'true' ? 'export' : undefined,
  images: {
    unoptimized: process.env.NEXT_PUBLIC_STATIC_EXPORT === 'true',
  },
}

export default nextConfig
