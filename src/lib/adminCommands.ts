import type { BlogCategory } from '../types';

/**
 * Parses the admin command bar. Commands only ever create drafts or open editors;
 * publishing stays a manual step (tick "verified" and save).
 *
 *   blog: thermal design of GOB modules        → AI-researched article draft
 *   write a buyer guide about P10 signs         → same, category picked from the wording
 *   case study: Bole church, 6 x 3 m P2.5, ...  → case-study editor filled from the notes
 *   new blog / new case study                   → empty editors
 *   open rfqs | blogs | case studies | ...      → switch tab
 */
export type AdminTab = 'overview' | 'rfqs' | 'blogs' | 'case_studies' | 'automation' | 'alerts' | 'maintenance' | 'settings';

export type AdminCommand =
  | { kind: 'blog'; topic: string; category: BlogCategory }
  | { kind: 'case'; notes: string }
  | { kind: 'new-blog' }
  | { kind: 'new-case' }
  | { kind: 'open'; tab: AdminTab }
  | { kind: 'help'; reason?: string };

const CASE_WORDS = /^(?:\/case|case[\s-]?study|case|project)\b\s*(?:about|for|from|on)?\s*[:\-–]?\s*/i;
const BLOG_NOUN = /^(?:\/blog|blog(?:\s+post)?|article)\b\s*(?:about|on)?\s*[:\-–]?\s*/i;
const BLOG_VERB = /^(?:write|draft|generate|create|post)\b[^:]*?(?:\b(?:about|on)\b|:|–|-)\s*/i;

const TABS: Array<[RegExp, AdminTab]> = [
  [/overview|dashboard|home/i, 'overview'],
  [/rfq|quote|inquir|lead/i, 'rfqs'],
  [/case/i, 'case_studies'],
  [/blog|article|post/i, 'blogs'],
  [/automat/i, 'automation'],
  [/alert/i, 'alerts'],
  [/mainten|service|ticket/i, 'maintenance'],
  [/setting|stock|config/i, 'settings']
];

export function blogCategoryFor(text: string): BlogCategory {
  if (/buyer|buying|guide|how to choose|choosing|checklist|cost|budget/i.test(text)) return 'Buyer Guide';
  if (/news|trend|market|price index|this year|20\d\d/i.test(text)) return 'Industry News';
  if (/project|installation|install(ed)? at|case/i.test(text)) return 'Projects';
  return 'Technical';
}

export function parseAdminCommand(input: string): AdminCommand {
  const text = input.trim().replace(/\s+/g, ' ');
  if (!text || /^(help|\?|commands)$/i.test(text)) return { kind: 'help' };

  if (/^(new|add|create)\s+(blank\s+)?(blog|article|post)$/i.test(text)) return { kind: 'new-blog' };
  if (/^(new|add|create)\s+(blank\s+)?(case[\s-]?study|case|project)$/i.test(text)) return { kind: 'new-case' };

  const open = text.match(/^(?:open|go to|show)\s+(.+)$/i);
  if (open) {
    const tab = TABS.find(([pattern]) => pattern.test(open[1]))?.[1];
    return tab ? { kind: 'open', tab } : { kind: 'help', reason: `Unknown section “${open[1]}”.` };
  }

  // "write a case study from these notes: …" counts as a case study, not a blog.
  const caseInline = text.match(/^(?:write|draft|create|generate|make)\s+(?:a\s+)?(?:new\s+)?case[\s-]?study\b[^:]*:\s*(.+)$/i);
  const caseBody = caseInline?.[1] ?? (CASE_WORDS.test(text) ? text.replace(CASE_WORDS, '') : null);
  if (caseBody !== null) {
    const notes = caseBody.trim();
    return notes.length >= 15
      ? { kind: 'case', notes }
      : { kind: 'help', reason: 'Add the project notes after “case study:” (client, place, size, pitch, what was done).' };
  }

  const blogPrefix = [BLOG_NOUN, BLOG_VERB].find(pattern => pattern.test(text));
  if (blogPrefix) {
    const topic = text.replace(blogPrefix, '').trim();
    if (topic.length < 5) return { kind: 'help', reason: 'Add the article topic after “blog:”.' };
    if (topic.length > 240) return { kind: 'help', reason: 'Keep the article topic under 240 characters.' };
    return { kind: 'blog', topic, category: blogCategoryFor(text) };
  }

  return { kind: 'help', reason: 'Start with “blog:”, “case study:”, “new blog”, “new case study” or “open …”.' };
}
