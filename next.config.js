/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    // Driver database dijalankan langsung oleh Node.js, tidak di-bundle oleh webpack.
    serverComponentsExternalPackages: ['mysql2'],
  },
};

module.exports = nextConfig;
