import { describe, expect, it } from 'vitest';
import { isPublicContent, mergeCloudContent, storableContent } from '../lib/publishedSync';

const starter = { id: 'starter', published: false, title: 'original' };
const live = { id: 'live', published: true, verifiedForPublication: true, title: 'live' };
const draft = { id: 'draft', published: false, title: 'admin draft' };

describe('published content sync', () => {
  it('drops articles that were deleted or unpublished in Firestore', () => {
    expect(mergeCloudContent([], [live, starter], [starter])).toEqual([starter]);
    expect(mergeCloudContent([live], [draft, live, starter], [starter])).toEqual([live, starter]);
  });

  it('keeps a removed starter draft removed and prefers the Firestore copy', () => {
    expect(mergeCloudContent([live], [live], [starter])).toEqual([live]);
    const edited = { ...starter, title: 'edited' };
    expect(mergeCloudContent([edited], [starter], [starter])).toEqual([edited]);
  });

  it('never stores admin drafts in the browser', () => {
    expect(storableContent([live, draft, { ...starter, title: 'admin edit' }], [starter])).toEqual([live, starter]);
  });
});

describe('isPublicContent', () => {
  it('shows only published, verified items, and AI drafts only with search sources', () => {
    expect(isPublicContent({ published: true, verifiedForPublication: true })).toBe(true);
    expect(isPublicContent({ published: true, verifiedForPublication: false })).toBe(false);
    expect(isPublicContent({ published: false, verifiedForPublication: true })).toBe(false);
    expect(isPublicContent({ published: true, verifiedForPublication: true, automated: true })).toBe(false);
    expect(isPublicContent({ published: true, verifiedForPublication: true, automated: true, grounded: true })).toBe(true);
  });
});
