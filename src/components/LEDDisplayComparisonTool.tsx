import React, { useState } from 'react';
import { Layers, Check, Zap, Truck, Clock, Plus, Cpu, Monitor } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { fill, useSectionText } from '../i18n/sectionText';
import { comparisonText } from '../i18n/sections/comparison';
import { LED_PLAYERS, type PlayerBrand, type PlayerRole } from '../data/ledPlayers';
import { CABINET_FORMATS, exactPitchMm, grayscaleLabel, moduleById, pitchCode, type LEDModuleSpec, type ModuleTechnology } from '../data/ledModules';
import { useModuleStock } from '../hooks/useModuleStock';
import { moduleText } from '../i18n/sections/modules';
import { comparisonValuesText } from '../i18n/sections/planning';

export type ComparisonCategory = 'fixed' | 'rental' | 'systems';

export interface DisplaySpecModel {
  id: string;
  spec: LEDModuleSpec;
  name: string;
  tagline: string;
  categoryType: 'fixed' | 'rental';
  pitch: string;
  pixelDensity: string;
  packaging: string;
  refreshRate: string;
  contrast: string;
  brightness: string;
  protection: string;
  impactResistance: string;
  powerAvg: string;
  powerPeak: string;
  idealVenues: string;
  isPopular?: boolean;
}

export interface SystemEcosystemModel {
  id: string;
  brand: string;
  tagline: string;
  primaryControllers: string;
  receivingCards: string;
  maxPixelCap: string;
  portsGigabit: string;
  softwareSuite: string;
  cloudPlatform: string;
  colorDepth: string;
  driverICSupport: string;
  audioHandling: string;
  mobileControl: string;
  addisStockStatus: string;
  idealUseCases: string;
  isIndustryStandard?: boolean;
}

interface ModelEntry {
  specId: string;
  series: string;
  suffix?: string;
  tagline: string;
  impactResistance: string;
  idealVenues: string;
  isPopular?: boolean;
}

/** Typical native contrast by packaging; matte-black COB and glue-coated GOB beat bare SMD. */
const TYPICAL_CONTRAST: Record<ModuleTechnology, string> = {
  SMD: '4,000 : 1',
  GOB: '5,000 : 1',
  COB: '10,000 : 1',
  DIP: ''
};

const num = (value: number) => value.toLocaleString('en-US');

/** Turns a catalog module plus series copy into a comparison column; every spec figure comes from the catalog. */
function buildModel(entry: ModelEntry, categoryType: DisplaySpecModel['categoryType']): DisplaySpecModel {
  const spec = moduleById(entry.specId);
  if (!spec) throw new Error(`Unknown LED module ${entry.specId}`);
  const mm = exactPitchMm(spec);
  const code = pitchCode(spec);
  const [lo, hi] = spec.brightnessNits;
  const cabinets = spec.cabinets.map(id => `${CABINET_FORMATS[id].widthMm} × ${CABINET_FORMATS[id].heightMm} mm`).join(' / ');
  return {
    id: spec.id,
    spec,
    name: [entry.series, code, entry.suffix].filter(Boolean).join(' '),
    tagline: entry.tagline,
    categoryType,
    pitch: `${code} (${mm} mm)`,
    pixelDensity: `${num(Math.round(1e6 / (mm * mm)))} px / m²`,
    packaging: categoryType === 'rental' ? cabinets : spec.ledPackage,
    refreshRate: spec.refreshHz.map(hz => `${num(hz)} Hz`).join(' / '),
    contrast: TYPICAL_CONTRAST[spec.technology],
    brightness: `${num(lo)} – ${num(hi)} nits`,
    protection: spec.ipRating,
    impactResistance: entry.impactResistance,
    powerAvg: `${spec.powerWPerM2.avg} W / m²`,
    powerPeak: `${spec.powerWPerM2.max} W / m²`,
    idealVenues: entry.idealVenues,
    isPopular: entry.isPopular
  };
}

const FIXED_MODELS: DisplaySpecModel[] = ([
  {
    specId: 'p1.2-cob',
    series: 'DEMAQ Nova-Pitch COB',
    tagline: 'Finest-Pitch Flip-Chip COB for Control Rooms & Studios',
    impactResistance: 'Encapsulated surface, no exposed lamps',
    idealVenues: 'Boardrooms, control rooms, TV studios'
  },
  {
    specId: 'p1.5-cob',
    series: 'DEMAQ Nova-Pitch COB',
    tagline: 'High-Density COB Control Room Standard',
    impactResistance: 'Encapsulated surface, anti-static',
    idealVenues: 'Bank Command Centers, Traffic Control, Security Operations',
    isPopular: true
  },
  {
    specId: 'p1.8-cob',
    series: 'DEMAQ Nova-Pitch COB',
    tagline: 'Cost-Effective Fine-Pitch Flip-Chip COB Display',
    impactResistance: 'Encapsulated surface, resists knocks',
    idealVenues: 'Luxury Conference Rooms, High-End Retail Flagships'
  },
  {
    specId: 'p2.5-gob',
    series: 'DEMAQ Shield-GOB',
    tagline: 'Optical Epoxy Armored Commercial & Worship Display',
    impactResistance: 'Glue coat protects lamps from knocks and cleaning',
    idealVenues: 'Churches, Auditoriums, Malls, Supermarkets, Schools',
    isPopular: true
  },
  {
    specId: 'p3-gob',
    series: 'DEMAQ Shield-GOB',
    tagline: 'Rugged Commercial Epoxy Display for Large Sanctuaries',
    impactResistance: 'Glue coat protects lamps from knocks and cleaning',
    idealVenues: 'Houses of Worship, Multipurpose Halls, Sports Lounges'
  },
  {
    specId: 'p4-smd',
    series: 'DEMAQ Fixed-SMD',
    tagline: 'Standard Indoor Commercial Large-Scale Video Wall',
    impactResistance: 'Standard SMD; mount out of reach',
    idealVenues: 'Hotel Atriums, Exhibition Centers, Gymnasiums'
  },
  {
    specId: 'p5-out',
    series: 'DEMAQ Horizon-DOOH',
    tagline: 'High-Brightness Outdoor Commercial Billboard',
    impactResistance: 'Sealed steel or aluminium cabinet',
    idealVenues: 'Building Facades, Shopping Plaza Pylons, Stadium Scoreboards',
    isPopular: true
  },
  {
    specId: 'p8-out',
    series: 'DEMAQ Horizon-DOOH',
    tagline: 'Highway & Long-Distance Billboard Matrix',
    impactResistance: 'Sealed steel or aluminium cabinet',
    idealVenues: 'Expressways, Roundabouts, Toll Stations, Airport Roads'
  },
  {
    specId: 'p10-out',
    series: 'DEMAQ Horizon-DOOH',
    tagline: 'Massive Distance Outdoor Pylon & Stadium Wall',
    impactResistance: 'Sealed steel or aluminium cabinet',
    idealVenues: 'Mega Highway Gantries, Football Stadium Exterior Walls'
  }
] satisfies ModelEntry[]).map(entry => buildModel(entry, 'fixed'));

