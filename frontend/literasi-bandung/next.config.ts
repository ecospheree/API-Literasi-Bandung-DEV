/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  // Static export untuk Hostinger Shared Hosting
  // API routes tidak berfungsi dalam mode ini — sudah digantikan oleh PHP di server
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
};

module.exports = nextConfig;
