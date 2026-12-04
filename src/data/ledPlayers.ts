/**
 * LED media players and video controllers with their loading capacity, used to recommend the
 * smallest unit that drives a given wall resolution.
 *
 * Capacities come from manufacturer specification sheets where available, otherwise from
 * consistent distributor listings (checked 2026-12). They assume the standard 8-bit, 60 Hz
 * loading of about 650,000 pixels per Gigabit Ethernet port; higher grayscale or frame rates and
 * the cabinet wiring map can lower the usable figure, so the final port map is always confirmed.
 */

export type PlayerBrand = 'NovaStar' | 'Huidu' | 'Colorlight';

/** media: stand-alone asynchronous player (USB, Wi-Fi, 4G, cloud schedule). controller: live HDMI/DVI input processor. */
export type PlayerRole = 'media' | 'controller';

export interface LEDPlayer {
  id: string;
  brand: PlayerBrand;
  model: string;
  role: PlayerRole;
  capacityPx: number;
  maxWidthPx?: number;
  maxHeightPx?: number;
  ethernetPorts?: number;
}

/** Pixels one Gigabit Ethernet output port loads at 8-bit, 60 Hz. */
export const PIXELS_PER_GIGABIT_PORT = 650_000;

export const LED_PLAYERS: readonly LEDPlayer[] = [
  // NovaStar Taurus media players
  { id: 'novastar-tb10-plus', brand: 'NovaStar', model: 'Taurus TB10 Plus', role: 'media', capacityPx: 650_000, maxWidthPx: 2048, maxHeightPx: 2048 },
  { id: 'novastar-tb30', brand: 'NovaStar', model: 'Taurus TB30', role: 'media', capacityPx: 650_000, maxWidthPx: 4096, maxHeightPx: 4096, ethernetPorts: 1 },
  { id: 'novastar-tb40', brand: 'NovaStar', model: 'Taurus TB40', role: 'media', capacityPx: 1_300_000, maxWidthPx: 4096, maxHeightPx: 4096 },
  { id: 'novastar-tb50', brand: 'NovaStar', model: 'Taurus TB50', role: 'media', capacityPx: 1_300_000, maxWidthPx: 4096, maxHeightPx: 4096 },
  { id: 'novastar-tb60', brand: 'NovaStar', model: 'Taurus TB60', role: 'media', capacityPx: 2_300_000, maxWidthPx: 4096, maxHeightPx: 4096, ethernetPorts: 4 },
  // Huidu asynchronous players
  { id: 'huidu-a3l', brand: 'Huidu', model: 'HD-A3L', role: 'media', capacityPx: 655_360 },
  { id: 'huidu-a5l', brand: 'Huidu', model: 'HD-A5L', role: 'media', capacityPx: 1_300_000, maxWidthPx: 16384 },
  { id: 'huidu-a6l', brand: 'Huidu', model: 'HD-A6L', role: 'media', capacityPx: 2_620_000 },
  { id: 'huidu-a7', brand: 'Huidu', model: 'HD-A7', role: 'media', capacityPx: 5_160_000, maxWidthPx: 65536 },
  // Colorlight cloud players
  { id: 'colorlight-a35', brand: 'Colorlight', model: 'A35', role: 'media', capacityPx: 350_000, maxWidthPx: 2048, maxHeightPx: 1200 },
  { id: 'colorlight-a100', brand: 'Colorlight', model: 'A100', role: 'media', capacityPx: 1_300_000, maxWidthPx: 4096, maxHeightPx: 2560 },
  { id: 'colorlight-a200', brand: 'Colorlight', model: 'A200', role: 'media', capacityPx: 2_300_000, maxWidthPx: 4096, maxHeightPx: 2560 },
  // NovaStar all-in-one video controllers (live input)
  { id: 'novastar-vx400', brand: 'NovaStar', model: 'VX400', role: 'controller', capacityPx: 2_600_000, maxWidthPx: 10240, maxHeightPx: 8192, ethernetPorts: 4 },
  { id: 'novastar-vx600', brand: 'NovaStar', model: 'VX600', role: 'controller', capacityPx: 3_900_000, maxWidthPx: 10240, maxHeightPx: 8192, ethernetPorts: 6 },
  { id: 'novastar-vx1000', brand: 'NovaStar', model: 'VX1000', role: 'controller', capacityPx: 6_500_000, maxWidthPx: 10240, maxHeightPx: 8192, ethernetPorts: 10 },
  { id: 'novastar-vx16s', brand: 'NovaStar', model: 'VX16s', role: 'controller', capacityPx: 10_400_000, maxWidthPx: 16384, ethernetPorts: 16 }
];

