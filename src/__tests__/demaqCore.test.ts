import { describe, it, expect } from 'vitest';
import { detectLanguage, getExtensiveChatbotReply } from '../lib/chatbotEngine';
import { ADMIN_EMAILS, isAdminUser } from '../lib/adminAccess';

describe('Chatbot Language Detection', () => {
  it('detects English default', () => {
    expect(detectLanguage('What is the price of P2.5 outdoor screen?')).toBe('en');
  });

  it('detects Amharic script', () => {
    expect(detectLanguage('ስለ LED ስክሪን ዋጋ ማወቅ እፈልጋለሁ')).toBe('am');
  });

  it('detects Afaan Oromoo keywords', () => {
    expect(detectLanguage('Akkam jirtu, gatii screen LED beekuu barbaada')).toBe('om');
  });

  it('detects Tigrinya script', () => {
    expect(detectLanguage('ዋጋ ናይ LED ስክሪን ክፈልጥ ደልየ')).toBe('ti');
  });

  it('detects Somali keywords', () => {
    expect(detectLanguage('Waxaan rabaa qiimaha shaashadda LED')).toBe('so');
  });
});

describe('Mathematical Calculation Engine', () => {
  it('calculates screen area accurately', () => {
    const res = getExtensiveChatbotReply('4m x 3m P2.5 screen', 'en');
    expect(res.reply).toContain('12'); // 4 * 3 = 12 m²
    expect(res.chips.length).toBeGreaterThan(0);
  });

  it('provides structured action chips', () => {
    const res = getExtensiveChatbotReply('I need a quote', 'en');
    expect(res.chips.some(chip => chip.actionType === 'navigate')).toBe(true);
  });
});

describe('Admin Security & Access Whitelist', () => {
  it('contains expected primary administrator emails', () => {
    expect(ADMIN_EMAILS).toContain('makbelcj@gmail.com');
    expect(ADMIN_EMAILS).toContain('admin@demaqdigital.com');
    expect(ADMIN_EMAILS).toContain('admin@demaq.com');
  });

  it('rejects unauthorized emails', () => {
    expect(isAdminUser({ email: 'hacker@example.com', emailVerified: true })).toBe(false);
    expect(isAdminUser(null)).toBe(false);
  });

  it('authorizes verified admin email', () => {
    expect(isAdminUser({ email: 'makbelcj@gmail.com', emailVerified: true })).toBe(true);
  });
});