const RENTAL_MODELS: DisplaySpecModel[] = ([
  {
    specId: 'p1.9-rental',
    series: 'DEMAQ Apex-Rental',
    suffix: 'Ultra',
    tagline: 'Broadcast Studio & XR Virtual Production Stage',
    impactResistance: 'Flight-case packed, corner protectors',
    idealVenues: 'Film XR Stages, Corporate Keynotes, TV Broadcast Sets'
  },
  {
    specId: 'p2.6-rental',
    series: 'DEMAQ Apex-Rental',
    suffix: 'Curve-Lock',
    tagline: 'Fast-Rigging Touring Cabinet with -10° to +10° Arc Curve',
    impactResistance: 'Quick-lock latches, flight-case packed',
    idealVenues: 'Indoor Concerts, Award Galas, Fashion Shows, Conferences',
    isPopular: true
  },
  {
    specId: 'p2.9-rental',
    series: 'DEMAQ Apex-Rental',
    suffix: 'Event-Pro',
    tagline: 'Workhorse Touring Screen for Staging & Concerts',
    impactResistance: 'Quick-lock latches, flight-case packed',
    idealVenues: 'Corporate Conventions, Church Conferences, Music Festivals'
  },
  {
    specId: 'p3.9-rental-out',
    series: 'DEMAQ Apex-Rental',
    suffix: 'All-Weather',
    tagline: 'Indoor/Outdoor Dual-Use Rainproof Touring System',
    impactResistance: 'Hang and stack bars, flight-case packed',
    idealVenues: 'Outdoor Concerts, Rallies, Sports Fan Zones, Festivals',
    isPopular: true
  },
  {
    specId: 'p4.8-rental-out',
    series: 'DEMAQ Apex-Rental',
    suffix: 'Heavy-Touring',
    tagline: 'High-Power Sunlight Outdoor Touring Stage Screen',
    impactResistance: 'Hang and stack bars, flight-case packed',
    idealVenues: 'Stadium Stage Backdrops, Outdoor Political Rallies, Marathons'
  }
] satisfies ModelEntry[]).map(entry => buildModel(entry, 'rental'));

const ROLE_SHORT: Record<PlayerRole, string> = { sign: 'sign card', media: 'player', controller: 'sender/processor' };

/** Verified models from the player catalog with capacity, e.g. "Taurus TB1 player (0.65M)". */
const controllerLine = (brand: PlayerBrand) =>
  LED_PLAYERS.filter(p => p.brand === brand)
    .map(p => `${p.model} ${ROLE_SHORT[p.role]} (${p.role === 'sign' ? `${p.maxWidthPx}×${p.maxHeightPx} single colour` : `${+(p.capacityPx / 1_000_000).toFixed(2)}M`})`)
    .join(', ');

