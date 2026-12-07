import { describe, expect, it } from 'vitest';
import { LED_PLAYERS, PLAYER_BRANDS, ethernetPortsNeeded, playerAreaM2, playerFits, playerSummaryEnglish, recommendPlayers } from '../data/ledPlayers';
import { LED_MODULES, grayscaleBits, grayscaleLabel, isSignModule, moduleById, refreshLabel } from '../data/ledModules';
import { getExtensiveChatbotReply } from '../lib/chatbotEngine';

const byId = (id: string) => {
  const p = LED_PLAYERS.find(x => x.id === id);
  if (!p) throw new Error(id);
  return p;
};
const model = (recs: ReturnType<typeof recommendPlayers>, brand: string, role = 'media') => recs.find(r => r.brand === brand && r.role === role)?.player?.model;

describe('player sizing', () => {
  it('has unique ids and positive capacities', () => {
    expect(new Set(LED_PLAYERS.map(p => p.id)).size).toBe(LED_PLAYERS.length);
    for (const p of LED_PLAYERS) expect(p.capacityPx, p.id).toBeGreaterThan(0);
  });

  it('respects capacity and maximum width', () => {
    expect(playerFits(byId('novastar-tb30'), 1000, 600)).toBe(true);
    expect(playerFits(byId('novastar-tb30'), 1000, 700)).toBe(false);
    expect(playerFits(byId('novastar-tb10-plus'), 2560, 200)).toBe(false); // width over 2048
  });

  it('picks the smallest unit per brand that fits', () => {
    // 1600 × 720 = 1.15M px
    const recs = recommendPlayers(1600, 720);
    expect(model(recs, 'NovaStar')).toBe('Taurus TB40');
    expect(model(recs, 'Huidu')).toBe('HD-A5L');
    expect(model(recs, 'Colorlight')).toBe('A100');
    expect(model(recs, 'NovaStar', 'controller')).toBe('MCTRL300');
    expect(model(recs, 'Colorlight', 'controller')).toBe('S2');
    expect(model(recs, 'Linsn', 'controller')).toBe('TS802D');
    expect(ethernetPortsNeeded(1600, 720)).toBe(2);
    // 2.5M px needs a processor
    expect(model(recommendPlayers(2048, 1200), 'NovaStar', 'controller')).toBe('VX400');
  });

  it('covers all four controller brands', () => {
    expect(PLAYER_BRANDS).toEqual(['NovaStar', 'Huidu', 'Colorlight', 'Linsn']);
    for (const brand of PLAYER_BRANDS) expect(LED_PLAYERS.some(p => p.brand === brand), brand).toBe(true);
  });

  it('picks compact cards for a small full-colour P10 sign', () => {
    // 3.2 m × 0.96 m of P10 = 320 × 96 px
    const recs = recommendPlayers(320, 96, 'full');
    expect(model(recs, 'Huidu')).toBe('HD-C08L');
    expect(model(recs, 'Colorlight')).toBe('C1');
    expect(model(recs, 'NovaStar')).toBe('Taurus TB1');
    expect(recs.some(r => r.role === 'sign')).toBe(false);
  });

  it('lists the Huidu C16H with its official direct-drive and cascaded capacity', () => {
    const c16h = byId('huidu-c16h');
    expect(c16h.capacityPx).toBe(650_000);
    expect(c16h.note).toContain('260,000 px');
    expect(playerFits(c16h, 8192, 64)).toBe(true);
    expect(playerFits(byId('huidu-c08l'), 2560, 64)).toBe(false); // C08L max width 2048
    expect(getExtensiveChatbotReply('single colour sign', 'en').reply).toContain('HD-C16H');
  });

  it('uses HUB12 sign cards for single and dual colour, halving the dual-colour width', () => {
    const mono = recommendPlayers(512, 32, 'mono');
    expect(mono.every(r => r.role === 'sign')).toBe(true);
    expect(model(mono, 'Huidu', 'sign')).toBe('HD-W60');
    expect(model(recommendPlayers(512, 32, 'dual'), 'Huidu', 'sign')).toBe('HD-W63');
    expect(playerFits(byId('huidu-w63'), 1024, 128, 'mono')).toBe(true);
    expect(playerFits(byId('huidu-w63'), 1024, 128, 'dual')).toBe(false);
    expect(playerFits(byId('novastar-tb1'), 320, 32, 'mono')).toBe(false); // video players do not drive HUB12 signs
    expect(playerSummaryEnglish(512, 32, 'mono')).toBe('Sign card: Huidu HD-W60 (single colour up to 512 × 32 px)');
    expect(playerSummaryEnglish(1024, 160, 'mono')).toContain('Exceeds a single sign card');
    expect(playerAreaM2(byId('huidu-w63'), 10, 'dual')).toBe(6.6);
  });

  it('reports when a wall exceeds every unit', () => {
    const recs = recommendPlayers(5000, 3000); // 15M px
    expect(recs.every(r => !r.player)).toBe(true);
    expect(playerSummaryEnglish(5000, 3000)).toContain('multiple processors');
  });

  it('converts capacity to screen area at a pitch', () => {
    expect(playerAreaM2(byId('novastar-tb30'), 2.5)).toBe(4.1);
    expect(playerAreaM2(byId('novastar-vx1000'), 10)).toBe(650);
  });
});

