import { describe, expect, it } from 'vitest';
import { translations } from '../i18n/translations';
import { fill, resolveSectionText } from '../i18n/sectionText';

const sections = import.meta.glob<Record<string, unknown>>('../i18n/sections/*.ts', { eager: true });
const LANGUAGES = ['en', 'am', 'om', 'ti', 'so'] as const;

type Tree = Record<string, unknown>;
const leaves = (tree: unknown, prefix = ''): Array<[string, unknown]> =>
  tree && typeof tree === 'object' && !Array.isArray(tree)
    ? Object.entries(tree as Tree).flatMap(([key, value]) => leaves(value, prefix ? `${prefix}.${key}` : key))
    : [[prefix, tree]];
const placeholders = (value: unknown) =>
  [...String(Array.isArray(value) ? value.join(' ') : value).matchAll(/\{(\w+)\}/g)].map(m => m[1]).sort();

const dictionaries = Object.entries(sections).flatMap(([file, mod]) =>
  Object.entries(mod)
    .filter(([, value]) => value && typeof value === 'object' && 'en' in (value as object))
    .map(([name, value]) => [`${file.split('/').pop()}:${name}`, value as Record<string, Tree>] as const)
);

describe('section dictionaries', () => {
  it('exist', () => {
    expect(dictionaries.length).toBeGreaterThan(0);
  });

  for (const [name, dictionary] of dictionaries) {
    describe(name, () => {
      const english = leaves(dictionary.en);
      for (const language of LANGUAGES.filter(l => l !== 'en')) {
        it(`${language} translates every key with the same placeholders`, () => {
          const translated = new Map(leaves(dictionary[language]));
          for (const [key, value] of english) {
            const local = translated.get(key);
            expect(local, `${name} ${language}.${key} is missing`).toBeDefined();
            expect(String(local).trim(), `${name} ${language}.${key} is empty`).not.toBe('');
            if (Array.isArray(value)) {
              expect(Array.isArray(local) && local.length, `${name} ${language}.${key} list length`).toBe(value.length);
            }
            expect(placeholders(local), `${name} ${language}.${key} placeholders`).toEqual(placeholders(value));
          }
          const extra = [...translated.keys()].filter(key => !english.some(([k]) => k === key));
          expect(extra, `${name} ${language} has keys English lacks`).toEqual([]);
        });
      }
    });
  }
});

describe('translation helpers', () => {
  it('falls back to English per key and fills placeholders', () => {
    const dictionary = { en: { a: 'A {n}', b: 'B' }, am: { a: 'ኤ {n}' }, om: {}, ti: {}, so: {} } as never;
    expect(resolveSectionText(dictionary, 'am')).toEqual({ a: 'ኤ {n}', b: 'B' });
    expect(fill('A {n}', { n: 3 })).toBe('A 3');
  });

  it('keeps the base dictionary complete for every language', () => {
    const english = leaves(translations.en).map(([key]) => key);
    for (const language of LANGUAGES) {
      const keys = new Set(leaves(translations[language]).map(([key]) => key));
      expect(english.filter(key => !keys.has(key)), language).toEqual([]);
    }
  });
});
