import { describe, expect, it } from 'vitest';
import { LED_MODULES } from '../data/ledModules';
import {
  isProformaSize, proformaMessage, proformaReference, quotePrefill, quoteSpecFromText, screenBuild, telegramLink, whatsappLink, whatsappDigits, customerWhatsappLink,
  type ProformaRequest
} from '../lib/proformaRequest';

const spec = (id: string) => LED_MODULES.find(item => item.id === id)!;
const date = new Date(2026, 11, 26);
const request: ProformaRequest = {
  spec: spec('p2.5-gob'), widthM: 6.4, heightM: 3.6, leadTime: 'In stock', inStock: true,
  structure: true, installation: false, vat: false,
  clientName: 'አበበ & Co', phone: '+251 911 000 000', company: '', location: '', notes: ''
};

describe('quote pitch from a product name', () => {
  it('uses the pitch in the name and never invents one', () => {
    expect(quoteSpecFromText('P10 Outdoor SMD Module (SMD3535)')).toEqual({ pixelPitch: 'P10', availabilityRequirement: 'In-Stock Immediate (P2.5+)' });
    expect(quoteSpecFromText('P2.6 / P3.9 Rental').pixelPitch).toBe('P2.6 / P3.9');
    expect(quoteSpecFromText('DEMAQ Nova-Pitch Micro-LED & COB Series')).toEqual({ pixelPitch: 'To be confirmed', availabilityRequirement: 'Custom Import by Order (<P2.5 / COB)' });
    expect(quoteSpecFromText('P1.8 Indoor SMD Module, IP65').availabilityRequirement).toContain('Custom Import');
  });
});

describe('proforma request', () => {
  it('names the P10 sign module apart from the P10 cabinet screen', () => {
    const names = LED_MODULES.filter(item => item.id.startsWith('p10')).map(item => proformaMessage({ ...request, spec: item }, date).match(/Module: .*/)![0]);
    expect(new Set(names).size).toBe(names.length);
  });

  it('rounds the screen up to whole cabinets', () => {
    expect(screenBuild(request.spec, 6.4, 3.6)).toMatchObject({ across: 10, down: 8, isCabinet: true, size: '6.4 × 3.84', pixelsW: 2560, pixelsH: 1536 });
    expect(screenBuild(spec('p1.2-cob'), 1.2, 0.675)).toMatchObject({ across: 2, down: 2, size: '1.2 × 0.675', pixelsW: 960, pixelsH: 540 });
    expect(screenBuild(spec('p10-sign-red'), 3.2, 0.5)).toMatchObject({ across: 10, down: 4, isCabinet: false });
  });

  it('gives every module whole pixels and never a smaller screen', () => {
    for (const item of LED_MODULES) {
      const build = screenBuild(item, 5.1, 2.9);
      expect(build.areaM2, item.id).toBeGreaterThanOrEqual(5.1 * 2.9);
      expect(build.pixelsW % item.module.pixelsW, item.id).toBe(0);
      expect(build.pixelsH % item.module.pixelsH, item.id).toBe(0);
    }
  });

  it('drops empty lines and states the choices plainly', () => {
    const text = proformaMessage(request, date);
    expect(text).toContain('Name: አበበ & Co');
    expect(text).toContain('Installation: No, by client');
    expect(text).toContain('15% VAT: Show prices before VAT');
    expect(text).not.toMatch(/Company:|Installation site:|Notes|undefined|NaN|\*/);
    expect(proformaMessage(request, date, { bold: true })).toContain('*Client*');
  });

  it('makes a readable reference', () => {
    expect(proformaReference(request, date)).toBe('PF-20261226-P2.5-6.4x3.6');
  });

  it('carries the whole message in both chat links', () => {
    const text = proformaMessage({ ...request, notes: 'Line 1\n#2 & 50%' }, date);
    for (const link of [telegramLink(text), whatsappLink(text)]) expect(new URL(link).searchParams.get('text')).toBe(text);
    expect(telegramLink('x')).toBe('https://t.me/+251942992799?text=x');
  });

  it('keeps size, pitch and stock when moving to the website form', () => {
    expect(quotePrefill({ ...request, inStock: false })).toMatchObject({
      dimensionsWidthM: 6.4, dimensionsHeightM: 3.6, pixelPitch: 'P2.5', availabilityRequirement: 'Custom Import by Order (<P2.5 / COB)'
    });
  });

  it('accepts only buildable sizes', () => {
    expect([0, 0.5, 50, 51, Number.NaN].map(isProformaSize)).toEqual([false, true, true, false, false]);
  });
});

describe('whatsappDigits', () => {
  it('adds the Ethiopian country code to numbers typed the local way', () => {
    expect(whatsappDigits('0911 23 45 67')).toBe('251911234567');
    expect(whatsappDigits('911234567')).toBe('251911234567');
    expect(whatsappDigits('0711-234-567')).toBe('251711234567');
  });

  it('keeps international numbers as typed', () => {
    expect(whatsappDigits('+251 942 992 799')).toBe('251942992799');
    expect(whatsappDigits('00251942992799')).toBe('251942992799');
    expect(whatsappDigits('+1 (415) 555-0100')).toBe('14155550100');
  });

  it('builds a wa.me link with the message encoded', () => {
    expect(customerWhatsappLink('0911234567', 'Hi & bye')).toBe('https://wa.me/251911234567?text=Hi%20%26%20bye');
    expect(whatsappDigits('')).toBe('');
  });
});