describe('grayscale', () => {
  it('follows the refresh tier', () => {
    expect(grayscaleBits({ refreshHz: [1920, 3840] })).toEqual([13, 16]);
    expect(grayscaleBits({ refreshHz: [3840, 7680] })).toEqual([14, 16]);
    expect(grayscaleLabel({ refreshHz: [7680] })).toBe('16 bit');
    for (const spec of LED_MODULES) {
      const [lo, hi] = grayscaleBits(spec);
      expect(lo, spec.id).toBeLessThanOrEqual(hi);
    }
  });
});

describe('P10 colour sign modules', () => {
  it('offers single, dual and full-colour P10 sign modules on the 320 × 160 mm format', () => {
    const signs = LED_MODULES.filter(isSignModule);
    expect(signs.map(s => s.colour).sort()).toEqual(['dual', 'full', 'mono']);
    for (const spec of signs) {
      expect(spec.pitchClass).toBe('P10');
      expect(spec.module).toEqual({ widthMm: 320, heightMm: 160, pixelsW: 32, pixelsH: 16 });
      expect(spec.scan).toBe('1/4');
    }
    expect(moduleById('p10-sign-rgb')?.hub).toBe('HUB75');
    expect(moduleById('p10-sign-red')?.hub).toBe('HUB12');
  });

  it('labels on/off drive for single and dual colour', () => {
    const red = moduleById('p10-sign-red')!;
    expect(grayscaleLabel(red)).toBe('On/off (no grayscale)');
    expect(refreshLabel(red)).toBe('Set by the sign card');
    expect(refreshLabel(moduleById('p10-sign-rgb')!)).toBe('1,920 Hz');
  });

  it('answers single and dual-colour questions with modules and sign cards', () => {
    const { reply } = getExtensiveChatbotReply('Do you have single color red scrolling signs?', 'en');
    expect(reply).toContain('Single colour (red)');
    expect(reply).toContain('Dual colour');
    expect(reply).toContain('HD-W60');
    expect(reply).toContain('HD-C08L');
    const am = getExtensiveChatbotReply('ባለ ሁለት ቀለም ሰሌዳ', 'am').reply;
    expect(am).toContain('HUB12');
  });
});

describe('chatbot player sizing', () => {
  it('adds a player recommendation to wall calculations', () => {
    const { reply } = getExtensiveChatbotReply('4m x 3m P2.5 screen', 'en');
    expect(reply).toContain('Player sizing for 1,920,000 pixels');
    expect(reply).toContain('Taurus TB60');
    expect(reply).toContain('VX400');
  });
});
