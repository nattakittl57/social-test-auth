import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  turbopack: {
    resolveAlias: {
      "tw-animate-css": path.resolve(
        "./node_modules/tw-animate-css/dist/tw-animate.css"
      ),
    },
  },
};

export default nextConfig;
