// Paths use the `/src/assets/images/<file>` convention that the frontend's resolveImageSrc()
// maps to fingerprinted bundle URLs. Every file listed here must exist in src/assets/images.
export const CONTENT_IMAGES = {
  worship: '/src/assets/images/demaq_sanctuary_worship_1793720829466.webp',
  outdoor: '/src/assets/images/led_outdoor_dooh_bole_1793718498687.webp',
  boardroom: '/src/assets/images/demaq_boardroom_kazanchis_1793720831641.webp',
  concert: '/src/assets/images/demaq_concert_millennium_1793720831799.webp',
  xr: '/src/assets/images/led_virtual_xr_real_1790853110437.webp',
  retail: '/src/assets/images/led_retail_flexible_real_1790853123520.webp',
  control_room: '/src/assets/images/demaq_soc_command_center_1793720831085.webp',
  stage: '/src/assets/images/led_hero_curved_stage_realistic_1790852865200.webp'
} as const;

export function getContentImage(category?: string, context = ''): string {
  const text = `${category || ''} ${context}`.toLowerCase();
  if (/\b(worship|church|sanctuary|cathedral)\b/.test(text)) return CONTENT_IMAGES.worship;
  if (/\b(outdoor|billboard|dooh|signage)\b/.test(text)) return CONTENT_IMAGES.outdoor;
  if (/\b(concert|arena|event|rental|stage|staging)\b/.test(text)) return CONTENT_IMAGES.concert;
  if (/\b(xr|virtual production|cinema|studio)\b/.test(text)) return CONTENT_IMAGES.xr;
  if (/\b(retail|mall|store|shopping)\b/.test(text)) return CONTENT_IMAGES.retail;
  if (/\b(control[ _]room|soc|noc|operations center)\b/.test(text)) return CONTENT_IMAGES.control_room;
  if (/\b(boardroom|conference|corporate|office|meeting)\b/.test(text)) return CONTENT_IMAGES.boardroom;
  return CONTENT_IMAGES.stage;
}
