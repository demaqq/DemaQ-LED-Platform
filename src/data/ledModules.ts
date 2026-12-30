import type { AvailabilityStatus } from '../types.ts';

/**
 * Single source of truth for LED module and cabinet specifications (P1.2 – P10).
 *
 * Figures are typical industry values compiled from manufacturer datasheets and supplier
 * listings (module sizes, LED packages, scan, brightness and power vary by supplier and are
 * always confirmed on the final datasheet). Exact pitch is derived from module size ÷ pixels,
 * so resolution, cabinet and wall maths stay consistent everywhere the catalog is used.
 */

export type ModuleTechnology = 'SMD' | 'GOB' | 'COB' | 'DIP';
/** full: RGB video. dual: red + green HUB12 text signs (also shows yellow). mono: single-colour (red) HUB12 text signs. */
export type ModuleColour = 'full' | 'dual' | 'mono';
export const MODULE_COLOURS: readonly ModuleColour[] = ['full', 'dual', 'mono'];
export type ModuleEnvironment = 'indoor' | 'outdoor';
export type CabinetFormatId = 'indoor-640x480' | 'outdoor-960x960' | 'rental-500x500' | 'rental-500x1000' | 'cob-600x337';
export type ModuleUse =
  | 'boardroom' | 'controlRoom' | 'retail' | 'worship' | 'education' | 'hospitality'
  | 'events' | 'studio' | 'dooh' | 'stadium' | 'transport' | 'facade' | 'signage';

/** Nominal pitch classes, in the order the module guide shows them. */
export const PITCH_CLASSES = ['P1.2', 'P1.5', 'P1.8', 'P1.9', 'P2.0', 'P2.5', 'P2.6', 'P2.9', 'P3', 'P3.9', 'P4', 'P4.8', 'P5', 'P6', 'P8', 'P10'] as const;
export type PitchClass = (typeof PITCH_CLASSES)[number];

/** The pitch classes from the standard 320 × 160 mm / 16:9 COB families (rental pitches are listed separately). */
export const CORE_PITCH_CLASSES: readonly PitchClass[] = ['P1.2', 'P1.5', 'P1.8', 'P2.0', 'P2.5', 'P3', 'P4', 'P5', 'P6', 'P8', 'P10'];
export const RENTAL_PITCH_CLASSES: readonly PitchClass[] = ['P1.9', 'P2.6', 'P2.9', 'P3.9', 'P4.8'];

export interface ModuleFormat {
  widthMm: number;
  heightMm: number;
  pixelsW: number;
  pixelsH: number;
}

export interface LEDModuleSpec {
  id: string;
  pitchClass: PitchClass;
  technology: ModuleTechnology;
  environment: ModuleEnvironment;
  module: ModuleFormat;
  /** LED lamp package, e.g. SMD2121; COB modules list the chip type. */
  ledPackage: string;
  scan: string;
  brightnessNits: readonly [number, number];
  refreshHz: readonly number[];
  ipRating: string;
  /** Typical power draw per square metre of screen. */
  powerWPerM2: { max: number; avg: number };
  cabinets: readonly CabinetFormatId[];
  uses: readonly ModuleUse[];
  /** Optional note such as a DIP variant or common-cathode drive. */
  note?: string;
  /** Colour type; absent means full colour (RGB). */
  colour?: ModuleColour;
  /** Module data connector for signs driven directly by a controller card (HUB75 full colour, HUB12 single/dual colour). */
  hub?: 'HUB75' | 'HUB12';
}

export interface CabinetFormat {
  id: CabinetFormatId;
  widthMm: number;
  heightMm: number;
  moduleWidthMm: number;
  moduleHeightMm: number;
  material: string;
  environment: ModuleEnvironment | 'both';
  weightKg: number;
  maintenance: string;
}

