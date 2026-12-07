import { describe, expect, it } from 'vitest';
import {
  CABINET_FORMATS, CORE_PITCH_CLASSES, LED_MODULES, PITCH_CLASSES, RENTAL_PITCH_CLASSES,
  cabinetPixels, defaultAvailability, exactPitchMm, leadTimeEnglish, modulesFor, nearestModule,
  pitchCode, recommendPitchClasses, resolveAvailability, viewingDistanceM
} from '../data/ledModules';

const byId = (id: string) => {
  const spec = LED_MODULES.find(s => s.id === id);
  if (!spec) throw new Error(`missing ${id}`);
  return spec;
};

describe('LED module catalog', () => {
  it('has unique ids', () => {
    expect(new Set(LED_MODULES.map(s => s.id)).size).toBe(LED_MODULES.length);
  });

  it('uses square pixels: width and height give the same pitch', () => {
    for (const spec of LED_MODULES) {
      const { widthMm, heightMm, pixelsW, pixelsH } = spec.module;
      expect(widthMm / pixelsW, spec.id).toBeCloseTo(heightMm / pixelsH, 6);
      expect(Number.isInteger(pixelsW) && Number.isInteger(pixelsH), spec.id).toBe(true);
    }
  });

  it('keeps each spec within ±12% of its nominal pitch class', () => {
    for (const spec of LED_MODULES) {
      const nominal = Number(spec.pitchClass.slice(1));
      expect(Math.abs(exactPitchMm(spec) - nominal) / nominal, spec.id).toBeLessThan(0.12);
    }
  });

  it('fits modules into every cabinet they list', () => {
    for (const spec of LED_MODULES) {
      for (const id of spec.cabinets) {
        const cab = CABINET_FORMATS[id];
        expect(cab.moduleWidthMm, `${spec.id} in ${id}`).toBe(spec.module.widthMm);
        expect(cab.moduleHeightMm, `${spec.id} in ${id}`).toBe(spec.module.heightMm);
        expect(Number.isInteger(cab.widthMm / cab.moduleWidthMm) && Number.isInteger(cab.heightMm / cab.moduleHeightMm), id).toBe(true);
        if (cab.environment !== 'both') expect(cab.environment, `${spec.id} in ${id}`).toBe(spec.environment);
      }
    }
  });

  it('covers every pitch class from P1.2 to P10 and nothing finer', () => {
    expect([...CORE_PITCH_CLASSES, ...RENTAL_PITCH_CLASSES].sort()).toEqual([...PITCH_CLASSES].sort());
    for (const pc of PITCH_CLASSES) expect(LED_MODULES.some(s => s.pitchClass === pc), pc).toBe(true);
    expect(Math.min(...LED_MODULES.map(exactPitchMm))).toBeGreaterThanOrEqual(1.2);
    expect(Math.max(...LED_MODULES.map(exactPitchMm))).toBeLessThanOrEqual(10);
  });

  it('offers SMD, GOB and COB at the fine pitches', () => {
    for (const pc of ['P1.2', 'P1.5', 'P1.8'] as const) {
      expect(new Set(LED_MODULES.filter(s => s.pitchClass === pc).map(s => s.technology))).toEqual(new Set(['SMD', 'GOB', 'COB']));
    }
  });

  it('keeps outdoor modules bright and indoor modules indoor-bright', () => {
    for (const spec of LED_MODULES) {
      const [lo, hi] = spec.brightnessNits;
      expect(lo, spec.id).toBeLessThanOrEqual(hi);
      // Full-colour outdoor video needs ≥4000 nits; single/dual-colour text signs run from ≈2000 nits.
      if (spec.environment === 'outdoor') expect(lo, spec.id).toBeGreaterThanOrEqual(spec.colour === 'mono' || spec.colour === 'dual' ? 2000 : 4000);
      else expect(hi, spec.id).toBeLessThanOrEqual(1500);
    }
  });

  it('derives datasheet codes and cabinet resolution', () => {
    expect(pitchCode(byId('p1.5-smd'))).toBe('P1.54');
    expect(pitchCode(byId('p6-out'))).toBe('P6.67');
    expect(pitchCode(byId('p10-out'))).toBe('P10');
    expect(cabinetPixels(byId('p10-out'), CABINET_FORMATS['outdoor-960x960'])).toEqual({ w: 96, h: 96 });
    expect(cabinetPixels(byId('p6-out'), CABINET_FORMATS['outdoor-960x960'])).toEqual({ w: 144, h: 144 });
    expect(cabinetPixels(byId('p1.2-cob'), CABINET_FORMATS['cob-600x337'])).toEqual({ w: 480, h: 270 });
  });

  it('applies the stock rule: SMD/GOB from P2.5 in stock, COB and finer imported', () => {
    expect(defaultAvailability(byId('p2.5-smd'))).toBe('in_stock');
    expect(defaultAvailability(byId('p2.5-gob'))).toBe('in_stock');
    expect(defaultAvailability(byId('p10-out'))).toBe('in_stock');
    expect(defaultAvailability(byId('p2.0-gob'))).toBe('import_by_order');
    expect(defaultAvailability(byId('p1.9-rental'))).toBe('import_by_order');
    expect(defaultAvailability(byId('p1.8-cob'))).toBe('import_by_order');
  });

  it('lets admin overrides change stock and lead time', () => {
    const spec = byId('p2.0-smd');
    expect(resolveAvailability(spec)).toEqual({ availability: 'import_by_order', leadDays: [14, 21] });
    expect(resolveAvailability(spec, { 'p2.0-smd': { availability: 'in_stock' } })).toEqual({ availability: 'in_stock', leadDays: [1, 2] });
    expect(resolveAvailability(spec, { 'p2.0-smd': { availability: 'import_by_order', leadDays: [30, 45] } }).leadDays).toEqual([30, 45]);
    expect(leadTimeEnglish('in_stock', [1, 2])).toBe('24–48h In-Stock Addis');
    expect(leadTimeEnglish('import_by_order', [14, 21])).toBe('14–21 Days Import by Order');
  });

  it('filters, finds nearest and recommends by viewing distance', () => {
    expect(modulesFor({ environment: 'outdoor', cabinet: 'outdoor-960x960' }).map(pitchCode)).toEqual(['P4', 'P5', 'P6.67', 'P8', 'P10']);
    expect(nearestModule(6.25, { environment: 'outdoor', cabinet: 'outdoor-960x960' })?.id).toBe('p6-out');
    expect(nearestModule(3.91, { cabinet: 'rental-500x500', environment: 'indoor' })?.id).toBe('p3.9-rental');
    expect(viewingDistanceM(2.5)).toEqual({ min: 2.5, comfortable: 6.3 });
    const at6m = recommendPitchClasses(6, 'indoor');
    expect(at6m).toContain('P2.5');
    expect(at6m).toContain('P5');
    expect(at6m).not.toContain('P1.2');
  });
});

describe('sanitizeStockOverrides', () => {
  it('keeps valid overrides and drops unknown ids or bad values', async () => {
    const { sanitizeStockOverrides } = await import('../data/ledModules');
    expect(sanitizeStockOverrides(null)).toEqual({});
    expect(sanitizeStockOverrides({
      'p2.0-smd': { availability: 'in_stock', leadDays: [2, 5] },
      'p1.2-cob': { availability: 'import_by_order', leadDays: [30, 10] },
      'p0.9-cob': { availability: 'in_stock' },
      'p3-smd': { availability: 'sold_out' },
      'p4-out': { availability: 'in_stock', leadDays: ['1', 2] }
    })).toEqual({
      'p2.0-smd': { availability: 'in_stock', leadDays: [2, 5] },
      'p1.2-cob': { availability: 'import_by_order' },
      'p4-out': { availability: 'in_stock' }
    });
  });
});
