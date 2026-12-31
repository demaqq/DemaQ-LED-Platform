import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import {
  SEO_LANGUAGES, SEO_ROUTES, parseRoutePath, renderRouteHtml, routeHead, routePath, routeSlugForSection,
  blogStructuredData, seoPages, sitemapXml, structuredData
} from '../lib/seo';

const indexHtml = readFileSync(new URL('../../index.html', import.meta.url), 'utf8');
const SECTION_IDS = readFileSync(new URL('../App.tsx', import.meta.url), 'utf8').match(/<DeferredSection id="[^"]+"/g)!
  .map(tag => tag.slice('<DeferredSection id="'.length, -1));

describe('search page addresses', () => {
  it('reads English at the root and the other languages from a prefix', () => {
    expect(parseRoutePath('/')).toMatchObject({ language: 'en', explicitLanguage: false, slug: '', canonicalPath: '/' });
    expect(parseRoutePath('/products')).toMatchObject({ language: 'en', slug: 'products', sectionId: 'products' });
    expect(parseRoutePath('/am/products')).toMatchObject({ language: 'am', explicitLanguage: true, canonicalPath: '/am/products' });
    expect(parseRoutePath('/so')).toMatchObject({ language: 'so', slug: '', canonicalPath: '/so' });
  });

  it('points trailing slashes and /en/ at the one canonical address', () => {
    expect(parseRoutePath('/products/')?.canonicalPath).toBe('/products');
    expect(parseRoutePath('/am/')?.canonicalPath).toBe('/am');
    expect(parseRoutePath('/en/blog')?.canonicalPath).toBe('/blog');
    expect(parseRoutePath('/en')?.canonicalPath).toBe('/');
  });

  it('does not know other addresses', () => {
    for (const path of ['/admin', '/am/admin', '/products/extra', '/fr/products', '/Products', '/am/am']) {
      expect(parseRoutePath(path)).toBeNull();
    }
  });

  it('opens every route at a section that exists on the page', () => {
    for (const route of SEO_ROUTES.filter(r => r.sectionId)) {
      expect(SECTION_IDS).toContain(route.sectionId);
      expect(routeSlugForSection(route.sectionId!)).toBe(route.slug);
    }
    expect(routeSlugForSection('ar-visualizer')).toBeUndefined();
  });
});

describe('page heads', () => {
  it('gives every route a distinct title and description in every language', () => {
    const titles = new Set<string>();
    const descriptions = new Set<string>();
    for (const language of SEO_LANGUAGES) {
      for (const route of SEO_ROUTES) {
        const head = routeHead(language, route.slug);
        expect(head.title.length).toBeGreaterThan(10);
        expect(head.title.length).toBeLessThanOrEqual(80);
        expect(head.description.length).toBeGreaterThan(30);
        expect(head.title).toContain('DemaQ');
        titles.add(head.title);
        descriptions.add(head.description);
      }
    }
    const pages = SEO_LANGUAGES.length * SEO_ROUTES.length;
    expect(titles.size).toBe(pages);
    expect(descriptions.size).toBe(pages);
  });

  it('links each page to its versions in all five languages plus x-default', () => {
    const head = routeHead('ti', 'maintenance');
    expect(head.canonical).toBe('https://demaqdigital.com/ti/maintenance');
    expect(head.alternates.map(a => a.hreflang)).toEqual(['en', 'am', 'om', 'ti', 'so', 'x-default']);
    expect(head.alternates.at(-1)?.href).toBe('https://demaqdigital.com/maintenance');
  });

  it('writes the language, title and JSON-LD into index.html', () => {
    const html = renderRouteHtml(indexHtml, 'am', 'products');
    expect(html).toContain('<html lang="am"');
    expect(html.match(/<title>/g)).toHaveLength(1);
    expect(html.match(/rel="canonical"/g)).toHaveLength(1);
    expect(html).toContain('<link rel="canonical" href="https://demaqdigital.com/am/products" />');
    expect(html).toContain('hreflang="x-default"');
    expect(html).toContain('<meta property="og:locale" content="am_ET" />');
    expect(html).toContain('<script type="module" src="/src/main.tsx"></script>');
    const json = html.match(/<script type="application\/ld\+json">(.*?)<\/script>/)![1];
    expect(JSON.parse(json)['@graph'].map((node: { '@type': string }) => node['@type']))
      .toEqual(['LocalBusiness', 'WebSite', 'WebPage', 'ItemList']);
  });

  it('escapes text so a title can never break out of its tag', () => {
    const html = renderRouteHtml(indexHtml, 'en', 'products');
    const head = html.slice(html.indexOf('<!-- seo:start -->'), html.indexOf('<!-- seo:end -->'));
    expect(head).toContain('Modules &amp; Panels');
    expect(head.match(/<script/g)).toHaveLength(1);
  });

  it('states no prices or offers in structured data', () => {
    for (const route of SEO_ROUTES) {
      const json = JSON.stringify(structuredData('en', route.slug));
      expect(json).not.toMatch(/"(price|offers|priceRange|aggregateRating)"/);
    }
  });
});

