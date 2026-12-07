import type { PublishedContent } from '../src/data/siteKnowledge';

/**
 * Reads published, verified blog posts and case studies from Firestore over its public REST API,
 * so the chat assistant can mention what the admin has published. Only documents the security
 * rules already expose to anonymous visitors are requested (published && verifiedForPublication).
 */

type FetchLike = (url: string, init?: { method?: string; headers?: Record<string, string>; body?: string; signal?: AbortSignal }) => Promise<{ ok: boolean; json(): Promise<unknown> }>;

interface FirestoreValue {
  stringValue?: string;
  booleanValue?: boolean;
  arrayValue?: { values?: FirestoreValue[] };
  mapValue?: { fields?: Record<string, FirestoreValue> };
}

const text = (value: FirestoreValue | undefined, max = 300) =>
  (value?.stringValue ?? '').replace(/\s+/g, ' ').trim().slice(0, max);

const query = (collectionId: string) => ({
  structuredQuery: {
    from: [{ collectionId }],
    where: {
      compositeFilter: {
        op: 'AND',
        filters: ['published', 'verifiedForPublication'].map(field => ({
          fieldFilter: { field: { fieldPath: field }, op: 'EQUAL', value: { booleanValue: true } }
        }))
      }
    },
    limit: 30
  }
});

async function runQuery(fetchImpl: FetchLike, url: string, collectionId: string) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 5_000);
  try {
    const res = await fetchImpl(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(query(collectionId)),
      signal: controller.signal
    });
    if (!res.ok) return [];
    const rows = await res.json();
    return Array.isArray(rows)
      ? rows.map(row => (row as { document?: { fields?: Record<string, FirestoreValue> } }).document?.fields).filter((f): f is Record<string, FirestoreValue> => Boolean(f))
      : [];
  } finally {
    clearTimeout(timer);
  }
}

export async function fetchPublishedContent(projectId: string, databaseId: string, fetchImpl: FetchLike): Promise<PublishedContent> {
  const url = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(projectId)}/databases/${encodeURIComponent(databaseId || '(default)')}/documents:runQuery`;
  const [blogs, cases] = await Promise.all([runQuery(fetchImpl, url, 'blogs'), runQuery(fetchImpl, url, 'caseStudies')]);
  return {
    blogs: blogs.map(f => ({ title: text(f.title, 200), excerpt: text(f.excerpt, 300), category: text(f.category, 60), date: text(f.date, 40) })).filter(b => b.title),
    caseStudies: cases.map(f => ({
      projectName: text(f.projectName, 200),
      client: text(f.client, 120),
      location: text(f.location, 120),
      pitch: text(f.pitch, 40),
      screenDimensions: text(f.screenDimensions, 60),
      summary: text(f.solution, 300)
    })).filter(c => c.projectName)
  };
}

/** Caches the published content for `ttlMs`; failures keep the last good copy (or empty lists). */
export function createPublishedContentCache(load: () => Promise<PublishedContent>, ttlMs = 10 * 60 * 1000, now = () => Date.now()) {
  let cached: PublishedContent = { blogs: [], caseStudies: [] };
  let fetchedAt = -Infinity;
  let inflight: Promise<PublishedContent> | null = null;
  return {
    async get(): Promise<PublishedContent> {
      if (now() - fetchedAt < ttlMs) return cached;
      inflight ??= load()
        .then(result => { cached = result; fetchedAt = now(); return result; })
        .catch(() => { fetchedAt = now(); return cached; })
        .finally(() => { inflight = null; });
      return inflight;
    },
    /** Forget the cached copy, e.g. right after an admin publishes. */
    invalidate() { fetchedAt = -Infinity; }
  };
}
