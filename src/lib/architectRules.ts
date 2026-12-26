/**
 * Picks a catalog module for the AI planner's rule-based estimate, from the venue, the ambient
 * light and the closest viewer distance (about 1 m per mm of pitch). Shared by the browser
 * planner and the server fallback so both recommend the same module.
 */
export interface ArchitectModuleChoice {
  specId: string;
  platform: string;
  packaging: string;
}

export function pickArchitectModule(venueType: string, ambientLight: string, closestAudienceDist: number): ArchitectModuleChoice {
  const d = closestAudienceDist;
  if (venueType === 'dooh' || ambientLight === 'ambientOutdoor') {
    return {
      specId: d <= 5 ? 'p4-out' : d <= 7 ? 'p5-out' : d <= 10 ? 'p6-out' : d <= 14 ? 'p8-out' : 'p10-out',
      platform: 'DEMAQ Horizon-DOOH (Outdoor, 5,000+ nits)',
      packaging: 'SMD High-Brightness Outdoor',
    };
  }
  if (venueType === 'club') {
    return {
      specId: d <= 2.2 ? 'p2.0-gob' : 'p2.5-gob',
      platform: 'DEMAQ Shield-GOB Nightlife Pro',
      packaging: 'GOB Optical Epoxy (Protects LEDs from Knocks, Vibration & Liquid Splashes)',
    };
  }
  if (venueType === 'lounge') {
    const specId = d <= 1.8 ? 'p1.2-cob' : d <= 2.5 ? 'p1.8-cob' : 'p2.0-gob';
    return {
      specId,
      platform: specId.endsWith('cob') ? 'DEMAQ Nova-Pitch COB VIP Lounge Matrix' : 'DEMAQ Shield-GOB VIP Lounge Matrix',
      packaging: 'High-Contrast Black Surface (Warm Ambient Dimming & Anti-Glare)',
    };
  }
  if (venueType === 'restaurant') {
    return {
      specId: d <= 2.0 ? 'p1.8-gob' : 'p2.5-gob',
      platform: 'DEMAQ Slim-Profile Commercial GOB (Dining Series)',
      packaging: 'Wipe-Clean Anti-Reflective Optical Epoxy Surface',
    };
  }
  if (venueType === 'sportsbar') {
    return {
      specId: d <= 2.5 ? 'p2.5-gob' : 'p3-gob',
      platform: 'DEMAQ Shield-GOB 3840Hz Sports Display',
      packaging: 'High-Refresh 3,840Hz GOB (Smooth Fast Sports & Wide Viewing Angle)',
    };
  }
  if (d <= 2.8) {
    return {
      specId: d <= 1.8 ? 'p1.2-cob' : 'p1.8-cob',
      platform: 'DEMAQ Nova-Pitch COB (Custom Import)',
      packaging: 'COB (Flip-Chip Chip-On-Board)',
    };
  }
  return {
    specId: 'p2.5-gob',
    platform: 'DEMAQ Shield-GOB (In-Stock Ethiopia)',
    packaging: 'Glue-On-Board (GOB Optical Epoxy Surface Protection)',
  };
}
