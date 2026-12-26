import { describe, expect, it } from 'vitest';
import { blocksToSpan } from '../data/ledModules';
import { buildRuleBasedProposal, parseArchitectInput } from '../../server/architect';

describe('blocksToSpan', () => {
  it('does not add a block to an exact fit, and rounds a partial one up', () => {
    for (const blockMm of [160, 320, 337.5, 480, 500, 600, 640, 960]) {
      for (let count = 1; count <= 60; count++) {
        expect(blocksToSpan((count * blockMm) / 1000, blockMm)).toBe(count);
      }
    }
    expect(blocksToSpan(4.2, 600)).toBe(7);
    expect(blocksToSpan(4.21, 600)).toBe(8);
  });

  it('gives a 4.2 m COB wall 7 x 7 cabinets in the planner', () => {
    const plan = buildRuleBasedProposal(parseArchitectInput({ roomWidth: 10.5, closestAudienceDist: 1.5 }));
    expect(plan.widthM).toBe(4.2);
    expect(JSON.stringify(plan)).toMatch(/\b49\b/);
  });
});
