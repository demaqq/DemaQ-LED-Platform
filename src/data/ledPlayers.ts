import type { ModuleColour } from './ledModules';

/**
 * LED media players, sign cards and video controllers with their loading capacity, used to
 * recommend the smallest unit that drives a given wall or sign resolution.
 *
 * Capacities come from manufacturer specification sheets where available, otherwise from
 * consistent distributor listings (checked 2026-12). Full-colour figures assume the standard
 * 8-bit, 60 Hz loading of about 650,000 pixels per Gigabit Ethernet port; higher grayscale or
 * frame rates and the cabinet wiring map can lower the usable figure, so the final port map is
 * always confirmed. Sign cards drive HUB12 single/dual-colour modules directly; their listed range
 * is for single colour, and dual colour (twice the data per pixel) is taken as half the width.
 */

export type PlayerBrand = 'NovaStar' | 'Huidu' | 'Colorlight' | 'Linsn';

/**
 * sign: single/dual-colour text-sign card (HUB12, USB/Wi-Fi).
 * media: stand-alone asynchronous full-colour player (USB, Wi-Fi, 4G, cloud schedule).
 * controller: live HDMI/DVI input sender or video processor.
 */
export type PlayerRole = 'sign' | 'media' | 'controller';

export interface LEDPlayer {
  id: string;
  brand: PlayerBrand;
  model: string;
  role: PlayerRole;
  capacityPx: number;
  maxWidthPx?: number;
  maxHeightPx?: number;
  ethernetPorts?: number;
  /** English caveat shown to staff and the assistant. */
  note?: string;
}

/** Pixels one Gigabit Ethernet output port loads at 8-bit, 60 Hz. */
export const PIXELS_PER_GIGABIT_PORT = 650_000;

