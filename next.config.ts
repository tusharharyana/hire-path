import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  async redirects() {
    return [
      {
        source: "/domains/:path*",
        destination: "/domains/:path*",
        permanent: true,
      },
      {
        source: "/hackerrank-preparation/domain/:path*",
        destination: "/hackerrank-preparation/domain/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