export const PLAYER_BRANDS: readonly PlayerBrand[] = ['NovaStar', 'Huidu', 'Colorlight'];

/** Whether one unit can drive a wall of this resolution (capacity and maximum width/height). */
export const playerFits = (player: LEDPlayer, widthPx: number, heightPx: number) =>
  widthPx * heightPx <= player.capacityPx &&
  (!player.maxWidthPx || widthPx <= player.maxWidthPx) &&
  (!player.maxHeightPx || heightPx <= player.maxHeightPx);

/** Gigabit Ethernet outputs the wall needs, whichever unit drives it. */
export const ethernetPortsNeeded = (widthPx: number, heightPx: number) =>
  Math.max(1, Math.ceil((widthPx * heightPx) / PIXELS_PER_GIGABIT_PORT));

export interface PlayerRecommendation {
  brand: PlayerBrand;
  role: PlayerRole;
  /** Smallest fitting unit, or undefined when the wall exceeds every unit of this brand and role. */
  player?: LEDPlayer;
}

/** Smallest fitting media player per brand and the smallest fitting live video controller. */
export const recommendPlayers = (widthPx: number, heightPx: number): PlayerRecommendation[] => {
  const pick = (brand: PlayerBrand, role: PlayerRole) =>
    LED_PLAYERS
      .filter(p => p.brand === brand && p.role === role && playerFits(p, widthPx, heightPx))
      .sort((a, b) => a.capacityPx - b.capacityPx)[0];
  return [
    ...PLAYER_BRANDS.map(brand => ({ brand, role: 'media' as const, player: pick(brand, 'media') })),
    { brand: 'NovaStar', role: 'controller', player: pick('NovaStar', 'controller') }
  ];
};

/** Screen area in m² one unit drives at this exact pitch (capacity × pitch²). */
export const playerAreaM2 = (player: LEDPlayer, pitchMm: number) =>
  Math.round(player.capacityPx * (pitchMm / 1000) ** 2 * 10) / 10;

/** Short English list for the AI assistant's fact sheet. */
export const playerFactSheet = () => [
  `LED players and controllers we configure (loading capacity; ≈${PIXELS_PER_GIGABIT_PORT.toLocaleString('en-US')} px per Gigabit port at 8-bit 60 Hz):`,
  ...LED_PLAYERS.map(p => `- ${p.brand} ${p.model} (${p.role === 'media' ? 'media player, USB/Wi-Fi/4G/cloud' : 'video controller, live HDMI input'}): ${p.capacityPx.toLocaleString('en-US')} px${p.maxWidthPx ? `, max width ${p.maxWidthPx}${p.maxHeightPx ? ` / height ${p.maxHeightPx}` : ''} px` : ''}`)
].join('\n');

const mp = (px: number) => `${(px / 1_000_000).toFixed(px % 1_000_000 === 0 ? 0 : 2).replace(/\.?0+$/, '')}M px`;

/** English one-liner for quotes and the sales desk: NovaStar media player plus live controller. */
export const playerSummaryEnglish = (widthPx: number, heightPx: number) => {
  const recs = recommendPlayers(widthPx, heightPx);
  const media = recs.find(r => r.role === 'media' && r.brand === 'NovaStar')?.player;
  const controller = recs.find(r => r.role === 'controller')?.player;
  const parts = [
    media ? `Media player: NovaStar ${media.model} (${mp(media.capacityPx)})` : undefined,
    controller ? `Live controller: NovaStar ${controller.model} (${mp(controller.capacityPx)}, ${controller.ethernetPorts} ports)` : undefined
  ].filter(Boolean);
  return parts.length
    ? parts.join(' · ')
    : `Exceeds a single unit (${mp(widthPx * heightPx)}); multiple processors or a modular system required`;
};
