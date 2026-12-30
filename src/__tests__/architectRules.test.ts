import { describe, expect, it } from 'vitest';
import { mainsLoad, planScreenSize } from '../lib/architectRules';
import { getExtensiveChatbotReply } from '../lib/chatbotEngine';

describe('planner sizing', () => {
  it('uses 40% of the room width up to 10 m', () => {
    expect(planScreenSize(12, 6)).toEqual({ widthM: 4.8, heightM: 2.7 });
    expect(planScreenSize(60, 20)).toEqual({ widthM: 10, heightM: 5.63 });
  });

  it('never plans a screen taller than the room', () => {
    expect(planScreenSize(35, 2.8).heightM).toBeLessThanOrEqual(2.8 * 0.8);
    expect(planScreenSize(1, 1).heightM).toBeLessThanOrEqual(0.8);
  });

  it('works out the peak current instead of naming one breaker for every load', () => {
    expect(mainsLoad(4.4)).toEqual({ threePhase: false, amps: 20 });
    expect(mainsLoad(53.48)).toEqual({ threePhase: true, amps: 82 });
  });
});

describe('chatbot topics in Amharic', () => {
  it('treats Ethiopic price and repair words as topics', () => {
    const generic = getExtensiveChatbotReply('ሰላም እንዴት ናችሁ', 'am').reply;
    const price = getExtensiveChatbotReply('ዋጋ ስንት ነው?', 'am').reply;
    const repair = getExtensiveChatbotReply('ጥገና እፈልጋለሁ', 'am').reply;
    expect(price).not.toBe(generic);
    expect(repair).not.toBe(generic);
    expect(price).not.toBe(repair);
  });
});