export const CABINET_FORMATS: Record<CabinetFormatId, CabinetFormat> = {
  'indoor-640x480': { id: 'indoor-640x480', widthMm: 640, heightMm: 480, moduleWidthMm: 320, moduleHeightMm: 160, material: 'Die-cast aluminium', environment: 'indoor', weightKg: 7.5, maintenance: 'Front (magnetic modules)' },
  'outdoor-960x960': { id: 'outdoor-960x960', widthMm: 960, heightMm: 960, moduleWidthMm: 320, moduleHeightMm: 160, material: 'Steel or aluminium, IP65 sealed', environment: 'outdoor', weightKg: 36, maintenance: 'Front or rear' },
  'rental-500x500': { id: 'rental-500x500', widthMm: 500, heightMm: 500, moduleWidthMm: 250, moduleHeightMm: 250, material: 'Die-cast aluminium, quick-lock', environment: 'both', weightKg: 7.5, maintenance: 'Front & rear' },
  'rental-500x1000': { id: 'rental-500x1000', widthMm: 500, heightMm: 1000, moduleWidthMm: 250, moduleHeightMm: 250, material: 'Die-cast aluminium, quick-lock', environment: 'both', weightKg: 13, maintenance: 'Front & rear' },
  'cob-600x337': { id: 'cob-600x337', widthMm: 600, heightMm: 337.5, moduleWidthMm: 300, moduleHeightMm: 168.75, material: 'Die-cast aluminium, 16:9', environment: 'indoor', weightKg: 4.5, maintenance: 'Front (magnetic modules)' }
};

const M320 = (pixelsW: number): ModuleFormat => ({ widthMm: 320, heightMm: 160, pixelsW, pixelsH: pixelsW / 2 });
const M250 = (pixels: number): ModuleFormat => ({ widthMm: 250, heightMm: 250, pixelsW: pixels, pixelsH: pixels });
const MCOB = (pixelsW: number, pixelsH: number): ModuleFormat => ({ widthMm: 300, heightMm: 168.75, pixelsW, pixelsH });

const FINE_INDOOR_USES: readonly ModuleUse[] = ['boardroom', 'controlRoom', 'retail', 'studio'];
const COMMERCIAL_INDOOR_USES: readonly ModuleUse[] = ['retail', 'worship', 'education', 'hospitality', 'boardroom'];
const RENTAL_USES: readonly ModuleUse[] = ['events', 'worship', 'studio'];
const INDOOR_FIXED: readonly CabinetFormatId[] = ['indoor-640x480'];
const OUTDOOR_FIXED: readonly CabinetFormatId[] = ['outdoor-960x960'];
const RENTAL: readonly CabinetFormatId[] = ['rental-500x500', 'rental-500x1000'];

