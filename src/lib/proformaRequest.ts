import { COLOUR_ENGLISH, blocksToSpan, buildingBlockMm, exactPitchMm, isSignModule, moduleColour, pitchCode, type LEDModuleSpec } from '../data/ledModules';
import type { LEDInquiry } from '../types';

/** The company line. Telegram and WhatsApp both open a direct chat with this number. */
const COMPANY_PHONE_DIGITS = '251942992799';

export const whatsappLink = (text: string) => `https://wa.me/${COMPANY_PHONE_DIGITS}?text=${encodeURIComponent(text)}`;
/** Opens the chat with the message as an unsent draft (https://core.telegram.org/api/links#phone-number-links). */
export const telegramLink = (text: string) => `https://t.me/+${COMPANY_PHONE_DIGITS}?text=${encodeURIComponent(text)}`;

/**
 * A customer's phone number as WhatsApp's wa.me link needs it: country code and digits only.
 * Ethiopian numbers are often typed the local way (0911 23 45 67, or 911 23 45 67); wa.me cannot
 * open those, so they get the 251 country code. Other numbers keep their digits as typed.
 */
export function whatsappDigits(phone: string): string {
  let digits = (phone || '').replace(/\D/g, '');
  if (digits.startsWith('00')) digits = digits.slice(2);
  if (/^0[79]\d{8}$/.test(digits)) return `251${digits.slice(1)}`;
  if (/^[79]\d{8}$/.test(digits)) return `251${digits}`;
  return digits;
}

/** A WhatsApp chat with a customer, with the message filled in as a draft. */
export const customerWhatsappLink = (phone: string, text: string) =>
  `https://wa.me/${whatsappDigits(phone)}?text=${encodeURIComponent(text)}`;

export const PROFORMA_SIZE = { min: 0.5, max: 50 } as const;
export const isProformaSize = (metres: number) => metres >= PROFORMA_SIZE.min && metres <= PROFORMA_SIZE.max;

const metres = (value: number) => String(Math.round(value * 1000) / 1000);

/** The size a screen can really be built at: the requested size rounded up to whole cabinets (or sign modules). */
export function screenBuild(spec: LEDModuleSpec, widthM: number, heightM: number) {
  const block = buildingBlockMm(spec);
  const across = blocksToSpan(widthM, block.widthMm);
  const down = blocksToSpan(heightM, block.heightMm);
  const pixels = (blocks: number, blockMm: number, moduleMm: number, modulePixels: number) =>
    Math.round((blocks * blockMm * modulePixels) / moduleMm);
  return {
    across,
    down,
    isCabinet: block.isCabinet,
    size: `${metres((across * block.widthMm) / 1000)} × ${metres((down * block.heightMm) / 1000)}`,
    areaM2: (across * block.widthMm * down * block.heightMm) / 1_000_000,
    pixelsW: pixels(across, block.widthMm, spec.module.widthMm, spec.module.pixelsW),
    pixelsH: pixels(down, block.heightMm, spec.module.heightMm, spec.module.pixelsH)
  };
}

export const moduleName = (spec: LEDModuleSpec) =>
  `${pitchCode(spec)} ${spec.technology} ${spec.environment === 'outdoor' ? 'Outdoor' : 'Indoor'}${isSignModule(spec) ? ` ${COLOUR_ENGLISH[moduleColour(spec)]} Sign` : ''}`;

export interface ProformaRequest {
  spec: LEDModuleSpec;
  widthM: number;
  heightM: number;
  leadTime: string;
  inStock: boolean;
  structure: boolean;
  installation: boolean;
  vat: boolean;
  clientName: string;
  phone: string;
  company: string;
  location: string;
  notes: string;
}

/** Readable reference for the sales desk, e.g. PF-20261226-P2.5-6.4x3.6. */
export const proformaReference = (request: Pick<ProformaRequest, 'spec' | 'widthM' | 'heightM'>, date: Date) => {
  const day = [date.getFullYear(), date.getMonth() + 1, date.getDate()].map(n => String(n).padStart(2, '0')).join('');
  return `PF-${day}-${pitchCode(request.spec)}-${metres(request.widthM)}x${metres(request.heightM)}`;
};

