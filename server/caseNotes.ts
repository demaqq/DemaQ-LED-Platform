import { cleanText } from './validation';

/**
 * Turns an administrator's free-form project notes into case-study editor fields.
 * The model may only restructure what the notes say; anything not stated stays blank,
 * and any field carrying a number that does not appear in the notes is dropped.
 */
export const CASE_NOTE_FIELDS = ['projectName', 'client', 'location', 'category', 'pitch', 'packaging', 'screenDimensions', 'resolution', 'challenge', 'solution'] as const;
export type CaseNoteField = typeof CASE_NOTE_FIELDS[number];

export interface CaseNotesDraft extends Record<CaseNoteField, string> {
  metrics: Array<{ label: string; value: string }>;
  technologies: string[];
  missing: string[];
}

export const caseNotesPrompt = (notes: string) => `Restructure the administrator's project notes below into a JSON object with these string fields:
${CASE_NOTE_FIELDS.join(', ')}; plus "metrics" (array of {"label","value"}, at most 2) and "technologies" (array of short strings).

Rules:
- Use ONLY facts written in the notes. Never invent clients, places, sizes, numbers, dates, results or quotes.
- If a field is not stated in the notes, return an empty string (or an empty array).
- "challenge" and "solution" may be rewritten as 1–3 clear professional sentences, but must not add facts.
- "category" is one of: Worship, Corporate, Retail, Outdoor, Events, Control Room, Education, Hospitality, Government, Other — only if the notes make it clear.
- Write in English. Output only the JSON object.

Notes:
"""
${notes}
"""`;

const numbersIn = (text: string) => (text.match(/\d+(?:[.,]\d+)?/g) ?? []).map(n => n.replace(',', '.'));

/** A value is supported when every number in it also appears in the notes. */
const supported = (value: string, noteNumbers: Set<string>) => numbersIn(value).every(n => noteNumbers.has(n));

export function normalizeCaseNotesDraft(raw: unknown, notes: string): CaseNotesDraft {
  const source = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
  const noteNumbers = new Set(numbersIn(notes));
  const keep = (value: unknown, max: number) => {
    const text = cleanText(value, max);
    return text && supported(text, noteNumbers) ? text : '';
  };

  const fields = Object.fromEntries(CASE_NOTE_FIELDS.map(field =>
    [field, keep(source[field], field === 'challenge' || field === 'solution' ? 2000 : 200)])) as Record<CaseNoteField, string>;

  const metrics = (Array.isArray(source.metrics) ? source.metrics : [])
    .map(m => (m && typeof m === 'object' ? m as Record<string, unknown> : {}))
    .map(m => ({ label: keep(m.label, 80), value: keep(m.value, 80) }))
    // A metric must carry a number from the notes; otherwise it is an invented result.
    .filter(m => m.label && m.value && numbersIn(m.value).length > 0)
    .slice(0, 2);

  const technologies = (Array.isArray(source.technologies) ? source.technologies : [])
    .map(t => keep(t, 60)).filter(Boolean).slice(0, 8);

  const missing: string[] = CASE_NOTE_FIELDS.filter(field => !fields[field]);
  if (metrics.length < 2) missing.push('metrics');
  return { ...fields, metrics, technologies, missing };
}