export const LED_MODULES: readonly LEDModuleSpec[] = [
  // ── Fine pitch, 320 × 160 mm SMD / GOB and 16:9 COB ─────────────────────────────
  { id: 'p1.2-smd', pitchClass: 'P1.2', technology: 'SMD', environment: 'indoor', module: M320(256), ledPackage: 'SMD1010', scan: '1/64', brightnessNits: [500, 800], refreshHz: [3840], ipRating: 'IP30', powerWPerM2: { max: 450, avg: 150 }, cabinets: INDOOR_FIXED, uses: FINE_INDOOR_USES },
  { id: 'p1.2-gob', pitchClass: 'P1.2', technology: 'GOB', environment: 'indoor', module: M320(256), ledPackage: 'SMD1010 + glue coat', scan: '1/64', brightnessNits: [450, 700], refreshHz: [3840], ipRating: 'IP65 surface / IP30 rear', powerWPerM2: { max: 450, avg: 150 }, cabinets: INDOOR_FIXED, uses: ['boardroom', 'retail', 'education', 'hospitality'] },
  { id: 'p1.2-cob', pitchClass: 'P1.2', technology: 'COB', environment: 'indoor', module: MCOB(240, 135), ledPackage: 'Flip-chip COB', scan: '1/45', brightnessNits: [600, 1000], refreshHz: [3840, 7680], ipRating: 'IP65 surface / IP30 rear', powerWPerM2: { max: 350, avg: 110 }, cabinets: ['cob-600x337'], uses: ['controlRoom', 'boardroom', 'studio'], note: 'Common-cathode drive' },
  { id: 'p1.5-smd', pitchClass: 'P1.5', technology: 'SMD', environment: 'indoor', module: M320(208), ledPackage: 'SMD1212', scan: '1/52', brightnessNits: [500, 800], refreshHz: [3840], ipRating: 'IP30', powerWPerM2: { max: 450, avg: 150 }, cabinets: INDOOR_FIXED, uses: FINE_INDOOR_USES },
  { id: 'p1.5-gob', pitchClass: 'P1.5', technology: 'GOB', environment: 'indoor', module: M320(208), ledPackage: 'SMD1212 + glue coat', scan: '1/52', brightnessNits: [450, 700], refreshHz: [3840], ipRating: 'IP65 surface / IP30 rear', powerWPerM2: { max: 450, avg: 150 }, cabinets: INDOOR_FIXED, uses: ['boardroom', 'retail', 'education', 'hospitality'] },
  { id: 'p1.5-cob', pitchClass: 'P1.5', technology: 'COB', environment: 'indoor', module: MCOB(192, 108), ledPackage: 'Flip-chip COB', scan: '1/36', brightnessNits: [600, 1000], refreshHz: [3840, 7680], ipRating: 'IP65 surface / IP30 rear', powerWPerM2: { max: 350, avg: 110 }, cabinets: ['cob-600x337'], uses: ['controlRoom', 'boardroom', 'studio'], note: 'Common-cathode drive' },
  { id: 'p1.8-smd', pitchClass: 'P1.8', technology: 'SMD', environment: 'indoor', module: M320(172), ledPackage: 'SMD1515', scan: '1/43', brightnessNits: [600, 800], refreshHz: [3840], ipRating: 'IP30', powerWPerM2: { max: 450, avg: 150 }, cabinets: INDOOR_FIXED, uses: FINE_INDOOR_USES },
  { id: 'p1.8-gob', pitchClass: 'P1.8', technology: 'GOB', environment: 'indoor', module: M320(172), ledPackage: 'SMD1515 + glue coat', scan: '1/43', brightnessNits: [550, 750], refreshHz: [3840], ipRating: 'IP65 surface / IP30 rear', powerWPerM2: { max: 450, avg: 150 }, cabinets: INDOOR_FIXED, uses: ['boardroom', 'retail', 'education', 'worship'] },
  { id: 'p1.8-cob', pitchClass: 'P1.8', technology: 'COB', environment: 'indoor', module: MCOB(160, 90), ledPackage: 'Flip-chip COB', scan: '1/30', brightnessNits: [600, 1000], refreshHz: [3840, 7680], ipRating: 'IP65 surface / IP30 rear', powerWPerM2: { max: 350, avg: 110 }, cabinets: ['cob-600x337'], uses: ['controlRoom', 'boardroom', 'studio'], note: 'Common-cathode drive' },
  { id: 'p2.0-smd', pitchClass: 'P2.0', technology: 'SMD', environment: 'indoor', module: M320(160), ledPackage: 'SMD1515', scan: '1/40', brightnessNits: [600, 900], refreshHz: [1920, 3840], ipRating: 'IP30', powerWPerM2: { max: 450, avg: 150 }, cabinets: INDOOR_FIXED, uses: ['boardroom', 'retail', 'worship', 'education'] },
  { id: 'p2.0-gob', pitchClass: 'P2.0', technology: 'GOB', environment: 'indoor', module: M320(160), ledPackage: 'SMD1515 + glue coat', scan: '1/40', brightnessNits: [550, 800], refreshHz: [3840], ipRating: 'IP65 surface / IP30 rear', powerWPerM2: { max: 450, avg: 150 }, cabinets: INDOOR_FIXED, uses: ['retail', 'worship', 'education', 'hospitality'] },
  // ── Commercial indoor 320 × 160 mm ──────────────────────────────────────────────
  { id: 'p2.5-smd', pitchClass: 'P2.5', technology: 'SMD', environment: 'indoor', module: M320(128), ledPackage: 'SMD2121', scan: '1/32', brightnessNits: [800, 1200], refreshHz: [1920, 3840], ipRating: 'IP30', powerWPerM2: { max: 500, avg: 170 }, cabinets: INDOOR_FIXED, uses: COMMERCIAL_INDOOR_USES },
  { id: 'p2.5-gob', pitchClass: 'P2.5', technology: 'GOB', environment: 'indoor', module: M320(128), ledPackage: 'SMD2121 + glue coat', scan: '1/32', brightnessNits: [700, 1000], refreshHz: [3840], ipRating: 'IP65 surface / IP30 rear', powerWPerM2: { max: 500, avg: 170 }, cabinets: INDOOR_FIXED, uses: COMMERCIAL_INDOOR_USES },
  { id: 'p3-smd', pitchClass: 'P3', technology: 'SMD', environment: 'indoor', module: M320(104), ledPackage: 'SMD2121', scan: '1/26', brightnessNits: [800, 1200], refreshHz: [1920, 3840], ipRating: 'IP30', powerWPerM2: { max: 500, avg: 170 }, cabinets: INDOOR_FIXED, uses: ['worship', 'education', 'retail', 'events'] },
  { id: 'p3-gob', pitchClass: 'P3', technology: 'GOB', environment: 'indoor', module: M320(104), ledPackage: 'SMD2121 + glue coat', scan: '1/26', brightnessNits: [700, 1000], refreshHz: [3840], ipRating: 'IP65 surface / IP30 rear', powerWPerM2: { max: 500, avg: 170 }, cabinets: INDOOR_FIXED, uses: ['worship', 'education', 'retail', 'hospitality'] },
  { id: 'p4-smd', pitchClass: 'P4', technology: 'SMD', environment: 'indoor', module: M320(80), ledPackage: 'SMD2121', scan: '1/20', brightnessNits: [1000, 1500], refreshHz: [1920, 3840], ipRating: 'IP30', powerWPerM2: { max: 550, avg: 180 }, cabinets: INDOOR_FIXED, uses: ['worship', 'events', 'education', 'transport'] },
  { id: 'p5-smd', pitchClass: 'P5', technology: 'SMD', environment: 'indoor', module: M320(64), ledPackage: 'SMD2121', scan: '1/16', brightnessNits: [1000, 1500], refreshHz: [1920, 3840], ipRating: 'IP30', powerWPerM2: { max: 550, avg: 180 }, cabinets: INDOOR_FIXED, uses: ['worship', 'events', 'transport'] },
  // ── Outdoor 320 × 160 mm in 960 × 960 mm cabinets ───────────────────────────────
  { id: 'p4-out', pitchClass: 'P4', technology: 'SMD', environment: 'outdoor', module: M320(80), ledPackage: 'SMD1921', scan: '1/10', brightnessNits: [5000, 6000], refreshHz: [1920, 3840], ipRating: 'IP65', powerWPerM2: { max: 800, avg: 270 }, cabinets: OUTDOOR_FIXED, uses: ['dooh', 'facade', 'stadium'] },
  { id: 'p5-out', pitchClass: 'P5', technology: 'SMD', environment: 'outdoor', module: M320(64), ledPackage: 'SMD1921 / SMD2727', scan: '1/8', brightnessNits: [5000, 6000], refreshHz: [1920, 3840], ipRating: 'IP65', powerWPerM2: { max: 800, avg: 270 }, cabinets: OUTDOOR_FIXED, uses: ['dooh', 'facade', 'stadium'] },
  { id: 'p6-out', pitchClass: 'P6', technology: 'SMD', environment: 'outdoor', module: M320(48), ledPackage: 'SMD2727 / SMD3535', scan: '1/6', brightnessNits: [5500, 6500], refreshHz: [1920, 3840], ipRating: 'IP65', powerWPerM2: { max: 900, avg: 300 }, cabinets: OUTDOOR_FIXED, uses: ['dooh', 'stadium', 'facade'] },
  { id: 'p8-out', pitchClass: 'P8', technology: 'SMD', environment: 'outdoor', module: M320(40), ledPackage: 'SMD3535', scan: '1/5', brightnessNits: [5500, 7000], refreshHz: [1920, 3840], ipRating: 'IP65', powerWPerM2: { max: 900, avg: 300 }, cabinets: OUTDOOR_FIXED, uses: ['dooh', 'stadium'] },
  { id: 'p10-out', pitchClass: 'P10', technology: 'SMD', environment: 'outdoor', module: M320(32), ledPackage: 'SMD3535', scan: '1/2', brightnessNits: [6000, 7500], refreshHz: [1920, 3840], ipRating: 'IP65', powerWPerM2: { max: 950, avg: 320 }, cabinets: OUTDOOR_FIXED, uses: ['dooh', 'stadium', 'transport'], note: 'DIP346 variant available where maximum brightness matters' },
  // P10 sign modules: 320 × 160 mm, 32 × 16 px, 1/4 scan, built into an aluminium-profile frame and driven directly by one small controller card (no cabinets)
  { id: 'p10-sign-rgb', pitchClass: 'P10', technology: 'SMD', environment: 'outdoor', module: M320(32), ledPackage: 'SMD3535', scan: '1/4', brightnessNits: [5000, 5500], refreshHz: [1920], ipRating: 'IP65', powerWPerM2: { max: 800, avg: 270 }, cabinets: [], uses: ['signage', 'retail', 'dooh'], colour: 'full', hub: 'HUB75', note: 'Full-colour sign module: framed signs and small screens on one compact asynchronous card' },
  { id: 'p10-sign-rg', pitchClass: 'P10', technology: 'DIP', environment: 'outdoor', module: M320(32), ledPackage: 'DIP546 red + green', scan: '1/4', brightnessNits: [3000, 4500], refreshHz: [], ipRating: 'IP65', powerWPerM2: { max: 400, avg: 130 }, cabinets: [], uses: ['signage', 'transport', 'retail'], colour: 'dual', hub: 'HUB12', note: 'Shows red, green and yellow (both on): text, prices, queue and time displays' },
  { id: 'p10-sign-red', pitchClass: 'P10', technology: 'DIP', environment: 'outdoor', module: M320(32), ledPackage: 'DIP546 red', scan: '1/4', brightnessNits: [2000, 3500], refreshHz: [], ipRating: 'IP65', powerWPerM2: { max: 250, avg: 80 }, cabinets: [], uses: ['signage', 'retail', 'transport'], colour: 'mono', hub: 'HUB12', note: 'Scrolling text signs; white, blue, green and yellow single-colour versions to order' },
  // ── Rental / staging 250 × 250 mm modules in 500 × 500 / 500 × 1000 mm cabinets ──
  { id: 'p1.9-rental', pitchClass: 'P1.9', technology: 'SMD', environment: 'indoor', module: M250(128), ledPackage: 'SMD1515', scan: '1/32', brightnessNits: [800, 1200], refreshHz: [3840, 7680], ipRating: 'IP30', powerWPerM2: { max: 500, avg: 170 }, cabinets: RENTAL, uses: ['studio', 'events'] },
  { id: 'p2.6-rental', pitchClass: 'P2.6', technology: 'SMD', environment: 'indoor', module: M250(96), ledPackage: 'SMD2121', scan: '1/32', brightnessNits: [800, 1200], refreshHz: [3840, 7680], ipRating: 'IP30', powerWPerM2: { max: 500, avg: 170 }, cabinets: RENTAL, uses: RENTAL_USES },
  { id: 'p2.6-rental-gob', pitchClass: 'P2.6', technology: 'GOB', environment: 'indoor', module: M250(96), ledPackage: 'SMD2121 + glue coat', scan: '1/32', brightnessNits: [700, 1000], refreshHz: [3840, 7680], ipRating: 'IP65 surface / IP30 rear', powerWPerM2: { max: 500, avg: 170 }, cabinets: RENTAL, uses: RENTAL_USES },
  { id: 'p2.9-rental', pitchClass: 'P2.9', technology: 'SMD', environment: 'indoor', module: M250(84), ledPackage: 'SMD2121', scan: '1/28', brightnessNits: [800, 1200], refreshHz: [3840, 7680], ipRating: 'IP30', powerWPerM2: { max: 500, avg: 170 }, cabinets: RENTAL, uses: RENTAL_USES },
  { id: 'p2.9-rental-out', pitchClass: 'P2.9', technology: 'SMD', environment: 'outdoor', module: M250(84), ledPackage: 'SMD1415', scan: '1/21', brightnessNits: [4000, 5000], refreshHz: [3840], ipRating: 'IP65', powerWPerM2: { max: 700, avg: 230 }, cabinets: RENTAL, uses: ['events', 'stadium'] },
  { id: 'p3.9-rental', pitchClass: 'P3.9', technology: 'SMD', environment: 'indoor', module: M250(64), ledPackage: 'SMD2121', scan: '1/16', brightnessNits: [1000, 1500], refreshHz: [3840], ipRating: 'IP30', powerWPerM2: { max: 550, avg: 180 }, cabinets: RENTAL, uses: RENTAL_USES },
  { id: 'p3.9-rental-out', pitchClass: 'P3.9', technology: 'SMD', environment: 'outdoor', module: M250(64), ledPackage: 'SMD1921', scan: '1/16', brightnessNits: [4500, 5500], refreshHz: [3840], ipRating: 'IP65', powerWPerM2: { max: 700, avg: 230 }, cabinets: RENTAL, uses: ['events', 'stadium'] },
  { id: 'p4.8-rental-out', pitchClass: 'P4.8', technology: 'SMD', environment: 'outdoor', module: M250(52), ledPackage: 'SMD1921', scan: '1/13', brightnessNits: [4500, 5500], refreshHz: [3840], ipRating: 'IP65', powerWPerM2: { max: 700, avg: 230 }, cabinets: RENTAL, uses: ['events', 'stadium', 'dooh'] }
];

