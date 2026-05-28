/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  basePath: "/pcbdefect",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
