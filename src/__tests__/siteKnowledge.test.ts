import { describe, expect, it } from 'vitest';
import { siteKnowledgeSheet, WEBSITE_TOOLS } from '../data/siteKnowledge';
import { getExtensiveChatbotReply } from '../lib/chatbotEngine';
import { createPublishedContentCache, fetchPublishedContent } from '../../server/publishedContent';
import { buildChatSystemInstruction } from '../../server/prompts';

describe('site knowledge', () => {
  it('covers contact details, buying steps, products and every website tool', () => {
    const sheet = siteKnowledgeSheet();
    expect(sheet).toContain('+251 942 992 799');
    expect(sheet).toContain('contact@demaqdigital.com');
    expect(sheet).toContain('How buying works');
    expect(sheet).toContain('DEMAQ Shield-GOB Commercial Series');
    for (const tool of WEBSITE_TOOLS) expect(sheet).toContain(`#${tool.id}`);
    expect(sheet).toContain('Never describe a completed DemaQ project');
    expect(sheet).not.toMatch(/5-Year|ISO 9001/); // unverified warranty/certification claims stay out
  });

  it('lists published posts and case studies when supplied', () => {
    const sheet = buildChatSystemInstruction({
      blogs: [{ title: 'Choosing P10 sign modules', excerpt: 'Single, dual or full colour' }],
      caseStudies: [{ projectName: 'Bole church wall', location: 'Addis Ababa', pitch: 'P2.5' }]
    });
    expect(sheet).toContain('"Choosing P10 sign modules"');
    expect(sheet).toContain('Bole church wall');
    expect(sheet).toContain('Published, verified case studies');
  });
});

describe('offline business answers', () => {
  it('answers contact questions in English and Amharic', () => {
    expect(getExtensiveChatbotReply('What is your phone number and address?', 'en').reply).toContain('+251 942 992 799');
    expect(getExtensiveChatbotReply('አድራሻችሁ የት ነው?', 'am').reply).toContain('contact@demaqdigital.com');
  });

  it('lists products, website tools and published content', () => {
    expect(getExtensiveChatbotReply('What products do you sell?', 'en').reply).toContain('DEMAQ Nova-Pitch');
    expect(getExtensiveChatbotReply('What services and tools does the website have?', 'en').reply).toContain('Wall Calculator');
    const published = { blogs: [{ title: 'Power planning guide' }], caseStudies: [{ projectName: 'Hawassa stadium screen', location: 'Hawassa' }] };
    expect(getExtensiveChatbotReply('Show me your blog articles', 'en', published).reply).toContain('Power planning guide');
    expect(getExtensiveChatbotReply('Can I see your past projects?', 'en', published).reply).toContain('Hawassa stadium screen');
    expect(getExtensiveChatbotReply('Can I see your past projects?', 'en').reply).toContain('design concepts');
  });

  it('still routes wall sizes to the calculation engine', () => {
    expect(getExtensiveChatbotReply('my project is 4m x 3m P2.5', 'en').reply).toContain('Player sizing');
  });
});

describe('published content from Firestore', () => {
  it('reads published blog and case-study fields from the REST response', async () => {
    const calls: string[] = [];
    const fake = async (_url: string, init?: { body?: string }) => {
      const body = JSON.parse(init?.body ?? '{}');
      const id = body.structuredQuery.from[0].collectionId;
      calls.push(id);
      const doc = id === 'blogs'
        ? { title: { stringValue: 'Guide A' }, excerpt: { stringValue: 'Short' } }
        : { projectName: { stringValue: 'Project B' }, location: { stringValue: 'Adama' }, solution: { stringValue: 'P3 GOB wall' } };
      return { ok: true, json: async () => [{ document: { fields: doc } }, { readTime: 'x' }] };
    };
    const content = await fetchPublishedContent('proj', 'db', fake);
    expect(calls.sort()).toEqual(['blogs', 'caseStudies']);
    expect(content.blogs[0].title).toBe('Guide A');
    expect(content.caseStudies[0]).toMatchObject({ projectName: 'Project B', location: 'Adama', summary: 'P3 GOB wall' });
  });

  it('caches results and keeps the last good copy on failure', async () => {
    let t = 0;
    let n = 0;
    const cache = createPublishedContentCache(async () => {
      n++;
      if (n === 2) throw new Error('offline');
      return { blogs: [{ title: `v${n}` }], caseStudies: [] };
    }, 1000, () => t);
    expect((await cache.get()).blogs[0].title).toBe('v1');
    expect((await cache.get()).blogs[0].title).toBe('v1');
    t = 2000;
    expect((await cache.get()).blogs[0].title).toBe('v1'); // load failed, last good copy kept
    expect(n).toBe(2);
  });
});
