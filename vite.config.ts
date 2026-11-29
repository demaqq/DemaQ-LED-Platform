/// <reference types="vitest/config" />
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig } from 'vite';

const vendorChunks: Array<[name: string, pattern: RegExp]> = [
  ['vendor-react', /[\\/]node_modules[\\/](react|react-dom|scheduler)[\\/]/],
  ['vendor-firebase', /[\\/]node_modules[\\/](@firebase|firebase)[\\/]/],
  ['vendor-icons', /[\\/]node_modules[\\/]lucide-react[\\/]/],
  ['vendor-animation', /[\\/]node_modules[\\/](motion|framer-motion|motion-dom|motion-utils)[\\/]/]
];

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, '.'),
    },
  },
  build: {
    target: 'es2022',
    cssCodeSplit: true,
    chunkSizeWarningLimit: 1200,
    modulePreload: {
      resolveDependencies: (_filename, dependencies) =>
        dependencies.filter(dependency => !dependency.includes('vendor-charts-')),
    },
    rollupOptions: {
      output: {
        manualChunks(id) {
          return vendorChunks.find(([, pattern]) => pattern.test(id))?.[0];
        },
      },
    },
  },
  server: {
    // AI Studio sets DISABLE_HMR=true to stop file watching/flicker during agent edits.
    hmr: process.env.DISABLE_HMR !== 'true',
    watch: process.env.DISABLE_HMR === 'true' ? null : {},
  },
  test: {
    include: ['src/**/*.test.ts', 'server/**/*.test.ts'],
  },
});
