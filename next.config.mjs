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
      { source: "/solutions/workforce-system", destination: "/solutions/foundation", permanent: true },
      { source: "/solutions/ally-app", destination: "/solutions/frontline-ally", permanent: true },
      { source: "/solutions/dashboard", destination: "/solutions/signal", permanent: true },
    ]
  },
}

export default nextConfig