export const LED_PLAYERS: readonly LEDPlayer[] = [
  // Huidu single/dual-colour sign cards (HUB12)
  { id: 'huidu-w60', brand: 'Huidu', model: 'HD-W60', role: 'sign', capacityPx: 512 * 32, maxWidthPx: 512, maxHeightPx: 32, note: 'Wi-Fi/USB; 2× HUB12 + HUB8' },
  { id: 'huidu-w63', brand: 'Huidu', model: 'HD-W63', role: 'sign', capacityPx: 1024 * 128, maxWidthPx: 1024, maxHeightPx: 128, note: 'Wi-Fi/USB; P10, P16, P20 and F3.75/F5.0 modules' },
  // NovaStar Taurus media players
  { id: 'novastar-tb1', brand: 'NovaStar', model: 'Taurus TB1', role: 'media', capacityPx: 650_000, maxWidthPx: 1920, maxHeightPx: 1080 },
  { id: 'novastar-tb10-plus', brand: 'NovaStar', model: 'Taurus TB10 Plus', role: 'media', capacityPx: 650_000, maxWidthPx: 2048, maxHeightPx: 2048 },
  { id: 'novastar-tb30', brand: 'NovaStar', model: 'Taurus TB30', role: 'media', capacityPx: 650_000, maxWidthPx: 4096, maxHeightPx: 4096, ethernetPorts: 1 },
  { id: 'novastar-tb40', brand: 'NovaStar', model: 'Taurus TB40', role: 'media', capacityPx: 1_300_000, maxWidthPx: 4096, maxHeightPx: 4096 },
  { id: 'novastar-tb50', brand: 'NovaStar', model: 'Taurus TB50', role: 'media', capacityPx: 1_300_000, maxWidthPx: 4096, maxHeightPx: 4096 },
  { id: 'novastar-tb60', brand: 'NovaStar', model: 'Taurus TB60', role: 'media', capacityPx: 2_300_000, maxWidthPx: 4096, maxHeightPx: 4096, ethernetPorts: 4 },
  // Huidu asynchronous full-colour players (C-series cards for small screens, A-series boxes)
  // Capacities from Huidu's HD-C16H/C16L/C08L product table; the C16 cards add one Gigabit output for receiving cards.
  { id: 'huidu-c08l', brand: 'Huidu', model: 'HD-C08L', role: 'media', capacityPx: 196_608, maxWidthPx: 2048, maxHeightPx: 512, note: '8× HUB75E direct drive, no Gigabit output; 4 GB' },
  { id: 'huidu-c16l', brand: 'Huidu', model: 'HD-C16L', role: 'media', capacityPx: 650_000, maxWidthPx: 8192, maxHeightPx: 1920, note: '12× HUB75E direct drive plus 1 Gigabit output; 650,000 px with receiving cards; 4 GB, 2× 1080p decoding' },
  { id: 'huidu-c16h', brand: 'Huidu', model: 'HD-C16H', role: 'media', capacityPx: 650_000, maxWidthPx: 8192, maxHeightPx: 1920, note: '16× HUB75E direct drive up to 260,000 px; 650,000 px with receiving cards via 1 Gigabit output; 16 GB, 4K decoding' },
  { id: 'huidu-a3l', brand: 'Huidu', model: 'HD-A3L', role: 'media', capacityPx: 655_360 },
  { id: 'huidu-a5l', brand: 'Huidu', model: 'HD-A5L', role: 'media', capacityPx: 1_300_000, maxWidthPx: 16384 },
  { id: 'huidu-a6l', brand: 'Huidu', model: 'HD-A6L', role: 'media', capacityPx: 2_620_000 },
  { id: 'huidu-a7', brand: 'Huidu', model: 'HD-A7', role: 'media', capacityPx: 5_160_000, maxWidthPx: 65536 },
  // Colorlight cloud players (C-series for small screens, A-series boxes)
  { id: 'colorlight-c1', brand: 'Colorlight', model: 'C1', role: 'media', capacityPx: 130_000, maxWidthPx: 1024, maxHeightPx: 1024, note: 'About 80,000 px with 20-group data modules' },
  { id: 'colorlight-a35', brand: 'Colorlight', model: 'A35', role: 'media', capacityPx: 350_000, maxWidthPx: 2048, maxHeightPx: 1200 },
  { id: 'colorlight-c4', brand: 'Colorlight', model: 'C4', role: 'media', capacityPx: 650_000, maxWidthPx: 4096, maxHeightPx: 1536 },
  { id: 'colorlight-c3', brand: 'Colorlight', model: 'C3', role: 'media', capacityPx: 655_360, maxWidthPx: 4096, maxHeightPx: 1536 },
  { id: 'colorlight-a100', brand: 'Colorlight', model: 'A100', role: 'media', capacityPx: 1_300_000, maxWidthPx: 4096, maxHeightPx: 2560 },
  { id: 'colorlight-a200', brand: 'Colorlight', model: 'A200', role: 'media', capacityPx: 2_300_000, maxWidthPx: 4096, maxHeightPx: 2560 },
  // Live-input senders and video controllers
  { id: 'novastar-mctrl300', brand: 'NovaStar', model: 'MCTRL300', role: 'controller', capacityPx: 1_300_000, maxWidthPx: 3840, maxHeightPx: 3840, ethernetPorts: 2, note: 'Sender only: DVI input up to 1920×1200@60 Hz from a PC' },
  { id: 'novastar-vx400', brand: 'NovaStar', model: 'VX400', role: 'controller', capacityPx: 2_600_000, maxWidthPx: 10240, maxHeightPx: 8192, ethernetPorts: 4 },
  { id: 'novastar-vx600', brand: 'NovaStar', model: 'VX600', role: 'controller', capacityPx: 3_900_000, maxWidthPx: 10240, maxHeightPx: 8192, ethernetPorts: 6 },
  { id: 'novastar-vx1000', brand: 'NovaStar', model: 'VX1000', role: 'controller', capacityPx: 6_500_000, maxWidthPx: 10240, maxHeightPx: 8192, ethernetPorts: 10 },
  { id: 'novastar-vx16s', brand: 'NovaStar', model: 'VX16s', role: 'controller', capacityPx: 10_400_000, maxWidthPx: 16384, ethernetPorts: 16 },
  { id: 'colorlight-s2', brand: 'Colorlight', model: 'S2', role: 'controller', capacityPx: 1_310_000, maxWidthPx: 2560, maxHeightPx: 2560, ethernetPorts: 2, note: 'Sender: DVI/HDMI input from a PC' },
  { id: 'linsn-ts802d', brand: 'Linsn', model: 'TS802D', role: 'controller', capacityPx: 1_310_720, maxWidthPx: 4032, maxHeightPx: 2048, ethernetPorts: 2, note: 'Sender: DVI input from a PC; 655,360 px per port' }
];

export const PLAYER_BRANDS: readonly PlayerBrand[] = ['NovaStar', 'Huidu', 'Colorlight', 'Linsn'];

/** Brands that make units of this role, in display order. */
export const brandsFor = (role: PlayerRole) => PLAYER_BRANDS.filter(brand => LED_PLAYERS.some(p => p.brand === brand && p.role === role));

/** Capacity and maximum size for a colour type: a sign card's dual-colour range is half its single-colour width. */
export const playerLimits = (player: LEDPlayer, colour: ModuleColour = 'full') => {
  const halve = player.role === 'sign' && colour === 'dual';
  return {
    capacityPx: halve ? player.capacityPx / 2 : player.capacityPx,
    maxWidthPx: halve && player.maxWidthPx ? player.maxWidthPx / 2 : player.maxWidthPx,
    maxHeightPx: player.maxHeightPx
  };
};

/** Roles that can drive modules of this colour type: sign cards for single/dual colour, players and controllers for full colour. */
export const rolesFor = (colour: ModuleColour = 'full'): readonly PlayerRole[] => (colour === 'full' ? ['media', 'controller'] : ['sign']);

/** Whether one unit can drive a wall of this resolution and colour type (capacity and maximum width/height). */
export const playerFits = (player: LEDPlayer, widthPx: number, heightPx: number, colour: ModuleColour = 'full') => {
  if (!rolesFor(colour).includes(player.role)) return false;
  const limits = playerLimits(player, colour);
  return widthPx * heightPx <= limits.capacityPx &&
    (!limits.maxWidthPx || widthPx <= limits.maxWidthPx) &&
    (!limits.maxHeightPx || heightPx <= limits.maxHeightPx);
};

