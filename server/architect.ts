import { clampNumber, pickEnum } from './validation';
import { blocksToSpan, buildingBlockMm, exactPitchMm, leadTimeEnglish, moduleById, pitchCode, resolveAvailability } from '../src/data/ledModules';
import { mainsLoad, pickArchitectModule, planScreenSize } from '../src/lib/architectRules';

export const VENUE_TYPES = [
  'church', 'boardroom', 'retail', 'dooh', 'xrStudio', 'eventHall', 'club', 'lounge', 'restaurant', 'sportsbar'
] as const;
export type VenueType = typeof VENUE_TYPES[number];

export const AMBIENT_LIGHT_LEVELS = ['ambientLow', 'ambientMed', 'ambientHigh', 'ambientOutdoor'] as const;
export type AmbientLight = typeof AMBIENT_LIGHT_LEVELS[number];

export interface ArchitectInput {
  venueType: VenueType;
  roomWidth: number;
  roomHeight: number;
  closestAudienceDist: number;
  ambientLight: AmbientLight;
}

export interface ArchitectProposal {
  pitch: string;
  pitchMm: number;
  packaging: string;
  widthM: number;
  heightM: number;
  resW: number;
  resH: number;
  totalPixels: number;
  cabinets: number;
  avgKw: number;
  peakKw: number;
  breakerAmps: string;
  controller: string;
  controllerEcosystems: { novastar: string; huidu: string; colorlight: string; linsn: string };
  leadTime: string;
  reasoning: string;
}

export function parseArchitectInput(body: Record<string, unknown>): ArchitectInput {
  return {
    venueType: pickEnum(body.venueType, VENUE_TYPES, 'church'),
    roomWidth: clampNumber(body.roomWidth, 1, 200, 12),
    roomHeight: clampNumber(body.roomHeight, 1, 60, 6),
    closestAudienceDist: clampNumber(body.closestAudienceDist, 0.5, 200, 3.5),
    ambientLight: pickEnum(body.ambientLight, AMBIENT_LIGHT_LEVELS, 'ambientMed')
  };
}

const CONTROLLER_TIERS: Array<{ maxPixels: number; primary: string; novastar: string; huidu: string; colorlight: string; linsn: string }> = [
  {
    maxPixels: 650_000,
    primary: 'NovaStar TB2 / Taurus Series (Cloud Wi-Fi/4G)',
    novastar: 'NovaStar TB1 / Taurus TB30 (650K px, 1x RJ45)',
    huidu: 'Huidu HD-A3L Cloud Box (650K px, 1x RJ45)',
    colorlight: 'Colorlight C3 Cloud Player (650K px, 1x RJ45)',
    linsn: 'Linsn TS802D Sender Card (1.3M px, 2x RJ45)'
  },
  {
    maxPixels: 1_300_000,
    primary: 'NovaStar VX400 (1.3M px, 2-Port Output)',
    novastar: 'NovaStar TB2 / VX400 (1.3M px, 2x RJ45)',
    huidu: 'Huidu HD-VP410 (1.3M px, 2x RJ45)',
    colorlight: 'Colorlight X2 / C4 (1.3M px, 2x RJ45)',
    linsn: 'Linsn X100 (1.3M px, 2x RJ45)'
  },
  {
    maxPixels: 2_600_000,
    primary: 'NovaStar VX400 All-in-One Controller',
    novastar: 'NovaStar VX400 (2.6M px, 4x RJ45 Gigabit Ports)',
    huidu: 'Huidu HD-VP620 (2.6M px, 4x RJ45 Ports)',
    colorlight: 'Colorlight X4e (2.6M px, 4x RJ45 Ports)',
    linsn: 'Linsn X200 (2.3M px, 4x RJ45 Ports)'
  },
  {
    maxPixels: 3_900_000,
    primary: 'NovaStar VX600 (3.9M Pixels / 6 Ports)',
    novastar: 'NovaStar VX600 (3.9M px, 6x RJ45 Gigabit Ports)',
    huidu: 'Huidu HD-VP820 (3.9M px, 6x RJ45 Ports)',
    colorlight: 'Colorlight X6 (3.9M px, 6x RJ45 Ports)',
    linsn: 'Linsn X800 (3.9M px, 6x RJ45 Ports)'
  },
  {
    maxPixels: 6_500_000,
    primary: 'NovaStar VX1000 (6.5M Pixels / 10 Ports)',
    novastar: 'NovaStar VX1000 (6.5M px, 10x RJ45 Gigabit Ports, 4K Input)',
    huidu: 'Huidu HD-VP1220 (7.8M px, 12x RJ45 Ports)',
    colorlight: 'Colorlight X12 (7.8M px, 12x RJ45 Ports)',
    linsn: 'Linsn X2000 (8.2M px, 12x RJ45 Ports)'
  },
  {
    maxPixels: 10_400_000,
    primary: 'NovaStar VX16s 4K Video Processor (10.4M Pixels)',
    novastar: 'NovaStar VX16s / NovaPro UHD Jr (10.4M px, 16x RJ45, 4K@60Hz)',
    huidu: 'Huidu HD-VP1640 (10.4M px, 16x RJ45 Gigabit Ports)',
    colorlight: 'Colorlight X16e / Z6 PRO 4K (10.4M px, 16x RJ45)',
    linsn: 'Linsn X8216 (10.4M px, 16x RJ45 Ports)'
  },
  {
    maxPixels: Number.POSITIVE_INFINITY,
    primary: 'NovaStar MX40 Pro COEX Modular System',
    novastar: 'NovaStar MX40 Pro / CX40 8K COEX Modular Processor',
    huidu: 'Huidu VP1640 Multi-Unit Master-Slave Cluster',
    colorlight: 'Colorlight Z8t / CS20 8K Video Processing Grid',
    linsn: 'Linsn 8K Server Grid Array'
  }
];

