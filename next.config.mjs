/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  trailingSlash: true,
  reactStrictMode: true,

  output: "export",
  basePath: "/Portfolio-2/",
};

export default nextConfig;