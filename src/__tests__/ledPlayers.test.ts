import { describe, expect, it } from 'vitest';
import { LED_PLAYERS, ethernetPortsNeeded, playerAreaM2, playerFits, playerSummaryEnglish, recommendPlayers } from '../data/ledPlayers';
import { LED_MODULES, grayscaleBits, grayscaleLabel } from '../data/ledModules';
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
    expect(model(recs, 'NovaStar', 'controller')).toBe('VX400');
    expect(ethernetPortsNeeded(1600, 720)).toBe(2);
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

describe('chatbot player sizing', () => {
  it('adds a player recommendation to wall calculations', () => {
    const { reply } = getExtensiveChatbotReply('4m x 3m P2.5 screen', 'en');
    expect(reply).toContain('Player sizing for 1,920,000 pixels');
    expect(reply).toContain('Taurus TB60');
    expect(reply).toContain('VX400');
  });
});