export function selectControllers(totalPixels: number) {
  const tier = CONTROLLER_TIERS.find(item => totalPixels <= item.maxPixels) ?? CONTROLLER_TIERS[CONTROLLER_TIERS.length - 1];
  const { maxPixels: _maxPixels, ...rest } = tier;
  return rest;
}

/** Deterministic planning estimate used when Gemini is unavailable or returns unusable output. */
export function buildRuleBasedProposal(input: ArchitectInput): ArchitectProposal {
  const { venueType, roomWidth: w, roomHeight, closestAudienceDist: dist, ambientLight } = input;

  const choice = pickArchitectModule(venueType, ambientLight, dist);
  const spec = moduleById(choice.specId)!;
  const recPitch = exactPitchMm(spec);
  const { platform } = choice;
  const packaging = `${choice.packaging} · ${spec.ledPackage} · ${spec.ipRating}`;
  const { availability, leadDays } = resolveAvailability(spec);
  const leadTime = leadTimeEnglish(availability, leadDays);
  const block = buildingBlockMm(spec);

  const { widthM: targetW, heightM: targetH } = planScreenSize(w, roomHeight);
  const area = targetW * targetH;
  const resW = Math.round((targetW * 1000) / recPitch);
  const resH = Math.round((targetH * 1000) / recPitch);
  const totalPixels = resW * resH;
  const cabinets = blocksToSpan(targetW, block.widthMm) * blocksToSpan(targetH, block.heightMm);
  const avgKw = +((area * spec.powerWPerM2.avg) / 1000).toFixed(2);
  const peakKw = +((area * spec.powerWPerM2.max) / 1000).toFixed(2);
  const { primary, ...controllerEcosystems } = selectControllers(totalPixels);
  const mains = mainsLoad(peakKw);

  return {
    pitch: `${platform} (${pitchCode(spec)} ${spec.technology})`,
    pitchMm: recPitch,
    packaging,
    widthM: targetW,
    heightM: targetH,
    resW,
    resH,
    totalPixels,
    cabinets,
    avgKw,
    peakKw,
    breakerAmps: `About ${mains.amps} A at peak, ${mains.threePhase ? '380 V three-phase' : '220 V single-phase'}; an electrician sizes the breaker`,
    controller: primary,
    controllerEcosystems,
    leadTime,
    reasoning: `Planning estimate for ${dist}m closest viewing distance in a ${w}m wide ${venueType} venue. P${recPitch} with ${packaging} is a starting point; confirm the exact model datasheet, site survey and content needs before quoting.`
  };
}

const isPositive = (value: unknown, max: number): value is number =>
  typeof value === 'number' && Number.isFinite(value) && value > 0 && value <= max;
const isText = (value: unknown, max = 400): value is string =>
  typeof value === 'string' && value.trim().length > 0 && value.length <= max;

/** Accepts a model-generated proposal only if every field the UI renders has a sane type and range. */
export function normalizeModelProposal(value: unknown): ArchitectProposal | null {
  if (!value || typeof value !== 'object') return null;
  const p = value as Record<string, unknown>;
  const eco = p.controllerEcosystems as Record<string, unknown> | undefined;
  if (
    !isText(p.pitch) || !isPositive(p.pitchMm, 30) || !isText(p.packaging) ||
    !isPositive(p.widthM, 200) || !isPositive(p.heightM, 100) ||
    !isPositive(p.resW, 100_000) || !isPositive(p.resH, 100_000) || !isPositive(p.totalPixels, 1e10) ||
    !isPositive(p.cabinets, 100_000) || !isPositive(p.avgKw, 10_000) || !isPositive(p.peakKw, 10_000) ||
    !isText(p.breakerAmps) || !isText(p.controller) || !isText(p.leadTime) || !isText(p.reasoning, 2000) ||
    !eco || !isText(eco.novastar) || !isText(eco.huidu) || !isText(eco.colorlight) || !isText(eco.linsn)
  ) {
    return null;
  }
  return {
    pitch: p.pitch,
    pitchMm: p.pitchMm,
    packaging: p.packaging,
    widthM: p.widthM,
    heightM: p.heightM,
    resW: Math.round(p.resW),
    resH: Math.round(p.resH),
    totalPixels: Math.round(p.totalPixels),
    cabinets: Math.round(p.cabinets),
    avgKw: p.avgKw,
    peakKw: p.peakKw,
    breakerAmps: p.breakerAmps,
    controller: p.controller,
    controllerEcosystems: { novastar: eco.novastar, huidu: eco.huidu, colorlight: eco.colorlight, linsn: eco.linsn },
    leadTime: p.leadTime,
    reasoning: p.reasoning
  };
}