/** Gigabit Ethernet outputs a full-colour wall needs, whichever unit drives it. */
export const ethernetPortsNeeded = (widthPx: number, heightPx: number) =>
  Math.max(1, Math.ceil((widthPx * heightPx) / PIXELS_PER_GIGABIT_PORT));

export interface PlayerRecommendation {
  brand: PlayerBrand;
  role: PlayerRole;
  /** Smallest fitting unit, or undefined when the wall exceeds every unit of this brand and role. */
  player?: LEDPlayer;
}

/**
 * Smallest fitting unit per brand for each role that suits the colour type: sign cards for
 * single/dual-colour signs; media players and live controllers for full colour.
 */
export const recommendPlayers = (widthPx: number, heightPx: number, colour: ModuleColour = 'full'): PlayerRecommendation[] => {
  const pick = (brand: PlayerBrand, role: PlayerRole) =>
    LED_PLAYERS
      .filter(p => p.brand === brand && p.role === role && playerFits(p, widthPx, heightPx, colour))
      .sort((a, b) => a.capacityPx - b.capacityPx)[0];
  return rolesFor(colour).flatMap(role => brandsFor(role).map(brand => ({ brand, role, player: pick(brand, role) })));
};

/** Screen area in m² one unit drives at this exact pitch (capacity × pitch²). */
export const playerAreaM2 = (player: LEDPlayer, pitchMm: number, colour: ModuleColour = 'full') =>
  Math.round(playerLimits(player, colour).capacityPx * (pitchMm / 1000) ** 2 * 10) / 10;

/** Units that suit a colour type grouped by brand and role, e.g. for an "area per player" list. */
export const playerGroups = (colour: ModuleColour = 'full') =>
  rolesFor(colour).flatMap(role => brandsFor(role).map(brand => ({
    brand,
    role,
    players: LED_PLAYERS.filter(p => p.brand === brand && p.role === role)
  })));

const ROLE_ENGLISH: Record<PlayerRole, string> = {
  sign: 'single/dual-colour sign card, HUB12, USB/Wi-Fi',
  media: 'full-colour media player, USB/Wi-Fi/4G/cloud',
  controller: 'live-input sender/video controller, HDMI/DVI'
};

/** Short English list for the AI assistant's fact sheet. */
export const playerFactSheet = () => [
  `LED players, sign cards and controllers we configure (loading capacity; ≈${PIXELS_PER_GIGABIT_PORT.toLocaleString('en-US')} px per Gigabit port at 8-bit 60 Hz; sign-card ranges are for single colour, dual colour about half the width):`,
  ...LED_PLAYERS.map(p => `- ${p.brand} ${p.model} (${ROLE_ENGLISH[p.role]}): ${p.capacityPx.toLocaleString('en-US')} px${p.maxWidthPx ? `, max width ${p.maxWidthPx}${p.maxHeightPx ? ` / height ${p.maxHeightPx}` : ''} px` : ''}${p.note ? `; ${p.note}` : ''}`),
  'For small full-colour screens and P10 signs, the compact cards (Huidu HD-C08L/HD-C16L/HD-C16H, Colorlight C1, NovaStar Taurus TB1) are usually enough; single/dual-colour P10 text signs use a Huidu HD-W sign card.'
].join('\n');

const mp = (px: number) => `${(px / 1_000_000).toFixed(px % 1_000_000 === 0 ? 0 : 2).replace(/\.?0+$/, '')}M px`;

/** English one-liner for quotes and the sales desk. */
export const playerSummaryEnglish = (widthPx: number, heightPx: number, colour: ModuleColour = 'full') => {
  const recs = recommendPlayers(widthPx, heightPx, colour);
  if (colour !== 'full') {
    const card = recs.find(r => r.player)?.player;
    if (!card) return `Exceeds a single sign card (${widthPx} × ${heightPx} px); split into zones or use a full-colour controller`;
    const limits = playerLimits(card, colour);
    return `Sign card: ${card.brand} ${card.model} (${colour === 'dual' ? 'dual' : 'single'} colour up to ${limits.maxWidthPx} × ${limits.maxHeightPx} px)`;
  }
  // Prefer NovaStar; fall back to any brand that fits.
  const best = (role: PlayerRole) =>
    recs.find(r => r.role === role && r.brand === 'NovaStar' && r.player)?.player ??
    recs.filter(r => r.role === role && r.player).map(r => r.player!).sort((a, b) => a.capacityPx - b.capacityPx)[0];
  const media = best('media');
  const controller = best('controller');
  const parts = [
    media ? `Media player: ${media.brand} ${media.model} (${mp(media.capacityPx)})` : undefined,
    controller ? `Live controller: ${controller.brand} ${controller.model} (${mp(controller.capacityPx)}${controller.ethernetPorts ? `, ${controller.ethernetPorts} ports` : ''})` : undefined
  ].filter(Boolean);
  return parts.length
    ? parts.join(' · ')
    : `Exceeds a single unit (${mp(widthPx * heightPx)}); multiple processors or a modular system required`;
};