const round = (value: number, digits = 3) => Math.round(value * 10 ** digits) / 10 ** digits;

/** Exact centre-to-centre pitch in mm, derived from the module geometry. */
export const exactPitchMm = (spec: Pick<LEDModuleSpec, 'module'>) => round(spec.module.widthMm / spec.module.pixelsW);

/** Datasheet-style code, e.g. "P1.25", "P6.67", "P10". */
export const pitchCode = (spec: Pick<LEDModuleSpec, 'module'>) => `P${round(exactPitchMm(spec), 2)}`;

/**
 * Typical grayscale depth in bits for the module's refresh tier: 1920 Hz drivers run about
 * 13–14 bit, 3840 Hz PWM drivers 14–16 bit, 7680 Hz 16 bit. The receiving card and its
 * settings set the final value (some cards extend to 18 bit+), so it is confirmed per order.
 */
export const grayscaleBits = (spec: Pick<LEDModuleSpec, 'refreshHz' | 'colour'>): readonly [number, number] => {
  // HUB12 single/dual-colour sign modules switch each LED on or off (no grayscale).
  if (spec.colour === 'mono' || spec.colour === 'dual' || !spec.refreshHz.length) return [1, 1];
  const tier = (hz: number) => (hz >= 7680 ? [16, 16] : hz >= 3840 ? [14, 16] : [13, 14]);
  return [tier(Math.min(...spec.refreshHz))[0], tier(Math.max(...spec.refreshHz))[1]];
};

