import { translations, type Language } from '../i18n/translations.ts';
import { ledProducts } from '../data/mockData.ts';

/**
 * Search pages. The site is one page, but each main section also has its own address in every
 * language (/products, /am/products, ...), so search engines can list it with its own title and
 * description. English lives at the root; the other languages get a prefix.
 * The build writes one HTML file per address (see seoPagesPlugin in vite.config.ts), the server
 * sends it, and the app opens at that section in that language.
 */
export const SITE_URL = 'https://demaqdigital.com';
export const SITE_NAME = 'DemaQ Digital Solution';
export const SEO_LANGUAGES: readonly Language[] = ['en', 'am', 'om', 'ti', 'so'];
export const OG_IMAGE = { url: `${SITE_URL}/og-image.jpg`, width: 1200, height: 630 };

const OG_LOCALES: Record<Language, string> = { en: 'en_US', am: 'am_ET', om: 'om_ET', ti: 'ti_ET', so: 'so_ET' };

type Copy = typeof translations['en'];
interface SeoRoute {
  /** Path segment after the language prefix; '' is the home page. */
  slug: string;
  /** Section the app scrolls to (an id in App.tsx). */
  sectionId?: string;
  /** English wording written for search; other languages use the site's own translated headings. */
  en: { title: string; description: string };
  text: (t: Copy) => { title: string; description: string };
}

const trimEnd = (value: string) => value.trim().replace(/[\s,;:፣።]+$/u, '');
/** A translated heading plus the brand, kept short enough for search results. */
const withBrand = (heading: string) => `${trimEnd(heading)} | ${heading.length > 40 ? 'DemaQ' : SITE_NAME}`;

export const SEO_ROUTES: readonly SeoRoute[] = [
  {
    slug: '',
    en: {
      title: 'DemaQ Digital Solution | LED Screens & Video Walls in Ethiopia',
      description: 'DemaQ Digital Solution supplies, installs and services indoor and outdoor LED screens and video walls in Addis Ababa, Ethiopia: P1.2 to P10 modules, GOB and COB panels, and NovaStar and Huidu controllers.'
    },
    text: t => ({ title: withBrand(`${trimEnd(t.hero.headline1)} ${trimEnd(t.hero.headlineCity)}`), description: t.footer.tagline })
  },
  {
    slug: 'products',
    sectionId: 'products',
    en: {
      title: 'LED Screens, Modules & Panels in Addis Ababa | DemaQ',
      description: 'Indoor and outdoor LED display series from DemaQ Digital Solution: GOB and COB panels, rental cabinets and outdoor DOOH screens. P2.5 and larger modules in stock in Addis Ababa; finer pitches imported to order.'
    },
    text: t => ({ title: withBrand(t.catalog.title), description: t.catalog.subtitle })
  },
  {
    slug: 'industries',
    sectionId: 'solutions',
    en: {
      title: 'LED Screens by Industry in Ethiopia | DemaQ Digital Solution',
      description: 'LED video walls for retail, control rooms, outdoor advertising and XR studios in Ethiopia, from rigging and power to NovaStar calibration.'
    },
    text: t => ({ title: withBrand(t.solutions.title), description: t.solutions.subtitle })
  },
  {
    slug: 'case-studies',
    sectionId: 'case-studies',
    en: {
      title: 'LED Display Project Examples in Ethiopia | DemaQ Digital Solution',
      description: 'LED screen and video wall projects by DemaQ Digital Solution in Ethiopia. Case studies are published only after the project details are verified.'
    },
    text: t => ({ title: withBrand(t.caseStudies.title), description: t.caseStudies.subtitle })
  },
  {
    slug: 'blog',
    sectionId: 'blog',
    en: {
      title: 'LED Display Guides & Insights | DemaQ Digital Solution',
      description: translations.en.blog.subtitle
    },
    text: t => ({ title: withBrand(t.blog.title), description: t.blog.subtitle })
  },
  {
    slug: 'calculator',
    sectionId: 'calculator',
    en: {
      title: 'LED Video Wall Calculator: Size, Resolution & Power | DemaQ',
      description: 'Size an LED video wall: cabinet count, pixel resolution, weight and power load for each module, from DemaQ Digital Solution in Addis Ababa.'
    },
    text: t => ({ title: withBrand(t.calc.title), description: t.calc.subtitle })
  },
  {
    slug: 'maintenance',
    sectionId: 'maintenance',
    en: {
      title: 'LED Screen Repair & Maintenance in Addis Ababa | DemaQ',
      description: 'Send an LED screen repair request to DemaQ Digital Solution: module repair, sending card replacement and on-site service in Addis Ababa.'
    },
    text: t => ({ title: withBrand(t.maintenance.title), description: t.maintenance.subtitle })
  },
  {
    slug: 'quote',
    sectionId: 'rfq',
    en: {
      title: 'Request an LED Video Wall Quote in Addis Ababa | DemaQ',
      description: 'Ask DemaQ Digital Solution for an LED video wall quotation with module counts, controllers, steel frame and local delivery in Addis Ababa.'
    },
    text: t => ({ title: withBrand(t.rfq.title), description: t.rfq.subtitle })
  }
];

