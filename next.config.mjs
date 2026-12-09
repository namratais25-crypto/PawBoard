/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  basePath: "/PawBoard",
  assetPrefix: "/PawBoard/",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
