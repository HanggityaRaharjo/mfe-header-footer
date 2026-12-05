import type { NextConfig } from "next";
import NextFederationPlugin from "@module-federation/nextjs-mf";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async headers() {
    return [
      {
        source: "/_next/static/:path*",
        headers: [
          { key: "Access-Control-Allow-Origin", value: "*" },
        ],
      },
    ];
  },
  webpack(config) {
    config.plugins.push(
      new NextFederationPlugin({
        name: "mfe_header_footer",
        filename: "static/chunks/remoteEntry.js",
        exposes: {
          "./Header": "./components/Header.tsx",
          "./Footer": "./components/Footer.tsx",
        },
        remotes: {},
        shared: {},
        extraOptions: {
          exposePages: false,
        },
      })
    );

    return config;
  },
};

export default nextConfig;