import { db, doc, setDoc } from '../lib/firebase';
import { BlogPost, LEDCaseStudy } from '../types';
import { fetchAdminApi } from './adminApi';
import { safeStorage } from '../lib/safeStorage';

export interface SyncResult {
  success: boolean;
  timestamp: string;
  source: string;
  blogsCount: number;
  casesCount: number;
  message: string;
  error?: string;
}

/**
 * Actively queries external market trend APIs via backend search grounding
 * and synchronizes live articles and benchmark case studies into Firestore.
 */
export async function syncMarketTrendsToFirestore(language = 'en'): Promise<SyncResult> {
  try {
    const response = await fetchAdminApi('/api/sync-realtime-feed', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ language })
    });

    if (!response.ok) {
      throw new Error(`Sync API responded with status ${response.status}`);
    }

    const data = await response.json();

    if (!data.success) {
      throw new Error(data.error || 'Sync returned unsuccessful status');
    }

    const blogs: BlogPost[] = data.blogs || [];
    const caseStudies: LEDCaseStudy[] = data.caseStudies || [];

    for (const blog of blogs) {
      await setDoc(doc(db, 'blogs', blog.id), {
        ...blog,
        published: false,
        lastSyncedAt: new Date().toISOString(),
        syncedFrom: data.source || 'external_api'
      }, { merge: true });
    }

    for (const cs of caseStudies) {
      await setDoc(doc(db, 'caseStudies', cs.id), {
        ...cs,
        published: false,
        lastSyncedAt: new Date().toISOString(),
        syncedFrom: data.source || 'external_api'
      }, { merge: true });
    }

    await setDoc(doc(db, 'system_sync', 'market_trends'), {
      lastSyncTime: data.timestamp || new Date().toISOString(),
      status: 'drafts_saved',
      source: data.source || 'external_api_google_grounded',
      blogsCount: blogs.length,
      caseStudiesCount: caseStudies.length,
      updatedAt: new Date().toISOString()
    }, { merge: true });

    // Persist last sync time locally for fast UI render
    safeStorage.setItem('demaq_last_market_sync', new Date().toISOString());

    return {
      success: true,
      timestamp: data.timestamp || new Date().toISOString(),
      source: data.source || 'external_api_google_grounded',
      blogsCount: blogs.length,
      casesCount: caseStudies.length,
      message: `Saved ${blogs.length} article draft(s) and ${caseStudies.length} case-study draft(s) in Firestore for review.`
    };
  } catch (err: any) {
    console.error('[Firestore Sync Service Error]:', err);
    return {
      success: false,
      timestamp: new Date().toISOString(),
      source: 'fallback',
      blogsCount: 0,
      casesCount: 0,
      message: 'Failed to synchronize with external API',
      error: err?.message || String(err)
    };
  }
}
