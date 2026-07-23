import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pin the workspace root to this project so Turbopack doesn't walk up to a
  // stray parent lockfile (and start watching the whole home directory).
  turbopack: {
    root: __dirname,
  },
};

export default nextConfig;
