interface ContentItem {
  id: string;
  published?: boolean;
  verifiedForPublication?: boolean;
  automated?: boolean;
  grounded?: boolean;
}

/** What visitors may see: published, verified by an admin and, for AI drafts, backed by search sources. */
export const isPublicContent = (item: Omit<ContentItem, 'id'>): boolean =>
  item.published === true && item.verifiedForPublication === true && (!item.automated || item.grounded === true);

/**
 * Firestore holds the full list, so an article missing from it was deleted or unpublished and must go.
 * Only the built-in (unpublished) starter drafts live outside Firestore; ones the admin removed stay removed.
 */
export function mergeCloudContent<T extends ContentItem>(cloud: T[], previous: T[], starters: readonly T[]): T[] {
  const cloudIds = new Set(cloud.map(item => item.id));
  const previousIds = new Set(previous.map(item => item.id));
  return [...cloud, ...starters.filter(item => previousIds.has(item.id) && !cloudIds.has(item.id))];
}

/** What may be kept in this browser: public articles and the untouched starter drafts, never an admin's own drafts. */
export function storableContent<T extends ContentItem>(items: T[], starters: readonly T[]): T[] {
  return items.flatMap(item => {
    if (isPublicContent(item)) return [item];
    const starter = starters.find(entry => entry.id === item.id);
    return starter ? [starter] : [];
  });
}