const routeBySlug = new Map(SEO_ROUTES.map(route => [route.slug, route]));
const routeBySection = new Map(SEO_ROUTES.filter(route => route.sectionId).map(route => [route.sectionId!, route]));

/** The address of a route in a language, e.g. ('am', 'products') -> '/am/products'. */
export function routePath(language: Language, slug: string): string {
  const prefix = language === 'en' ? '' : `/${language}`;
  return slug ? `${prefix}/${slug}` : prefix || '/';
}

/** The search page for a section of the page, if it has one. */
export const routeSlugForSection = (sectionId: string): string | undefined => routeBySection.get(sectionId)?.slug;

export interface ParsedRoute {
  language: Language;
  /** True when the address names its language (/am/...); English at the root does not. */
  explicitLanguage: boolean;
  slug: string;
  sectionId?: string;
  /** Where the address should live; differs for /products/ or /en/products. */
  canonicalPath: string;
}

/** Reads an address such as /am/products. Unknown addresses give null. */
export function parseRoutePath(pathname: string): ParsedRoute | null {
  const parts = pathname.split('/').filter(Boolean);
  let language: Language = 'en';
  let explicitLanguage = false;
  if (parts.length && (SEO_LANGUAGES as readonly string[]).includes(parts[0])) {
    language = parts.shift() as Language;
    explicitLanguage = true;
  }
  if (parts.length > 1) return null;
  const route = routeBySlug.get(parts[0] ?? '');
  if (!route) return null;
  return { language, explicitLanguage, slug: route.slug, sectionId: route.sectionId, canonicalPath: routePath(language, route.slug) };
}

export interface RouteHead {
  language: Language;
  title: string;
  description: string;
  canonical: string;
  ogLocale: string;
  alternates: Array<{ hreflang: string; href: string }>;
}

export function routeHead(language: Language, slug: string): RouteHead {
  const route = routeBySlug.get(slug) ?? SEO_ROUTES[0];
  const text = language === 'en' ? route.en : route.text(translations[language]);
  return {
    language,
    title: text.title,
    description: text.description,
    canonical: `${SITE_URL}${routePath(language, route.slug)}`,
    ogLocale: OG_LOCALES[language],
    alternates: [
      ...SEO_LANGUAGES.map(code => ({ hreflang: code, href: `${SITE_URL}${routePath(code, route.slug)}` })),
      { hreflang: 'x-default', href: `${SITE_URL}${routePath('en', route.slug)}` }
    ]
  };
}

const escapeHtml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
/** JSON for a <script> block: '<' is escaped so text can never close the tag. */
const jsonForScript = (value: unknown) => JSON.stringify(value).replace(/</g, '\\u003c');

