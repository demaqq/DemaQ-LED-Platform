import { useApp } from '../context/AppContext';
import type { Language } from './translations';

type Leaf = string | readonly string[];
export type DictionaryShape = { readonly [key: string]: Leaf | DictionaryShape };
type Widen<T> = T extends string ? string : T extends readonly string[] ? readonly string[] : { readonly [K in keyof T]: Widen<T[K]> };

/**
 * A section's UI text: English is the source of truth; every other language must provide the same
 * keys (enforced by src/__tests__/translations.test.ts). Brand and model names stay in Latin script.
 */
export type SectionDictionary<T extends DictionaryShape> = { en: T } & { [L in Exclude<Language, 'en'>]: Widen<T> };

export function defineSectionText<T extends DictionaryShape>(dictionary: SectionDictionary<T>): SectionDictionary<T> {
  return dictionary;
}

function merge<T>(base: T, override: unknown): T {
  if (override === undefined || override === null) return base;
  if (typeof base === 'string' || Array.isArray(base)) {
    return (typeof override === typeof base || Array.isArray(override) ? override : base) as T;
  }
  const out: Record<string, unknown> = { ...(base as Record<string, unknown>) };
  for (const key of Object.keys(out)) {
    out[key] = merge(out[key], (override as Record<string, unknown>)[key]);
  }
  return out as T;
}

const cache = new WeakMap<object, Partial<Record<Language, unknown>>>();

/** Text for `language`, falling back to English for any key a translation lacks. */
export function resolveSectionText<T extends DictionaryShape>(dictionary: SectionDictionary<T>, language: Language): T {
  let perLanguage = cache.get(dictionary);
  if (!perLanguage) cache.set(dictionary, (perLanguage = {}));
  if (!perLanguage[language]) {
    perLanguage[language] = language === 'en' ? dictionary.en : merge(dictionary.en, dictionary[language]);
  }
  return perLanguage[language] as T;
}

export function useSectionText<T extends DictionaryShape>(dictionary: SectionDictionary<T>): T {
  const { language } = useApp();
  return resolveSectionText(dictionary, language);
}

/** Replaces {name} placeholders. */
export function fill(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => (key in values ? String(values[key]) : match));
}
