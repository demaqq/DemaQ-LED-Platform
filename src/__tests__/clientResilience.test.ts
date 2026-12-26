import { describe, expect, it } from 'vitest';
import { resolveImageSrc } from '../lib/imageAssets';
import { isChunkLoadError } from '../components/common/AppErrorBoundary';
import { clearPersonalData, readJson, safeStorage } from '../lib/safeStorage';
import { getExtensiveChatbotReply } from '../lib/chatbotEngine';

describe('resolveImageSrc', () => {
  it('maps stored asset paths to bundled URLs', () => {
    const resolved = resolveImageSrc('/src/assets/images/demaq_sanctuary_worship_1793720829466.webp');
    expect(resolved).not.toBe('/demaq-logo.png');
    expect(resolved).toContain('demaq_sanctuary_worship');
  });

  it('resolves legacy .jpg references to the converted .webp asset', () => {
    expect(resolveImageSrc('/src/assets/images/led_worship_sanctuary_real_1790853041095.jpg')).toContain('led_worship_sanctuary_real');
  });

  it('falls back to the logo for unknown or empty paths and passes through external URLs', () => {
    expect(resolveImageSrc('')).toBe('/demaq-logo.png');
    expect(resolveImageSrc('/src/assets/images/missing.webp')).toBe('/demaq-logo.png');
    expect(resolveImageSrc('https://example.com/a.png')).toBe('https://example.com/a.png');
  });
});

describe('safeStorage', () => {
  it('works without a browser localStorage and survives corrupt JSON', () => {
    safeStorage.setItem('demaq_test', '{not json');
    expect(safeStorage.getItem('demaq_test')).toBe('{not json');
    expect(readJson('demaq_test', { ok: true })).toEqual({ ok: true });
    safeStorage.removeItem('demaq_test');
    expect(safeStorage.getItem('demaq_test')).toBeNull();
  });

  it('clears the stored client profile on a data-deletion request', () => {
    safeStorage.setItem('demaq_client_profile_v1', '{"email":"a@b.c"}');
    safeStorage.setItem('demaq_theme', 'dark');
    clearPersonalData();
    expect(safeStorage.getItem('demaq_client_profile_v1')).toBeNull();
    expect(safeStorage.getItem('demaq_theme')).toBe('dark');
  });
});

describe('isChunkLoadError', () => {
  it('recognises stale-deploy chunk failures across browsers', () => {
    expect(isChunkLoadError(new TypeError('Failed to fetch dynamically imported module: /assets/x.js'))).toBe(true);
    expect(isChunkLoadError(new TypeError('Importing a module script failed.'))).toBe(true);
    expect(isChunkLoadError(new Error('Cannot read properties of undefined'))).toBe(false);
  });
});

describe('chatbot controller and playback topics', () => {
  it('answers controller questions without stock or certification claims', () => {
    const { reply } = getExtensiveChatbotReply('Which NovaStar controller do I need?', 'en');
    expect(reply).toContain('per-port load capacity');
    expect(reply).not.toMatch(/in[- ]stock|certified|guarantee/i);
  });

  it('answers playback questions in the requested language', () => {
    expect(getExtensiveChatbotReply('Can I play videos from a USB flash drive?', 'en').reply).toContain('asynchronous player');
    expect(getExtensiveChatbotReply('ቪዲዮ በፍላሽ ማጫወት ይቻላል?', 'am').reply).toContain('USB');
  });

  it('keeps routing existing topics as before', () => {
    expect(getExtensiveChatbotReply('What is the difference between GOB and COB?', 'en').reply).toContain('SMD describes');
    expect(getExtensiveChatbotReply('4 x 3 m screen', 'en').reply).toContain('12.00 m²');
  });
});

describe('withTimeout', () => {
  it('rejects a write that never settles and passes through one that does', async () => {
    const { withTimeout } = await import('../lib/withTimeout');
    await expect(withTimeout(new Promise(() => {}), 20, 'Quote request')).rejects.toThrow('Quote request timed out');
    await expect(withTimeout(Promise.resolve('ok'), 20)).resolves.toBe('ok');
  });
});
