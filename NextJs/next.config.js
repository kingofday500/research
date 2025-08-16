/** @type {import('next').NextConfig} */
const { withSentryConfig } = require('@sentry/nextjs');
// const { parsed: localEnv } = require('dotenv').config({
//   path: `./env/.env.${process.env.NODE_ENV}`,
// });
// const clientSideEnv = Object.keys(localEnv).reduce((acc, key) => {
//   if (key.startsWith('NEXT_PUBLIC_')) return { ...acc, [key]: localEnv[key] };
//   return acc;
// }, {});
//console.log("env: ",clientSideEnv)
// const withBundleAnalyzer = require('@next/bundle-analyzer')({
//   enabled: false,
// });
const API_URL = process.env.API_URL
  ? new URL(process.env.API_URL).hostname
  : 'fake-address';
const nextConfig = {
  reactStrictMode: false, // process.env.NODE_ENV === "development",
  swcMinify: true, //
  poweredByHeader: false,
  output: 'standalone',
  compress: false,
  images: {
    domains: [
      'sh-rsh-ws',
      'bs-rsh-ws',
      'mic-consultingbackend-researchapi-service.mic-dvresearch-service.svc.cluster.local',
      'research-api-service.mic-research-service.svc.cluster.local',
      API_URL,
    ],
    formats: ['image/avif', 'image/webp'],
  },
  experimental: {
    scrollRestoration: true,
  },
  // async rewrites() {
  //   return [
  //     {
  //       source: '/backend/:path*', // Capture all requests to /backend/*
  //       destination: `${process.env.API_URL}/:path*`, // Forward to backend directly
  //     },
  //   ];
  // },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
        ],
      },
      {
        source: '/fonts/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public,max-age=31536000',
          },
        ],
      },
    ];
  }
  // env: {
  //   ...clientSideEnv,
  // },
};
//module.exports = nextConfig;
module.exports = withSentryConfig(nextConfig, {
  org: 'asa-k5',
  project: 'research',
  silent: !process.env.CI,
  widenClientFileUpload: true,
  disableLogger: true,
  automaticVercelMonitors: true,
});