/** Schema.org data for a route. Only facts the site already states; no prices. */
export function structuredData(language: Language, slug: string): Record<string, unknown> {
  const head = routeHead(language, slug);
  const route = routeBySlug.get(slug) ?? SEO_ROUTES[0];
  const home = `${SITE_URL}/`;
  const business = {
    '@type': 'LocalBusiness',
    '@id': `${SITE_URL}/#business`,
    name: SITE_NAME,
    url: home,
    image: OG_IMAGE.url,
    logo: `${SITE_URL}/demaq-logo.png`,
    telephone: '+251942992799',
    email: 'contact@demaqdigital.com',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Bole Sub-City',
      addressLocality: 'Addis Ababa',
      addressRegion: 'Addis Ababa',
      addressCountry: 'ET'
    },
    geo: { '@type': 'GeoCoordinates', latitude: 9.0054, longitude: 38.7844 },
    areaServed: { '@type': 'Country', name: 'Ethiopia' },
    openingHoursSpecification: [{
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '08:30',
      closes: '18:00'
    }],
    description: 'LED screen supplier and installer in Addis Ababa, Ethiopia: indoor and outdoor LED modules, GOB and COB panels, outdoor billboards and NovaStar and Huidu controllers.'
  };
  const website = {
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: home,
    name: SITE_NAME,
    inLanguage: [...SEO_LANGUAGES],
    publisher: { '@id': business['@id'] }
  };
  const page: Record<string, unknown> = {
    '@type': 'WebPage',
    '@id': `${head.canonical}#webpage`,
    url: head.canonical,
    name: head.title,
    description: head.description,
    inLanguage: language,
    isPartOf: { '@id': website['@id'] },
    about: { '@id': business['@id'] },
    primaryImageOfPage: { '@type': 'ImageObject', url: OG_IMAGE.url, width: OG_IMAGE.width, height: OG_IMAGE.height }
  };
  const graph: Array<Record<string, unknown>> = [business, website, page];

  if (route.slug) {
    const homeHead = routeHead(language, '');
    page.breadcrumb = {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: SITE_NAME, item: homeHead.canonical },
        { '@type': 'ListItem', position: 2, name: head.title.split(' | ')[0], item: head.canonical }
      ]
    };
  }
  if (route.slug === 'products') {
    graph.push({
      '@type': 'ItemList',
      '@id': `${head.canonical}#products`,
      name: 'LED display series',
      itemListElement: ledProducts.map((product, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: {
          '@type': 'Product',
          name: product.seriesName,
          description: product.description,
          category: `LED display · ${product.packagingTech}`
        }
      }))
    });
  }
  if (route.slug === 'maintenance') {
    graph.push({
      '@type': 'Service',
      '@id': `${head.canonical}#service`,
      name: 'LED screen maintenance and repair',
      serviceType: 'LED display repair',
      provider: { '@id': business['@id'] },
      areaServed: { '@type': 'City', name: 'Addis Ababa' }
    });
  }
  return { '@context': 'https://schema.org', '@graph': graph };
}

/** The <head> tags that differ per route; replaces the seo:start/seo:end block of index.html. */
export function renderSeoHead(language: Language, slug: string): string {
  const head = routeHead(language, slug);
  const title = escapeHtml(head.title);
  const description = escapeHtml(head.description);
  const lines = [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<link rel="canonical" href="${head.canonical}" />`,
    ...head.alternates.map(alt => `<link rel="alternate" hreflang="${alt.hreflang}" href="${alt.href}" />`),
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${SITE_NAME}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${head.canonical}" />`,
    `<meta property="og:image" content="${OG_IMAGE.url}" />`,
    `<meta property="og:image:width" content="${OG_IMAGE.width}" />`,
    `<meta property="og:image:height" content="${OG_IMAGE.height}" />`,
    `<meta property="og:image:alt" content="${SITE_NAME}: LED video wall" />`,
    `<meta property="og:locale" content="${head.ogLocale}" />`,
    ...SEO_LANGUAGES.filter(code => code !== language).map(code => `<meta property="og:locale:alternate" content="${OG_LOCALES[code]}" />`),
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${description}" />`,
    `<meta name="twitter:image" content="${OG_IMAGE.url}" />`,
    `<script type="application/ld+json">${jsonForScript(structuredData(language, slug))}</script>`
  ];
  return lines.map(line => `    ${line}`).join('\n');
}

export const SEO_BLOCK = /<!-- seo:start -->[\s\S]*?<!-- seo:end -->/;

