import { describe, expect, it } from 'vitest';
import { getExtensiveChatbotReply } from '../lib/chatbotEngine';
import { catalogFactSheet } from '../data/ledModules';

describe('chatbot answers from the module catalog', () => {
  it('lists the modules for a pitch with stock and links the Module Guide', () => {
    const { reply, chips } = getExtensiveChatbotReply('Tell me about P2.5', 'en');
    expect(reply).toContain('P2.5 SMD indoor');
    expect(reply).toContain('P2.5 GOB indoor');
    expect(reply).toContain('usually in stock in Addis');
    expect(chips[0]).toMatchObject({ actionType: 'navigate', target: 'module-guide' });
  });

  it('keeps outdoor pitches apart and refuses pitches finer than P1.2', () => {
    expect(getExtensiveChatbotReply('P10 for a billboard', 'en').reply).toContain('P10 SMD outdoor');
    expect(getExtensiveChatbotReply('Do you have P0.9?', 'en').reply).toContain('finer than P1.2');
  });

  it('recommends pitches for a viewing distance', () => {
    const { reply } = getExtensiveChatbotReply('Our viewers sit 6 m away', 'en');
    expect(reply).toContain('P2.5');
    expect(reply).not.toContain('P1.2 ');
  });

  it('still treats dimensions with a pitch as a wall calculation', () => {
    expect(getExtensiveChatbotReply('4m x 3m P2.5 screen', 'en').reply).toContain('12.00 m²');
  });

  it('gives the assistant a fact sheet covering every pitch class without sub-P1.2 modules', () => {
    const sheet = catalogFactSheet();
    for (const code of ['P1.25', 'P1.54', 'P1.86', 'P2.5', 'P3.08', 'P4', 'P5', 'P6.67', 'P8', 'P10']) expect(sheet).toContain(`- ${code} `);
    expect(sheet).not.toMatch(/- P0\./);
  });
  it('names the pitches it lists and narrows to rental modules when asked', () => {
    const { reply } = getExtensiveChatbotReply('Do you have P3.91 rental in stock?', 'en');
    expect(reply.split('\n')[0]).toContain('P3.91');
    expect(reply).not.toMatch(/Our P4 modules/);
    expect(reply).not.toContain('P4 SMD indoor');
    expect(reply).toContain('P3.91 SMD indoor rental');
  });

  it('adds how pricing works to a price question about a pitch, without a figure', () => {
    const { reply } = getExtensiveChatbotReply('What is the price of P2.5 indoor?', 'en');
    expect(reply).toContain('P2.5 SMD indoor');
    expect(reply).toContain('quotation');
    expect(reply).not.toMatch(/(?:ETB|USD|\$)\s?\d/);
  });
});

describe('buildingBlockMm', () => {
  it('returns a size for every module, including frame-built sign modules', async () => {
    const { LED_MODULES, buildingBlockMm } = await import('../data/ledModules');
    for (const spec of LED_MODULES) {
      const block = buildingBlockMm(spec);
      expect(block.widthMm, spec.id).toBeGreaterThan(0);
      expect(block.heightMm, spec.id).toBeGreaterThan(0);
      expect(block.isCabinet, spec.id).toBe(spec.cabinets.length > 0);
    }
  });
});