/** "13–16 bit", "16 bit", or "On/off (no grayscale)" for single/dual-colour sign modules. */
export const grayscaleLabel = (spec: Pick<LEDModuleSpec, 'refreshHz' | 'colour'>) => {
  const [lo, hi] = grayscaleBits(spec);
  if (hi === 1) return 'On/off (no grayscale)';
  return lo === hi ? `${lo} bit` : `${lo}–${hi} bit`;
};

/** "1,920 / 3,840 Hz", or the sign-card note when the controller card sets the scan rate. */
export const refreshLabel = (spec: Pick<LEDModuleSpec, 'refreshHz'>) =>
  spec.refreshHz.length ? `${spec.refreshHz.map(hz => hz.toLocaleString('en-US')).join(' / ')} Hz` : 'Set by the sign card';

export const moduleColour = (spec: Pick<LEDModuleSpec, 'colour'>): ModuleColour => spec.colour ?? 'full';

/** English colour names for quotes and the sales desk. */
export const COLOUR_ENGLISH: Record<ModuleColour, string> = {
  full: 'Full colour (RGB)',
  dual: 'Dual colour (red + green, also yellow)',
  mono: 'Single colour (red)'
};

/** Sign modules are framed and driven directly by one controller card rather than built into cabinets. */
export const isSignModule = (spec: Pick<LEDModuleSpec, 'hub'>) => Boolean(spec.hub);

