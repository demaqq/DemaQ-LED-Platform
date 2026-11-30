export const SUPPORTED_LANGUAGES = ['en', 'am', 'om', 'ti', 'so'] as const;
export type SupportedLanguage = typeof SUPPORTED_LANGUAGES[number];

export function toLanguage(value: unknown, fallback: SupportedLanguage = 'en'): SupportedLanguage {
  return typeof value === 'string' && (SUPPORTED_LANGUAGES as readonly string[]).includes(value)
    ? value as SupportedLanguage
    : fallback;
}

/** Parses a finite number and clamps it into [min, max]; returns the fallback for anything unusable. */
export function clampNumber(value: unknown, min: number, max: number, fallback: number): number {
  const parsed = typeof value === 'number' ? value : typeof value === 'string' ? Number.parseFloat(value) : Number.NaN;
  if (!Number.isFinite(parsed)) return fallback;
  return Math.min(max, Math.max(min, parsed));
}

/** Trims a string, strips control characters and caps its length. Non-strings become ''. */
export function cleanText(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  // eslint-disable-next-line no-control-regex
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, maxLength);
}

export function pickEnum<T extends string>(value: unknown, allowed: readonly T[], fallback: T): T {
  return typeof value === 'string' && (allowed as readonly string[]).includes(value) ? value as T : fallback;
}

export interface ChatHistoryItem {
  sender: 'user' | 'bot';
  text: string;
}

export function sanitizeHistory(value: unknown, maxItems = 4, maxLength = 1000): ChatHistoryItem[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((item): item is { sender?: unknown; text?: unknown } => typeof item === 'object' && item !== null)
    .map(item => ({ sender: item.sender === 'user' ? 'user' as const : 'bot' as const, text: cleanText(item.text, maxLength) }))
    .filter(item => item.text.length > 0)
    .slice(-maxItems);
}

/** Extracts the first JSON object from model text, tolerating code fences or surrounding commentary. */
export function extractJsonObject(raw: string): unknown {
  const cleaned = raw.replace(/```(?:json)?/gi, '').trim();
  try {
    return JSON.parse(cleaned);
  } catch {
    const match = cleaned.match(/\{[\s\S]*\}/);
    if (!match) throw new Error('No JSON object found in model response.');
    return JSON.parse(match[0]);
  }
}