/**
 * The message for the sales desk, in English whatever language the visitor reads. Lines the visitor
 * left empty are dropped. Telegram shows asterisks literally in a draft, so only WhatsApp gets bold.
 */
export function proformaMessage(request: ProformaRequest, date: Date, { bold = false } = {}): string {
  const { spec } = request;
  const build = screenBuild(spec, request.widthM, request.heightM);
  const title = (text: string) => (bold ? `*${text}*` : text);
  const line = (label: string, value: string) => (value.trim() ? `${label}: ${value.trim()}` : null);
  return [
    title('PROFORMA REQUEST - DemaQ Digital Solution'),
    line('Reference', proformaReference(request, date)),
    '',
    title('Client'),
    line('Name', request.clientName),
    line('Phone', request.phone),
    line('Company', request.company),
    line('Installation site', request.location),
    '',
    title('Screen'),
    line('Module', `${moduleName(spec)} (${spec.ledPackage})`),
    line('Requested size', `${metres(request.widthM)} × ${metres(request.heightM)} m (W × H)`),
    line('Build size', `${build.size} m, ${build.across} × ${build.down} ${build.isCabinet ? 'cabinets' : 'modules'}, ${build.areaM2.toFixed(2)} m²`),
    line('Resolution', `${build.pixelsW} × ${build.pixelsH} px`),
    line('Availability', request.leadTime),
    '',
    title('Include in the quote'),
    line('Steel sub-frame', request.structure ? 'Yes' : 'No, by client'),
    line('Installation', request.installation ? 'Yes' : 'No, by client'),
    line('15% VAT', request.vat ? 'Include in the total' : 'Show prices before VAT'),
    ...(request.notes.trim() ? ['', title('Notes'), request.notes.trim()] : []),
    '',
    'Please send me the proforma and delivery schedule.'
  ].filter((part): part is string => part !== null).join('\n');
}

/** The stock category the quote form and Firestore rules use. */
export const stockRequirement = (inStock: boolean): LEDInquiry['availabilityRequirement'] =>
  inStock ? 'In-Stock Immediate (P2.5+)' : 'Custom Import by Order (<P2.5 / COB)';

export type QuotePrefill = Pick<LEDInquiry,
  'clientName' | 'phone' | 'company' | 'projectLocation' | 'seriesInterest' | 'pixelPitch' |
  'availabilityRequirement' | 'dimensionsWidthM' | 'dimensionsHeightM' | 'details'>;

/**
 * Pitch and stock category for a quote that only names a product. The pitch is taken from the
 * text ("P10 Outdoor SMD Module", "P2.6 / P3.9"), never guessed when the name has none.
 */
export function quoteSpecFromText(series: string): Pick<LEDInquiry, 'pixelPitch' | 'availabilityRequirement'> {
  const pitches = [...new Set([...series.matchAll(/\bP\s?(\d+(?:\.\d+)?)/g)].map(match => match[1]))];
  const imported = /\bCOB\b|\bXR\b/.test(series) || pitches.some(pitch => Number(pitch) < 2.5);
  return {
    pixelPitch: pitches.slice(0, 4).map(pitch => `P${pitch}`).join(' / ') || 'To be confirmed',
    availabilityRequirement: stockRequirement(!imported)
  };
}

/** The same request as values for the website's quote form. */
export const quotePrefill = (request: ProformaRequest): QuotePrefill => ({
  clientName: request.clientName.trim(),
  phone: request.phone.trim(),
  company: request.company.trim(),
  projectLocation: request.location.trim(),
  seriesInterest: `${moduleName(request.spec)} (${request.spec.ledPackage})`,
  pixelPitch: `P${exactPitchMm(request.spec)}`,
  availabilityRequirement: stockRequirement(request.inStock),
  dimensionsWidthM: request.widthM,
  dimensionsHeightM: request.heightM,
  details: [
    `Proforma request. Steel sub-frame: ${request.structure ? 'yes' : 'by client'}. Installation: ${request.installation ? 'yes' : 'by client'}. ${request.vat ? 'Include 15% VAT.' : 'Show prices before VAT.'}`,
    request.notes.trim()
  ].filter(Boolean).join('\n')
});