/**
 * The building block a wall of this module is tiled from: its first cabinet format, or the
 * module itself for sign modules, which are framed directly and have no cabinets.
 */
export const buildingBlockMm = (spec: Pick<LEDModuleSpec, 'cabinets' | 'module'>) => {
  const cabinet = spec.cabinets.length ? CABINET_FORMATS[spec.cabinets[0]] : undefined;
  return cabinet
    ? { widthMm: cabinet.widthMm, heightMm: cabinet.heightMm, isCabinet: true }
    : { widthMm: spec.module.widthMm, heightMm: spec.module.heightMm, isCabinet: false };
};

/** Blocks needed to span a length. Works in whole 0.01 mm so 4.2 m / 600 mm is 7, not 8 from float error. */
export const blocksToSpan = (lengthM: number, blockMm: number) =>
  Math.ceil(Math.round(lengthM * 100_000) / Math.round(blockMm * 100));

/** Viewing distance rule of thumb: ≈1 m per mm of pitch minimum, ≈2.5 m per mm comfortable. */
export const viewingDistanceM = (pitchMm: number) => ({ min: round(pitchMm, 1), comfortable: round(pitchMm * 2.5, 1) });

/** Pitch classes a viewer at this distance can use comfortably (exact pitch ≤ distance ÷ 1 m/mm). */
export const recommendPitchClasses = (distanceM: number, environment?: ModuleEnvironment) => {
  const fits = LED_MODULES.filter(spec =>
    (!environment || spec.environment === environment) &&
    exactPitchMm(spec) <= distanceM &&
    exactPitchMm(spec) >= distanceM / 4
  );
  return [...new Set(fits.map(spec => spec.pitchClass))];
};

