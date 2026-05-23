/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  // Static export — upload hasil build ke public_html/sensus/ di Hostinger
  output: "export",
  trailingSlash: false,
  images: {
    unoptimized: true,
  },
};

module.exports = nextConfig;
