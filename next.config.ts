import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  output: 'standalone',
  transpilePackages: [
    '@tensorflow-models/pose-detection',
    '@mediapipe/pose',
    '@tensorflow/tfjs',
  ],
  webpack: (config) => {
    config.resolve.alias = {
      ...config.resolve.alias,
      '@mediapipe/pose': path.resolve(__dirname, 'lib/mediapipe-dummy.js'),
    };
    return config;
  },
  experimental: {
    turbo: {
      resolveAlias: {
        '@mediapipe/pose': './lib/mediapipe-dummy.js',
      },
    },
  },
};

export default nextConfig;