describe('sitemap', () => {
  it('lists every page once with its language versions', () => {
    const xml = sitemapXml();
    const locs = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]);
    expect(locs).toHaveLength(seoPages().length);
    expect(new Set(locs).size).toBe(locs.length);
    expect(locs).toContain('https://demaqdigital.com/');
    expect(locs).toContain('https://demaqdigital.com/om/quote');
    expect(xml).toContain('xmlns:xhtml="http://www.w3.org/1999/xhtml"');
    expect(xml.match(/hreflang="x-default"/g)).toHaveLength(locs.length);
  });

  it('writes one HTML file per page', () => {
    const files = seoPages().map(page => page.fileName);
    expect(files).toContain('index.html');
    expect(files).toContain('am/index.html');
    expect(files).toContain('am/products/index.html');
    expect(new Set(files).size).toBe(files.length);
    expect(routePath('en', '')).toBe('/');
  });
});

describe('blog structured data', () => {
  it('lists published posts as BlogPosting with absolute image URLs', () => {
    const data = blogStructuredData(
      [{ id: 'p 1', title: 'GOB vs COB', excerpt: 'Which one to pick', image: '/assets/x.webp', tags: ['GOB', 'COB'] }],
      src => src
    ) as { blogPost: Array<Record<string, unknown>> };
    expect(data.blogPost[0]).toMatchObject({
      '@type': 'BlogPosting', headline: 'GOB vs COB', image: 'https://demaqdigital.com/assets/x.webp',
      keywords: 'GOB, COB', '@id': 'https://demaqdigital.com/blog#p%201'
    });
    expect(blogStructuredData([], src => src)).toBeNull();
  });
});

describe('syncPageToLanguage', () => {
  it('moves a search page to the chosen language and updates the head', async () => {
    const { syncPageToLanguage } = await import('../lib/seo');
    const attrs = new Map<string, string>();
    const replaced: string[] = [];
    const location = { pathname: '/products', search: '?ref=x', hash: '#blog' };
    Object.assign(globalThis, {
      window: { location, history: { state: null, replaceState: (_s: unknown, _t: string, url: string) => replaced.push(url) } },
      document: {
        title: '',
        querySelector: (selector: string) => ({ setAttribute: (name: string, value: string) => attrs.set(`${selector}@${name}`, value) })
      }
    });
    try {
      syncPageToLanguage('am');
      expect(replaced).toEqual(['/am/products?ref=x#blog']);
      expect((globalThis as unknown as { document: { title: string } }).document.title).toContain('የ LED');
      expect(attrs.get('link[rel="canonical"]@href')).toBe('https://demaqdigital.com/am/products');

      location.pathname = '/not-a-page';
      syncPageToLanguage('en');
      expect(replaced).toHaveLength(1);
    } finally {
      delete (globalThis as Record<string, unknown>).window;
      delete (globalThis as Record<string, unknown>).document;
    }
  });
});