export interface StockOverride {
  availability: AvailabilityStatus;
  leadDays?: readonly [number, number];
}
export type StockOverrides = Record<string, StockOverride | undefined>;

/** DemaQ's default stock rule: SMD and GOB from P2.5 upwards are held in Addis; COB and finer pitches are imported to order. */
export const defaultAvailability = (spec: LEDModuleSpec): AvailabilityStatus =>
  spec.technology !== 'COB' && exactPitchMm(spec) >= 2.5 ? 'in_stock' : 'import_by_order';

export const DEFAULT_LEAD_DAYS: Record<AvailabilityStatus, readonly [number, number]> = {
  in_stock: [1, 2],
  import_by_order: [14, 21]
};

export const resolveAvailability = (spec: LEDModuleSpec, overrides?: StockOverrides) => {
  const override = overrides?.[spec.id];
  const availability = override?.availability ?? defaultAvailability(spec);
  const leadDays = override?.leadDays ?? DEFAULT_LEAD_DAYS[availability];
  return { availability, leadDays };
};

/** English lead-time phrase used in quotes and messages sent to the sales desk. */
export const leadTimeEnglish = (availability: AvailabilityStatus, leadDays: readonly [number, number]) =>
  availability === 'in_stock'
    ? leadDays[1] <= 2 ? '24–48h In-Stock Addis' : `In-Stock Addis: ${leadDays[0]}–${leadDays[1]} Days`
    : `${leadDays[0]}–${leadDays[1]} Days Import by Order`;

export const moduleById = (id: string) => LED_MODULES.find(spec => spec.id === id);

export const modulesFor = (filter: { technology?: ModuleTechnology; environment?: ModuleEnvironment; cabinet?: CabinetFormatId; minPitchMm?: number; maxPitchMm?: number }) =>
  LED_MODULES.filter(spec =>
    (!filter.technology || spec.technology === filter.technology) &&
    (!filter.environment || spec.environment === filter.environment) &&
    (!filter.cabinet || spec.cabinets.includes(filter.cabinet)) &&
    (filter.minPitchMm === undefined || exactPitchMm(spec) >= filter.minPitchMm - 1e-9) &&
    (filter.maxPitchMm === undefined || exactPitchMm(spec) <= filter.maxPitchMm + 1e-9)
  ).sort((a, b) => exactPitchMm(a) - exactPitchMm(b));

