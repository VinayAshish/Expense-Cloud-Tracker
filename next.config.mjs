/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  allowedDevOrigins: [
    'vm-6qtpjfxnip9ybmmelqj8bq3f.vusercontent.net',
    'localhost:3000',
    'localhost:3001',
  ],
}

export default nextConfig
