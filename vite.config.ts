/// <reference types="vitest/config" />
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig, type Plugin } from 'vite';
import { renderRouteHtml, seoPages, sitemapXml } from './src/lib/seo.ts';

const vendorChunks: Array<[name: string, pattern: RegExp]> = [
  ['vendor-react', /[\\/]node_modules[\\/](react|react-dom|scheduler)[\\/]/],
  ['vendor-firebase', /[\\/]node_modules[\\/](@firebase|firebase)[\\/]/],
  ['vendor-icons', /[\\/]node_modules[\\/]lucide-react[\\/]/]
];

/**
 * Writes one index.html per search page (/products, /am/products, ...) with that page's title,
 * description, hreflang links and JSON-LD, plus sitemap.xml. The dev server gets the English home head.
 */
function seoPagesPlugin(): Plugin {
  return {
    name: 'demaq-seo-pages',
    enforce: 'post',
    transformIndexHtml: { order: 'post', handler: html => renderRouteHtml(html, 'en', '') },
    generateBundle(_options, bundle) {
      const index = bundle['index.html'];
      if (!index || index.type !== 'asset') this.error('index.html was not in the bundle');
      const html = String(index.source);
      for (const page of seoPages()) {
        const source = renderRouteHtml(html, page.language, page.slug);
        if (page.fileName === 'index.html') index.source = source;
        else this.emitFile({ type: 'asset', fileName: page.fileName, source });
      }
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemapXml() });
    }
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), seoPagesPlugin()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, '.'),
    },
  },
  build: {
    target: 'es2022',
    cssCodeSplit: true,
    chunkSizeWarningLimit: 1200,
    rolldownOptions: {
      output: {
        // Earlier groups win: React must claim its own modules before groups that depend on it
        // (icons, Firebase) pull React in alongside themselves.
        codeSplitting: {
          groups: vendorChunks.map(([name, test], index) => ({ name, test, priority: vendorChunks.length - index })),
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
