/** @type {import('next').NextConfig} */
const nextConfig = {
  // Generate a static export (no Node.js server needed)
  output: 'export',
  images: {
    domains: ['images.unsplash.com'],
  },
}

module.exports = nextConfig