const SYSTEM_ECOSYSTEMS: SystemEcosystemModel[] = [
  {
    id: 'novastar',
    brand: 'NovaStar Control Ecosystem',
    tagline: 'Global Industry Benchmark for Video Processing & Screen Calibration',
    primaryControllers: controllerLine('NovaStar'),
    receivingCards: 'MRV208 (Standard), MRV416, Armor A5s Plus, Armor A8s, A10s Pro (18-bit+)',
    maxPixelCap: '650,000 Pixels per Gigabit Ethernet Port (Up to 10.4M on VX16s)',
    portsGigabit: '2 to 16 Gigabit RJ45 Outputs + 10G Optical SFP Fiber Ports',
    softwareSuite: 'NovaLCT (Hardware Mapping), SmartLCT (Creative Layout), V-Can (Switcher Control)',
    cloudPlatform: 'VNNOX Cloud & Taurus TB1/TB10 Plus/TB30/TB40/TB50/TB60 Media Players',
    colorDepth: '18-bit+ Grayscale, Chroma Calibration, HDR10 & HLG, Ultra-Low Latency',
    driverICSupport: 'Full Support: MBI5153, ICN2053, PWM5153, Chipone, Macroblock',
    audioHandling: '3.5mm Analog Audio In/Out + HDMI Embedded Audio Pass-Through',
    mobileControl: 'ViPlex Handy / ViPlex Express Mobile App for Taurus Series',
    addisStockStatus: 'IN-STOCK ADDIS ABABA: VX400, VX600, VX1000 & MRV208 Receiving Cards',
    idealUseCases: 'Video walls, churches, boardrooms, concerts, broadcast',
    isIndustryStandard: true
  },
  {
    id: 'colorlight',
    brand: 'Colorlight Control Ecosystem',
    tagline: 'High-Performance Video Processors with Superior Picture Enhancement',
    primaryControllers: controllerLine('Colorlight'),
    receivingCards: '5A-75B, 5A-75E (High-Speed), i5+, i9+ (18-bit High Grayscale)',
    maxPixelCap: '650,000 Pixels per Gigabit Port (4K@60Hz native processing on Z6 PRO)',
    portsGigabit: '2 to 16 Gigabit RJ45 Ports + 10G Optical Fiber Out',
    softwareSuite: 'LEDVISION (Mapping & Calibration), PlayerMaster, Colorlight iSet',
    cloudPlatform: 'Colorlight Cloud (Traffic & Media Clustering via C-Series Players)',
    colorDepth: 'Super-Resolution Upscaling, HDR10, Precise Color Management, 3D LUT',
    driverICSupport: 'Full Support: ICN2153, MBI5252, SUM2030, SM16380',
    audioHandling: 'HDMI/DVI Embedded Audio + Multi-Channel Output',
    mobileControl: 'LEDVISION Mobile App & Cloud Web Dashboard',
    addisStockStatus: 'IN-STOCK / IMPORT: X4e, X6 Series Controllers & 5A-75E Receiving Cards',
    idealUseCases: 'Commercial Billboards, High-End Corporate Displays, Retail Video Walls'
  },
  {
    id: 'huidu',
    brand: 'Huidu Control Ecosystem',
    tagline: 'Cost-Effective All-in-One Processors with Audio Extraction & Easy Mobile App',
    primaryControllers: controllerLine('Huidu'),
    receivingCards: 'HD-R512S, HD-R512T, HD-R516T, HD-R712 (HUB75 High-Density)',
    maxPixelCap: '650,000 Pixels per Gigabit Port (Up to 5.16M on the HD-A7 media player)',
    portsGigabit: '2 to 16 Gigabit RJ45 Outputs + HDMI 2.0 Loop',
    softwareSuite: 'HDPlayer (Simple Windows Mapping), HDSet, HD Show',
    cloudPlatform: 'XiaoHui Cloud (Free 4G/Cloud Server Clustering & Remote CMS)',
    colorDepth: '14-16 Bit Grayscale, Point-by-Point Brightness & Chroma Correction',
    driverICSupport: 'Full Support: DP3264, ICN2038S, SM16208, FM6124, MBI5024',
    audioHandling: 'Built-in 3.5mm Stereo Audio Output directly from USB/HDMI inputs',
    mobileControl: 'LedArt Mobile App (iOS / Android) for direct phone Wi-Fi video upload',
    addisStockStatus: 'IN-STOCK ADDIS ABABA: HD-VP410, HD-VP620, HD-R512S & Cloud Boxes',
    idealUseCases: 'Retail Stores, Shopping Malls, Restaurant Digital Signage, Small Churches'
  },
  {
    id: 'linsn',
    brand: 'Linsn Control Ecosystem',
    tagline: 'Pioneer Industrial Hardware Sender Cards with Superior Noise Immunity',
    primaryControllers: controllerLine('Linsn'),
    receivingCards: 'RV908M32 (Built-in 12x HUB75), RV901T, RV926, RV907',
    maxPixelCap: '655,360 Pixels per Port (1.31M on the TS802D sender)',
    portsGigabit: '2 to 12 Gigabit RJ45 Outputs + Fiber Optical Extender Support',
    softwareSuite: 'LEDStudio (Classic Industrial Mapping & Diagnostic Software)',
    cloudPlatform: 'Linsn Cloud Central Controller & Smart Hub',
    colorDepth: '16-bit Grayscale, Manual Hardware EDID Management, Refresh up to 3840Hz',
    driverICSupport: 'Full Support: MBI5038, ICN2053, SM16380, TC7258',
    audioHandling: 'Audio Transmission via Gigabit Cable + 3.5mm Audio Output',
    mobileControl: 'LEDStudio Mobile Tools',
    addisStockStatus: 'IN-STOCK: TS802D Sender Cards, RV908M Receiving Cards & Spare Hubs',
    idealUseCases: 'Outdoor Highway Gantries, Industrial Plant Status Displays, Harsh Power Grids'
  }
];

interface LEDDisplayComparisonToolProps {
  onSelectForCalculator?: (pitchSeries: string, specId?: string) => void;
  onNavigateToRFQ?: (seriesName: string, specId?: string) => void;
}

