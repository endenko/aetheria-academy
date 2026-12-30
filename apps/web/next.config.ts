import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  outputFileTracingRoot: path.join(__dirname, "../.."),
  transpilePackages: [
    "@aetheria/shared-types",
    "@aetheria/design-system",
    "@aetheria/simulation-core",
    "@aetheria/physics-engine",
    "@aetheria/chemistry-engine",
    "@aetheria/mathematics-engine",
    "@aetheria/biology-engine",
    "@aetheria/astronomy-engine",
    "@aetheria/formula-engine",
    "@aetheria/animation-engine",
    "@aetheria/assessment-engine",
    "@aetheria/educational-content",
    "@aetheria/validation",
    "@aetheria/ui",
  ],
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