/** Pixels across one cabinet of the given format. */
export const cabinetPixels = (spec: LEDModuleSpec, cabinet: CabinetFormat) => ({
  w: Math.round(cabinet.widthMm / exactPitchMm(spec)),
  h: Math.round(cabinet.heightMm / exactPitchMm(spec))
});

/** Typical power for a cabinet, from the module's W/m². */
export const cabinetPowerW = (spec: LEDModuleSpec, cabinet: CabinetFormat) => {
  const areaM2 = (cabinet.widthMm / 1000) * (cabinet.heightMm / 1000);
  return { max: Math.round(spec.powerWPerM2.max * areaM2), avg: Math.round(spec.powerWPerM2.avg * areaM2) };
};

/** Find the catalog entry closest to a pitch like "P2.5", "2.6", "P6.25" within a technology/environment. */
export const nearestModule = (pitchMm: number, filter: Parameters<typeof modulesFor>[0] = {}) => {
  const candidates = modulesFor(filter);
  return candidates.reduce<LEDModuleSpec | undefined>((best, spec) =>
    !best || Math.abs(exactPitchMm(spec) - pitchMm) < Math.abs(exactPitchMm(best) - pitchMm) ? spec : best, undefined);
};

/** Accepts only well-formed overrides for known modules from Firestore (public-read data). */
export const sanitizeStockOverrides = (raw: unknown): StockOverrides => {
  if (!raw || typeof raw !== 'object') return {};
  const result: StockOverrides = {};
  for (const [id, value] of Object.entries(raw as Record<string, unknown>)) {
    if (!moduleById(id) || !value || typeof value !== 'object') continue;
    const { availability, leadDays } = value as { availability?: unknown; leadDays?: unknown };
    if (availability !== 'in_stock' && availability !== 'import_by_order') continue;
    const validDays = Array.isArray(leadDays) && leadDays.length === 2
      && leadDays.every(d => Number.isInteger(d) && d >= 0 && d <= 365) && leadDays[0] <= leadDays[1];
    result[id] = validDays ? { availability, leadDays: [leadDays[0], leadDays[1]] } : { availability };
  }
  return result;
};

/** Plain-English summary of the catalog for the AI assistant's system prompt (typical values, default stock rule). */
export const catalogFactSheet = () => {
  const lines = LED_MODULES.map(spec => {
    const [lo, hi] = spec.brightnessNits;
    const { module: m } = spec;
    const rental = spec.cabinets.some(id => id.startsWith('rental')) ? ' rental' : '';
    const stock = defaultAvailability(spec) === 'in_stock' ? 'usually in stock in Addis (1–2 days)' : 'imported to order (14–21 days)';
    const sign = isSignModule(spec) ? ` ${COLOUR_ENGLISH[moduleColour(spec)].toLowerCase()} sign module (${spec.hub}, framed, one controller card)` : '';
    return `- ${pitchCode(spec)} ${spec.technology} ${spec.environment}${rental}${sign}: ${m.pixelsW}×${m.pixelsH} px on a ${m.widthMm}×${m.heightMm} mm module, ${spec.ledPackage}, ${spec.scan} scan, ${lo}–${hi} nits, refresh ${refreshLabel(spec)}, grayscale ${grayscaleLabel(spec)}, ${spec.ipRating}, ${spec.powerWPerM2.avg}/${spec.powerWPerM2.max} W/m² avg/max, ${stock}`;
  });
  const cabinets = Object.values(CABINET_FORMATS).map(c => `- ${c.widthMm}×${c.heightMm} mm ${c.environment} cabinet, ${c.material}, about ${c.weightKg} kg`);
  return [
    'DemaQ module catalog, P1.2 to P10 (typical values; the supplier datasheet for the quoted model is final; live stock on the website can differ from the default shown here; nothing finer than P1.2 is offered):',
    ...lines,
    'Cabinets:',
    ...cabinets,
    'Starting-point viewing rule used on the website: closest comfortable distance ≈ 1 m per mm of pitch, smooth viewing from ≈ 2.5× that; refine with content and audience.'
  ].join('\n');
};