/** index.html for one route: its language on <html> and its own head block. */
export function renderRouteHtml(html: string, language: Language, slug: string): string {
  if (!SEO_BLOCK.test(html)) throw new Error('index.html has no <!-- seo:start --> ... <!-- seo:end --> block');
  return html
    .replace(/<html lang="[^"]*"/, `<html lang="${language}"`)
    .replace(SEO_BLOCK, () => `<!-- seo:start -->\n${renderSeoHead(language, slug)}\n    <!-- seo:end -->`);
}

/** Every search page: the file the build writes and the language and route it shows. */
export function seoPages(): Array<{ fileName: string; language: Language; slug: string }> {
  return SEO_LANGUAGES.flatMap(language => SEO_ROUTES.map(route => {
    const path = routePath(language, route.slug);
    return { fileName: path === '/' ? 'index.html' : `${path.slice(1)}/index.html`, language, slug: route.slug };
  }));
}

/** sitemap.xml with every language version of every route, linked to each other with hreflang. */
export function sitemapXml(): string {
  const urls = seoPages().map(({ language, slug }) => {
    const head = routeHead(language, slug);
    const links = head.alternates
      .map(alt => `    <xhtml:link rel="alternate" hreflang="${alt.hreflang}" href="${alt.href}" />`)
      .join('\n');
    return `  <url>\n    <loc>${head.canonical}</loc>\n${links}\n  </url>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`;
}

/**
 * In the browser: keeps the address and the head in step with the language on screen. On a
 * search page (/products, /am/products, ...) the address follows the chosen language; unknown
 * addresses are left alone.
 */
export function syncPageToLanguage(language: Language): void {
  if (typeof window === 'undefined') return;
  const route = parseRoutePath(window.location.pathname);
  if (!route) return;
  const path = routePath(language, route.slug);
  if (path !== window.location.pathname) {
    window.history.replaceState(window.history.state, '', `${path}${window.location.search}${window.location.hash}`);
  }
  const head = routeHead(language, route.slug);
  document.title = head.title;
  const set = (selector: string, attribute: string, value: string) => document.querySelector(selector)?.setAttribute(attribute, value);
  set('meta[name="description"]', 'content', head.description);
  set('link[rel="canonical"]', 'href', head.canonical);
  set('meta[property="og:title"]', 'content', head.title);
  set('meta[property="og:description"]', 'content', head.description);
  set('meta[property="og:url"]', 'content', head.canonical);
  set('meta[property="og:locale"]', 'content', head.ogLocale);
}

interface ArticleSummary { id: string; title: string; excerpt: string; image?: string; author?: string; tags?: string[] }

/** Schema.org Blog data for the published articles shown on the page (added in the browser). */
export function blogStructuredData(posts: ArticleSummary[], imageUrl: (src: string) => string): Record<string, unknown> | null {
  if (!posts.length) return null;
  const blogUrl = `${SITE_URL}/blog`;
  return {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    '@id': `${blogUrl}#blog`,
    url: blogUrl,
    name: `${SITE_NAME} blog`,
    publisher: { '@id': `${SITE_URL}/#business` },
    blogPost: posts.slice(0, 20).map(post => ({
      '@type': 'BlogPosting',
      '@id': `${blogUrl}#${encodeURIComponent(post.id)}`,
      headline: post.title.slice(0, 110),
      description: post.excerpt,
      ...(post.image ? { image: new URL(imageUrl(post.image), SITE_URL).href } : {}),
      ...(post.tags?.length ? { keywords: post.tags.join(', ') } : {}),
      author: { '@type': 'Organization', name: SITE_NAME },
      publisher: { '@id': `${SITE_URL}/#business` },
      mainEntityOfPage: blogUrl
    }))
  };
}

/** Puts (or removes) one JSON-LD block in <head>, identified by id. */
export function setStructuredDataScript(id: string, data: Record<string, unknown> | null): void {
  if (typeof document === 'undefined') return;
  let script = document.getElementById(id);
  if (!data) {
    script?.remove();
    return;
  }
  if (!script) {
    script = document.createElement('script');
    script.id = id;
    script.setAttribute('type', 'application/ld+json');
    document.head.appendChild(script);
  }
  script.textContent = jsonForScript(data);
}