export const LEDDisplayComparisonTool: React.FC<LEDDisplayComparisonToolProps> = ({
  onSelectForCalculator,
  onNavigateToRFQ
}) => {
  const { theme, t } = useApp();
  const c = useSectionText(comparisonText);
  const tr = (text: string) => (c.phrases as Record<string, string>)[text] ?? text;
  const x = useSectionText(comparisonValuesText);
  const typical = (value: string) => fill(x.typical, { value });
  const resistance = (text: string) => (x.resistance as Record<string, string>)[text] ?? text;
  const packaging = (m: DisplaySpecModel) =>
    `${x.tech[m.spec.technology]} · ${m.packaging}${m.categoryType === 'rental' ? ` ${x.touringFrame}` : ''}`;
  const stock = useModuleStock();
  const mt = useSectionText(moduleText);
  const isLight = theme === 'light';

  // Category Tab: Fixed vs Rental vs Systems
  const [activeCategory, setActiveCategory] = useState<ComparisonCategory>('fixed');

  // Selected models for side-by-side comparison (max 3)
  const [selectedFixedIds, setSelectedFixedIds] = useState<string[]>([
    'p2.5-gob',
    'p1.5-cob',
    'p5-out'
  ]);

  const [selectedRentalIds, setSelectedRentalIds] = useState<string[]>([
    'p2.6-rental',
    'p3.9-rental-out',
    'p1.9-rental'
  ]);

  const [selectedSystemIds, setSelectedSystemIds] = useState<string[]>([
    'novastar',
    'huidu',
    'colorlight'
  ]);

  const toggleFixedModel = (id: string) => {
    if (selectedFixedIds.includes(id)) {
      if (selectedFixedIds.length > 1) {
        setSelectedFixedIds(selectedFixedIds.filter((m) => m !== id));
      }
    } else {
      if (selectedFixedIds.length < 3) {
        setSelectedFixedIds([...selectedFixedIds, id]);
      } else {
        setSelectedFixedIds([selectedFixedIds[1], selectedFixedIds[2], id]);
      }
    }
  };

  const toggleRentalModel = (id: string) => {
    if (selectedRentalIds.includes(id)) {
      if (selectedRentalIds.length > 1) {
        setSelectedRentalIds(selectedRentalIds.filter((m) => m !== id));
      }
    } else {
      if (selectedRentalIds.length < 3) {
        setSelectedRentalIds([...selectedRentalIds, id]);
      } else {
        setSelectedRentalIds([selectedRentalIds[1], selectedRentalIds[2], id]);
      }
    }
  };

  const toggleSystemModel = (id: string) => {
    if (selectedSystemIds.includes(id)) {
      if (selectedSystemIds.length > 1) {
        setSelectedSystemIds(selectedSystemIds.filter((m) => m !== id));
      }
    } else {
      if (selectedSystemIds.length < 3) {
        setSelectedSystemIds([...selectedSystemIds, id]);
      } else {
        setSelectedSystemIds([selectedSystemIds[1], selectedSystemIds[2], id]);
      }
    }
  };

  const activeFixedList = FIXED_MODELS.filter((m) => selectedFixedIds.includes(m.id));
  const activeRentalList = RENTAL_MODELS.filter((m) => selectedRentalIds.includes(m.id));
  const activeSystemList = SYSTEM_ECOSYSTEMS.filter((s) => selectedSystemIds.includes(s.id));

  return (
    <section
      id="comparison-matrix"
      className={`py-20 sm:py-24 border-y relative transition-colors duration-200 ${
        isLight ? 'bg-white border-slate-200 text-slate-800' : 'bg-slate-900/50 border-slate-800 text-slate-100'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-8">
          <div className="flex items-center gap-2 text-xs font-mono text-cyan-600 dark:text-cyan-400 font-bold mb-2 uppercase tracking-wider">
            <Layers className="w-4 h-4 text-cyan-500" />
            <span>{t.comparison.tag}</span>
            <span>· {c.tag}</span>
          </div>

          <h2 className={`text-xl sm:text-2xl lg:text-3xl font-extrabold font-display tracking-tight [text-wrap:balance] ${
            isLight ? 'text-slate-900' : 'text-white'
          }`}>
            {t.comparison.title}
          </h2>

          <p className={`mt-3 text-sm sm:text-base leading-relaxed ${
            isLight ? 'text-slate-600' : 'text-slate-300'
          }`}>
            {c.intro}
          </p>
        </div>

        {/* 3 Main Comparison Category Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-6 border-b pb-4 border-slate-200 dark:border-slate-800">
          <button
            type="button"
            onClick={() => setActiveCategory('fixed')}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all cursor-pointer ${
              activeCategory === 'fixed'
                ? 'bg-cyan-700 text-white shadow-sm'
                : isLight
                ? 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                : 'bg-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            <Monitor className="w-4 h-4" />
            <span>{c.tabFixed}</span>
            <span className="text-[10px] px-1.5 py-0.2 rounded bg-black/15 font-mono">{FIXED_MODELS.length}</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveCategory('rental')}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all cursor-pointer ${
              activeCategory === 'rental'
                ? 'bg-cyan-700 text-white shadow-sm'
                : isLight
                ? 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                : 'bg-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            <Zap className="w-4 h-4" />
            <span>{c.tabRental}</span>
            <span className="text-[10px] px-1.5 py-0.2 rounded bg-black/15 font-mono">{RENTAL_MODELS.length}</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveCategory('systems')}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all cursor-pointer ${
              activeCategory === 'systems'
                ? 'bg-cyan-700 text-white shadow-sm'
                : isLight
                ? 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                : 'bg-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            <Cpu className="w-4 h-4" />
            <span>{c.tabSystems}</span>
            <span className="text-[10px] px-1.5 py-0.2 rounded bg-black/15 font-mono">{fill(c.systemsCount, { count: 4 })}</span>
          </button>
        </div>

        {/* 1. FIXED INSTALLATION COMPARISON VIEW */}
        {activeCategory === 'fixed' && (
          <div>
            {/* Model Selector Bar */}
            <div className={`p-4 rounded-2xl border mb-6 flex flex-wrap items-center justify-between gap-3 ${
              isLight ? 'bg-slate-50 border-slate-200' : 'bg-slate-950/80 border-slate-800'
            }`}>
              <div className="text-xs font-bold font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {c.selectFixed}
              </div>

              <div className="flex flex-wrap gap-1.5">
                {FIXED_MODELS.map((model) => {
                  const isSelected = selectedFixedIds.includes(model.id);
                  return (
                    <button
                      key={model.id}
                      onClick={() => toggleFixedModel(model.id)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-mono transition-all cursor-pointer flex items-center gap-1 border ${
                        isSelected
                          ? isLight
                            ? 'bg-cyan-700 border-cyan-700 text-white font-bold shadow-2xs'
                            : 'bg-cyan-500/20 border-cyan-400 text-cyan-200 font-bold'
                          : isLight
                          ? 'bg-white border-slate-300 text-slate-700 hover:bg-slate-100'
                          : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                      }`}
                    >
                      {isSelected ? <Check className="w-3 h-3 text-white" /> : <Plus className="w-3 h-3" />}
                      <span>{model.pitch}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Comparison Matrix Table Card */}
            <div className={`rounded-2xl border overflow-x-auto transition-all ${
              isLight ? 'bg-white/80 backdrop-blur-xl border-slate-300/80 text-slate-900 shadow-xl shadow-slate-900/8 ring-1 ring-slate-900/5' : 'bg-slate-950 border-slate-800 text-slate-100 shadow-xl shadow-black/50'
            }`}>
              <table className="w-full text-left border-collapse min-w-[760px]">
                <thead>
                  <tr className={`border-b ${isLight ? 'border-slate-200/80 bg-slate-100/60 backdrop-blur-md' : 'border-slate-800 bg-slate-900/60'}`}>
                    <th className={`p-4 sm:p-5 text-xs font-mono font-bold uppercase tracking-wider w-1/4 ${
                      isLight ? 'text-slate-700' : 'text-slate-400'
                    }`}>
                      {c.specHeader}
                    </th>
                    {activeFixedList.map((m) => (
                      <th key={m.id} className="p-4 sm:p-5 w-1/4 align-top">
                        <div className="flex flex-col">
                          <div className="flex items-center gap-1.5 mb-1">
                            <span className={`text-[10px] font-mono px-2 py-0.5 rounded font-bold uppercase ${
                              stock(m.spec).availability === 'in_stock'
                                ? 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-400'
                                : 'bg-cyan-500/20 text-cyan-600 dark:text-cyan-300'
                            }`}>
                              {stock(m.spec).availability === 'in_stock' ? c.inStockAddis : c.importByOrder}
                            </span>
                            {m.isPopular && (
                              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-600 dark:text-amber-400 font-bold">
                                {c.popular}
                              </span>
                            )}
                          </div>
                          <span className={`text-base font-bold font-display ${isLight ? 'text-slate-900' : 'text-white'}`}>
                            {m.name}
                          </span>
                          <span className={`text-[11px] font-normal mt-0.5 leading-tight ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
                            {tr(m.tagline)}
                          </span>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody className={`divide-y text-xs ${isLight ? 'divide-slate-200' : 'divide-slate-800/80'}`}>
                  <tr>
                    <td className={`p-4 font-semibold ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>{c.rows.pitchDensity}</td>
                    {activeFixedList.map((m) => (
                      <td key={m.id} className="p-4 font-mono font-bold text-cyan-600 dark:text-cyan-400">
                        <div>{m.pitch}</div>
                        <div className="text-[11px] font-normal text-slate-500">{m.pixelDensity}</div>
                      </td>
                    ))}
                  </tr>

                  <tr>
                    <td className={`p-4 font-semibold ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>{c.rows.packaging}</td>
                    {activeFixedList.map((m) => (
                      <td key={m.id} className={`p-4 font-medium ${isLight ? 'text-slate-800' : 'text-slate-200'}`}>
                        {packaging(m)}
                      </td>
                    ))}
                  </tr>

                  <tr>
                    <td className={`p-4 font-semibold ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>{c.rows.scanRefresh}</td>
                    {activeFixedList.map((m) => (
                      <td key={m.id} className="p-4">
                        <div className="font-mono font-bold text-slate-900 dark:text-white">{typical(m.refreshRate)}</div>
                        <div className="text-[11px] text-slate-500 font-mono">{fill(x.scan, { scan: m.spec.scan, gray: grayscaleLabel(m.spec) })}</div>
                      </td>
                    ))}
                  </tr>

                  <tr>
                    <td className={`p-4 font-semibold ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>{c.rows.contrastBrightness}</td>
                    {activeFixedList.map((m) => (
                      <td key={m.id} className="p-4">
                        <div className="font-mono font-bold text-amber-600 dark:text-amber-400">{typical(m.brightness)}</div>
                        <div className="text-[11px] font-mono text-slate-500">{fill(x.contrast, { value: m.contrast ? typical(m.contrast) : x.notRated })}</div>
                      </td>
                    ))}
                  </tr>

                  <tr>
                    <td className={`p-4 font-semibold ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>{c.rows.protection}</td>
                    {activeFixedList.map((m) => (
                      <td key={m.id} className="p-4">
                        <span className={`font-semibold ${isLight ? 'text-slate-900' : 'text-white'}`}>{m.protection}</span>
                        <span className={`block text-[11px] mt-0.5 ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
                          {resistance(m.impactResistance)}
                        </span>
                      </td>
                    ))}
                  </tr>

                  <tr>
                    <td className={`p-4 font-semibold ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>{c.rows.power}</td>
                    {activeFixedList.map((m) => (
                      <td key={m.id} className={`p-4 font-mono ${isLight ? 'text-slate-800' : 'text-slate-200'}`}>
                        <div>{fill(x.average, { value: m.powerAvg })}</div>
                        <div className="text-[11px] text-slate-500">{fill(x.peak, { value: m.powerPeak })}</div>
                      </td>
                    ))}
                  </tr>

                  <tr>
                    <td className={`p-4 font-semibold ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>{c.rows.inventory}</td>
                    {activeFixedList.map((m) => (
                      <td key={m.id} className="p-4">
                        <div className="flex items-center gap-1.5 font-semibold">
                          {stock(m.spec).availability === 'in_stock' ? (
                            <Truck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                          ) : (
                            <Clock className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" />
                          )}
                          <span className={isLight ? 'text-slate-800' : 'text-slate-200'}>{stock(m.spec).leadText}</span>
                        </div>
                      </td>
                    ))}
                  </tr>

                  <tr>
                    <td className={`p-4 font-semibold ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>{c.rows.venues}</td>
                    {activeFixedList.map((m) => (
                      <td key={m.id} className={`p-4 text-[11px] leading-snug ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>
                        {tr(m.idealVenues)}
                      </td>
                    ))}
                  </tr>

                  <tr className={isLight ? 'bg-slate-50/80' : 'bg-slate-900/40'}>
                    <td className="p-4 font-semibold text-slate-400">{c.rows.action}</td>
                    {activeFixedList.map((m) => (
                      <td key={m.id} className="p-4">
                        <div className="flex flex-col gap-1.5">
                          {onSelectForCalculator && (
                            <button
                              onClick={() => onSelectForCalculator(m.name, m.id)}
                              className="w-full py-2 px-3 rounded-lg bg-cyan-700 hover:bg-cyan-800 text-white font-bold text-[11px] transition-colors cursor-pointer text-center shadow-xs"
                            >
                              {c.configureCalc}
                            </button>
                          )}
                          {onNavigateToRFQ && (
                            <button
                              onClick={() => onNavigateToRFQ(m.name, m.id)}
                              className={`w-full py-1.5 px-3 rounded-lg border text-[11px] font-semibold transition-colors cursor-pointer text-center ${
                                isLight
                                  ? 'bg-white hover:bg-slate-100 border-slate-300 text-slate-700'
                                  : 'bg-slate-800 hover:bg-slate-700 border-slate-700 text-slate-200'
                              }`}
                            >
                              {c.requestRfq}
                            </button>
                          )}
                        </div>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* 2. RENTAL & STAGING COMPARISON VIEW */}
        {activeCategory === 'rental' && (
          <div>
            {/* Model Selector Bar */}
            <div className={`p-4 rounded-2xl border mb-6 flex flex-wrap items-center justify-between gap-3 ${
              isLight ? 'bg-white/70 backdrop-blur-md border-slate-300/80 shadow-xs' : 'bg-slate-950/80 border-slate-800'
            }`}>
              <div className="text-xs font-bold font-mono uppercase tracking-wider text-slate-700 dark:text-slate-400">
                {c.selectRental}
              </div>

              <div className="flex flex-wrap gap-1.5">
                {RENTAL_MODELS.map((model) => {
                  const isSelected = selectedRentalIds.includes(model.id);
                  return (
                    <button
                      key={model.id}
                      onClick={() => toggleRentalModel(model.id)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-mono transition-all cursor-pointer flex items-center gap-1 border ${
                        isSelected
                          ? isLight
                            ? 'bg-cyan-700 border-cyan-700 text-white font-bold shadow-2xs'
                            : 'bg-cyan-500/20 border-cyan-400 text-cyan-200 font-bold'
                          : isLight
                          ? 'bg-white/80 border-slate-300 text-slate-700 hover:bg-white'
                          : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                      }`}
                    >
                      {isSelected ? <Check className="w-3 h-3 text-white" /> : <Plus className="w-3 h-3" />}
                      <span>{model.pitch}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Comparison Matrix Table Card */}
            <div className={`rounded-2xl border overflow-x-auto transition-all ${
              isLight ? 'bg-white/80 backdrop-blur-xl border-slate-300/80 text-slate-900 shadow-xl shadow-slate-900/8 ring-1 ring-slate-900/5' : 'bg-slate-950 border-slate-800 text-slate-100 shadow-xl shadow-black/50'
            }`}>
              <table className="w-full text-left border-collapse min-w-[760px]">
                <thead>
                  <tr className={`border-b ${isLight ? 'border-slate-200/80 bg-slate-100/60 backdrop-blur-md' : 'border-slate-800 bg-slate-900/60'}`}>
                    <th className={`p-4 sm:p-5 text-xs font-mono font-bold uppercase tracking-wider w-1/4 ${
                      isLight ? 'text-slate-700' : 'text-slate-400'
                    }`}>
                      {c.rows.rentalMetric}
                    </th>
                    {activeRentalList.map((m) => (
                      <th key={m.id} className="p-4 sm:p-5 w-1/4 align-top">
                        <div className="flex flex-col">
                          <div className="flex items-center gap-1.5 mb-1">
                            <span className={`text-[10px] font-mono px-2 py-0.5 rounded font-bold uppercase ${
                              stock(m.spec).availability === 'in_stock'
                                ? 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-400'
                                : 'bg-cyan-500/20 text-cyan-600 dark:text-cyan-300'
                            }`}>
                              {stock(m.spec).availability === 'in_stock' ? c.inStockStaging : c.importByOrder}
                            </span>
                          </div>
                          <span className={`text-base font-bold font-display ${isLight ? 'text-slate-900' : 'text-white'}`}>
                            {m.name}
                          </span>
                          <span className={`text-[11px] font-normal mt-0.5 leading-tight ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
                            {tr(m.tagline)}
                          </span>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody className={`divide-y text-xs ${isLight ? 'divide-slate-200' : 'divide-slate-800/80'}`}>
                  <tr>
                    <td className={`p-4 font-semibold ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>{c.rows.arrayDensity}</td>
                    {activeRentalList.map((m) => (
                      <td key={m.id} className="p-4 font-mono font-bold text-cyan-600 dark:text-cyan-400">
                        <div>{m.pitch}</div>
                        <div className="text-[11px] font-normal text-slate-500">{m.pixelDensity}</div>
                      </td>
                    ))}
                  </tr>

                  <tr>
                    <td className={`p-4 font-semibold ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>{c.rows.rigging}</td>
                    {activeRentalList.map((m) => (
                      <td key={m.id} className={`p-4 font-medium ${isLight ? 'text-slate-800' : 'text-slate-200'}`}>
                        {packaging(m)}
                      </td>
                    ))}
                  </tr>

                  <tr>
                    <td className={`p-4 font-semibold ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>{c.rows.cameraSync}</td>
                    {activeRentalList.map((m) => (
                      <td key={m.id} className="p-4">
                        <div className="font-mono font-bold text-emerald-600 dark:text-emerald-400">{typical(m.refreshRate)}</div>
                        <div className="text-[11px] text-slate-500 font-mono">{fill(x.scan, { scan: m.spec.scan, gray: grayscaleLabel(m.spec) })}</div>
                      </td>
                    ))}
                  </tr>

                  <tr>
                    <td className={`p-4 font-semibold ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>{c.rows.weatherproofing}</td>
                    {activeRentalList.map((m) => (
                      <td key={m.id} className="p-4">
                        <div className="font-mono font-bold text-amber-600 dark:text-amber-400">{typical(m.brightness)}</div>
                        <div className="text-[11px] font-semibold text-cyan-600 dark:text-cyan-300">{m.protection}</div>
                      </td>
                    ))}
                  </tr>

                  <tr>
                    <td className={`p-4 font-semibold ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>{c.rows.touring}</td>
                    {activeRentalList.map((m) => (
                      <td key={m.id} className={`p-4 text-[11px] ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>
                        {resistance(m.impactResistance)}
                      </td>
                    ))}
                  </tr>

                  <tr>
                    <td className={`p-4 font-semibold ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>{c.rows.power}</td>
                    {activeRentalList.map((m) => (
                      <td key={m.id} className={`p-4 font-mono ${isLight ? 'text-slate-800' : 'text-slate-200'}`}>
                        <div>{fill(x.average, { value: m.powerAvg })}</div>
                        <div className="text-[11px] text-slate-500">{fill(x.peak, { value: m.powerPeak })}</div>
                      </td>
                    ))}
                  </tr>

                  <tr>
                    <td className={`p-4 font-semibold ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>{c.rows.events}</td>
                    {activeRentalList.map((m) => (
                      <td key={m.id} className={`p-4 text-[11px] leading-snug ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>
                        {tr(m.idealVenues)}
                      </td>
                    ))}
                  </tr>

                  <tr className={isLight ? 'bg-slate-50/80' : 'bg-slate-900/40'}>
                    <td className="p-4 font-semibold text-slate-400">{c.rows.rentalAction}</td>
                    {activeRentalList.map((m) => (
                      <td key={m.id} className="p-4">
                        <div className="flex flex-col gap-1.5">
                          {onSelectForCalculator && (
                            <button
                              onClick={() => onSelectForCalculator(m.name, m.id)}
                              className="w-full py-2 px-3 rounded-lg bg-cyan-700 hover:bg-cyan-800 text-white font-bold text-[11px] transition-colors cursor-pointer text-center shadow-xs"
                            >
                              {c.configureRental}
                            </button>
                          )}
                          {onNavigateToRFQ && (
                            <button
                              onClick={() => onNavigateToRFQ(m.name, m.id)}
                              className={`w-full py-1.5 px-3 rounded-lg border text-[11px] font-semibold transition-colors cursor-pointer text-center ${
                                isLight
                                  ? 'bg-white hover:bg-slate-100 border-slate-300 text-slate-700'
                                  : 'bg-slate-800 hover:bg-slate-700 border-slate-700 text-slate-200'
                              }`}
                            >
                              {c.reserveStaging}
                            </button>
                          )}
                        </div>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeCategory !== 'systems' && (
          <p className={`mt-3 text-[11px] leading-snug ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>{mt.typicalNote}</p>
        )}

        {/* 3. DEVICES, CARDS & SYSTEMS COMPARISON VIEW */}
        {activeCategory === 'systems' && (
          <div>
            {/* System Selector Bar */}
            <div className={`p-4 rounded-2xl border mb-6 flex flex-wrap items-center justify-between gap-3 ${
              isLight ? 'bg-slate-50 border-slate-200' : 'bg-slate-950/80 border-slate-800'
            }`}>
              <div className="text-xs font-bold font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {c.selectSystems}
              </div>

              <div className="flex flex-wrap gap-1.5">
                {SYSTEM_ECOSYSTEMS.map((sys) => {
                  const isSelected = selectedSystemIds.includes(sys.id);
                  return (
                    <button
                      key={sys.id}
                      onClick={() => toggleSystemModel(sys.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 border ${
                        isSelected
                          ? isLight
                            ? 'bg-cyan-700 border-cyan-700 text-white shadow-2xs'
                            : 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                          : isLight
                          ? 'bg-white border-slate-300 text-slate-700 hover:bg-slate-100'
                          : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                      }`}
                    >
                      {isSelected ? <Check className="w-3.5 h-3.5 text-white" /> : <Plus className="w-3.5 h-3.5" />}
                      <span>{sys.brand.split(' ')[0]}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Comparison Matrix Table Card */}
            <div className={`rounded-2xl border overflow-x-auto shadow-sm transition-colors ${
              isLight ? 'bg-white border-slate-200 text-slate-900' : 'bg-slate-950 border-slate-800 text-slate-100'
            }`}>
              <table className="w-full text-left border-collapse min-w-[780px]">
                <thead>
                  <tr className={`border-b ${isLight ? 'border-slate-200 bg-slate-50' : 'border-slate-800 bg-slate-900/60'}`}>
                    <th className={`p-4 sm:p-5 text-xs font-mono font-bold uppercase tracking-wider w-1/4 ${
                      isLight ? 'text-slate-700' : 'text-slate-400'
                    }`}>
                      {c.rows.ecosystem}
                    </th>
                    {activeSystemList.map((sys) => (
                      <th key={sys.id} className="p-4 sm:p-5 w-1/4 align-top">
                        <div className="flex flex-col">
                          <div className="flex items-center gap-1.5 mb-1">
                            <span className="text-[10px] font-mono px-2 py-0.5 rounded font-bold uppercase bg-cyan-500/20 text-cyan-600 dark:text-cyan-300">
                              {sys.brand.split(' ')[0]} Ecosystem
                            </span>
                            {sys.isIndustryStandard && (
                              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 font-bold">
                                {c.globalStandard}
                              </span>
                            )}
                          </div>
                          <span className={`text-base font-bold font-display ${isLight ? 'text-slate-900' : 'text-white'}`}>
                            {sys.brand}
                          </span>
                          <span className={`text-[11px] font-normal mt-0.5 leading-tight ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
                            {tr(sys.tagline)}
                          </span>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody className={`divide-y text-xs ${isLight ? 'divide-slate-200' : 'divide-slate-800/80'}`}>
                  <tr>
                    <td className={`p-4 font-semibold ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>{c.rows.processors}</td>
                    {activeSystemList.map((sys) => (
                      <td key={sys.id} className={`p-4 font-mono font-medium text-xs leading-relaxed ${isLight ? 'text-slate-800' : 'text-slate-200'}`}>
                        {sys.primaryControllers}
                      </td>
                    ))}
                  </tr>

                  <tr>
                    <td className={`p-4 font-semibold ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>{c.rows.receivingCards}</td>
                    {activeSystemList.map((sys) => (
                      <td key={sys.id} className="p-4 font-mono font-bold text-cyan-600 dark:text-cyan-400">
                        {sys.receivingCards}
                      </td>
                    ))}
                  </tr>

                  <tr>
                    <td className={`p-4 font-semibold ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>{c.rows.capacity}</td>
                    {activeSystemList.map((sys) => (
                      <td key={sys.id} className="p-4">
                        <div className="font-semibold text-slate-900 dark:text-white">{sys.maxPixelCap}</div>
                        <div className="text-[11px] text-slate-500 font-mono mt-0.5">{sys.portsGigabit}</div>
                      </td>
                    ))}
                  </tr>

                  <tr>
                    <td className={`p-4 font-semibold ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>{c.rows.software}</td>
                    {activeSystemList.map((sys) => (
                      <td key={sys.id} className={`p-4 font-medium ${isLight ? 'text-slate-800' : 'text-slate-200'}`}>
                        {sys.softwareSuite}
                      </td>
                    ))}
                  </tr>

                  <tr>
                    <td className={`p-4 font-semibold ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>{c.rows.cloud}</td>
                    {activeSystemList.map((sys) => (
                      <td key={sys.id} className={`p-4 text-[11px] ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>
                        {sys.cloudPlatform}
                      </td>
                    ))}
                  </tr>

                  <tr>
                    <td className={`p-4 font-semibold ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>{c.rows.color}</td>
                    {activeSystemList.map((sys) => (
                      <td key={sys.id} className="p-4 font-mono text-emerald-600 dark:text-emerald-400 font-semibold">
                        {sys.colorDepth}
                      </td>
                    ))}
                  </tr>

                  <tr>
                    <td className={`p-4 font-semibold ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>{c.rows.driverIc}</td>
                    {activeSystemList.map((sys) => (
                      <td key={sys.id} className="p-4 font-mono text-[11px] text-slate-500">
                        {sys.driverICSupport}
                      </td>
                    ))}
                  </tr>

                  <tr>
                    <td className={`p-4 font-semibold ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>{c.rows.audioApp}</td>
                    {activeSystemList.map((sys) => (
                      <td key={sys.id} className="p-4">
                        <div className="font-medium text-slate-900 dark:text-white">{sys.audioHandling}</div>
                        <div className="text-[11px] text-slate-500 mt-0.5">{sys.mobileControl}</div>
                      </td>
                    ))}
                  </tr>

                  <tr>
                    <td className={`p-4 font-semibold ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>{c.rows.stock}</td>
                    {activeSystemList.map((sys) => (
                      <td key={sys.id} className="p-4 font-mono text-[11px] font-bold text-amber-600 dark:text-amber-400">
                        {sys.addisStockStatus}
                      </td>
                    ))}
                  </tr>

                  <tr className={isLight ? 'bg-slate-50/80' : 'bg-slate-900/40'}>
                    <td className="p-4 font-semibold text-slate-400">{c.rows.integration}</td>
                    {activeSystemList.map((sys) => (
                      <td key={sys.id} className="p-4">
                        {onNavigateToRFQ && (
                          <button
                            onClick={() => onNavigateToRFQ(`${sys.brand} Controller & Card Integration`)}
                            className="w-full py-2 px-3 rounded-lg bg-cyan-700 hover:bg-cyan-800 text-white font-bold text-[11px] transition-colors cursor-pointer text-center shadow-xs"
                          >
                            {fill(c.inquireBrand, { brand: sys.brand.split(' ')[0] })}
                          </button>
                        )}
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
