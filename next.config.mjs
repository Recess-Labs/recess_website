/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  outputFileTracingIncludes: { "/**": ["./.v0-cms/**/*.md"] },
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      { source: "/industries/healthcare", destination: "/industries/hospitals-acute-care", permanent: true },
      { source: "/industries/public-safety", destination: "/industries/emergency-services", permanent: true },
    ]
  },
}

export default nextConfig
