import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  // OCR worker threads and sharp's native binary must load from node_modules, not from the bundle.
  serverExternalPackages: ["tesseract.js", "sharp"],
  // The OCR worker loads its code with require('..') and picks a wasm core at runtime, which file tracing misses,
  // so on Vercel the worker crashed ("Cannot find module '..'") and photo uploads timed out.
  outputFileTracingIncludes: {
    "/api/docs": [
      "./node_modules/tesseract.js/src/**/*",
      "./node_modules/tesseract.js-core/*.{js,wasm}",
      "./node_modules/{regenerator-runtime,is-url,wasm-feature-detect,bmp-js,zlibjs}/**/*",
    ],
  },
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
