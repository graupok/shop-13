import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  typedRoutes: false,
  // outputFileTracingRoot intentionally omitted to avoid interfering with app/src special routes
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  async rewrites() {
    const target = process.env.NEXT_PUBLIC_API_ORIGIN;
    // Avoid creating proxy rewrites to localhost when running in remote preview environments.
    // If the origin is not set or explicitly marked as internal/self, or points to localhost, skip rewrites.
    if (!target || target === 'internal' || target === 'self' || target.includes('localhost') || target.includes('127.0.0.1')) {
      return [];
    }
    return [
      { source: '/api/:path*', destination: `${target}/api/:path*` },
      { source: '/uploads/:path*', destination: `${target}/uploads/:path*` },
    ];
  },
  webpack: (config) => {
    // Align with tsconfig paths: "@/*" -> repo root
    config.resolve.alias['@'] = path.resolve(__dirname, '..');
    // Shim react-router-dom to Next navigation for migration
    config.resolve.alias['react-router-dom'] = path.resolve(__dirname, 'src/shared/lib/router-shim.tsx');
    return config;
  },
};

export default nextConfig;
