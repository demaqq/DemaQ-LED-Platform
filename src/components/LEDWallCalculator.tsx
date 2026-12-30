import React, { useState, useMemo, useEffect, useCallback } from 'react';
import { LEDInquiry } from '../types';
import { Download, ArrowRight, Truck, Clock, Cpu, Magnet, Box, CheckCircle2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { fill, useSectionText } from '../i18n/sectionText';
import { calculatorText } from '../i18n/sections/calculator';
import { blocksToSpan, CABINET_FORMATS, COLOUR_ENGLISH, LED_MODULES, cabinetPowerW, exactPitchMm, grayscaleLabel, isSignModule, moduleById, moduleColour, modulesFor, nearestModule, pitchCode, refreshLabel, type CabinetFormatId, type LEDModuleSpec } from '../data/ledModules';
import { useModuleStock } from '../hooks/useModuleStock';
import { playerSummaryEnglish } from '../data/ledPlayers';
import { PlayerRecommendation } from './PlayerRecommendation';
import { moduleText } from '../i18n/sections/modules';

interface LEDWallCalculatorProps {
  onCaptureInquiry: (inquiry: Omit<LEDInquiry, 'id' | 'timestamp' | 'status'>) => Promise<void>;
  initialSelection?: {
    series?: string;
    widthM?: number;
    heightM?: number;
    pitch?: string;
    /** Catalog module id; when given it picks the matching series and pitch directly. */
    specId?: string;
  };
}

interface CabinetPreset {
  id: string;
  name: string;
  category: string;
  packagingTech: string;
  cabinet: CabinetFormatId;
  filter: Parameters<typeof modulesFor>[0];
  defaultPitchMm: number;
}

/** Cabinet series; their pitches, stock, weight and power come from the module catalog. */
const CABINET_PRESETS: CabinetPreset[] = [
  { id: 'shield-gob', name: 'DEMAQ Shield-GOB (P1.2 – P3 Indoor)', category: 'Commercial Retail / Houses of Worship', packagingTech: 'GOB (Glue-On-Board Epoxy Armor)', cabinet: 'indoor-640x480', filter: { technology: 'GOB', cabinet: 'indoor-640x480' }, defaultPitchMm: 2.5 },
  { id: 'commercial-smd', name: 'DEMAQ Commercial SMD (P1.2 – P5 Indoor)', category: 'Corporate, Education & Venues', packagingTech: 'SMD Black-Face LEDs', cabinet: 'indoor-640x480', filter: { technology: 'SMD', cabinet: 'indoor-640x480' }, defaultPitchMm: 2.5 },
  { id: 'nova-pitch-cob', name: 'DEMAQ Nova-Pitch (P1.2 – P1.8 COB)', category: 'Control rooms & boardrooms', packagingTech: 'COB (Flip-Chip Chip-On-Board)', cabinet: 'cob-600x337', filter: { technology: 'COB' }, defaultPitchMm: 1.25 },
  { id: 'apex-rental', name: 'DEMAQ Apex-Rental (P1.9 – P4.8 Staging)', category: 'Event Staging & Concert Touring', packagingTech: 'SMD / GOB Touring Aluminium', cabinet: 'rental-500x500', filter: { cabinet: 'rental-500x500' }, defaultPitchMm: 2.6 },
  { id: 'horizon-dooh', name: 'DEMAQ Horizon-DOOH (P4 – P10 Outdoor)', category: 'Outdoor Commercial Billboards & Stadiums', packagingTech: 'SMD High-Brightness IP65', cabinet: 'outdoor-960x960', filter: { environment: 'outdoor', cabinet: 'outdoor-960x960' }, defaultPitchMm: 4 }
];

/** Frameless installs use the standard 320 × 160 mm modules directly. */
const MODULAR_SPECS = LED_MODULES
  .filter(spec => spec.module.widthMm === 320 && spec.module.heightMm === 160)
  .slice()
  .sort((a, b) => exactPitchMm(a) - exactPitchMm(b) || a.environment.localeCompare(b.environment) || a.technology.localeCompare(b.technology));
const MODULE_AREA_M2 = 0.32 * 0.16;

const defaultSpecId = (preset: CabinetPreset) => nearestModule(preset.defaultPitchMm, preset.filter)?.id ?? '';

export const LEDWallCalculator: React.FC<LEDWallCalculatorProps> = ({ onCaptureInquiry, initialSelection }) => {
  const { theme, t } = useApp();
  const w = useSectionText(calculatorText);
  const tr = (text: string) => (w.phrases as Record<string, string>)[text] ?? text;
  const isLight = theme === 'light';

  // Mode: Standard Cabinet vs Frameless 32cm*16cm Direct Module
  const [calcMode, setCalcMode] = useState<'cabinet' | 'modular'>('cabinet');

  // Cabinet Mode States
  const [selectedPresetId, setSelectedPresetId] = useState<string>('shield-gob');
  const [selectedCabinetSpecId, setSelectedCabinetSpecId] = useState<string>('p2.5-gob');

  // Modular Mode States
  const [selectedModularSpecId, setSelectedModularSpecId] = useState<string>('p2.5-gob');

  const stock = useModuleStock();
  const mt = useSectionText(moduleText);
  const describe = useCallback((spec: LEDModuleSpec, showTech: boolean, showEnv: boolean) => {
    const status = stock(spec);
    return {
      spec,
      pitch: pitchCode(spec),
      tag: [showTech ? spec.technology : '', showEnv ? mt.env[spec.environment] : '', isSignModule(spec) ? `${mt.colour[moduleColour(spec)]} ${mt.signModule}` : ''].filter(Boolean).join(' · '),
      mm: exactPitchMm(spec),
      refresh: refreshLabel(spec),
      grayscale: grayscaleLabel(spec),
      availability: status.availability,
      leadTime: status.leadEnglish,
      leadText: status.leadText
    };
  }, [stock, mt]);
  const presets = useMemo(() => CABINET_PRESETS.map(preset => {
    const specs = modulesFor(preset.filter);
    const mixedTech = new Set(specs.map(spec => spec.technology)).size > 1;
    const mixedEnv = new Set(specs.map(spec => spec.environment)).size > 1;
    const cab = CABINET_FORMATS[preset.cabinet];
    return { ...preset, cabWidthMm: cab.widthMm, cabHeightMm: cab.heightMm, weightKgPerCab: cab.weightKg, availablePitches: specs.map(spec => describe(spec, mixedTech, mixedEnv)) };
  }), [describe]);
  const modularOptions = useMemo(() => MODULAR_SPECS.map(spec => describe(spec, true, true)), [describe]);

  // Sizing Targets
  const [targetWidthM, setTargetWidthM] = useState<number>(5.12);
  const [targetHeightM, setTargetHeightM] = useState<number>(2.88);

  // RFQ capture state
  const [showRfqForm, setShowRfqForm] = useState(false);
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [company, setCompany] = useState('');
  const [projectLocation] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    if (!initialSelection) return;

    if (initialSelection.widthM && initialSelection.widthM > 0) setTargetWidthM(initialSelection.widthM);
    if (initialSelection.heightM && initialSelection.heightM > 0) setTargetHeightM(initialSelection.heightM);

    const spec = initialSelection.specId ? moduleById(initialSelection.specId) : undefined;
    const specPreset = spec && CABINET_PRESETS.find(preset => modulesFor(preset.filter).some(s => s.id === spec.id));
    if (spec && specPreset) {
      setCalcMode('cabinet');
      setSelectedPresetId(specPreset.id);
      setSelectedCabinetSpecId(spec.id);
      return;
    }
    // Framed sign modules have no cabinet series: size them module by module.
    if (spec && MODULAR_SPECS.some(s => s.id === spec.id)) {
      setCalcMode('modular');
      setSelectedModularSpecId(spec.id);
      return;
    }

    const series = initialSelection.series?.toLowerCase() ?? '';
    const presetId = series.includes('outdoor') || series.includes('horizon') || series.includes('billboard')
      ? 'horizon-dooh'
      : series.includes('apex') || series.includes('rental') || series.includes('concert') || series.includes('staging')
      ? 'apex-rental'
      : series.includes('nova') || series.includes('cob') || series.includes('micro-led') || series.includes('control')
      ? 'nova-pitch-cob'
      : series.includes('flex') || series.includes('xr')
      ? 'apex-rental'
      : series.includes('shield') || series.includes('gob')
      ? 'shield-gob'
      : series.includes('smd') || series.includes('commercial')
      ? 'commercial-smd'
      : series;
    const matchedPreset = CABINET_PRESETS.find((preset) => preset.id === presetId);
    if (matchedPreset) {
      setCalcMode('cabinet');
      setSelectedPresetId(matchedPreset.id);

      const pitchValue = Number((initialSelection.pitch ?? initialSelection.series)?.match(/p\s*(\d+(?:\.\d+)?)/i)?.[1]);
      const matched = pitchValue ? nearestModule(pitchValue, matchedPreset.filter) : undefined;
      setSelectedCabinetSpecId(matched?.id ?? defaultSpecId(matchedPreset));
    }
  }, [initialSelection]); // App passes a new object per click, so re-selecting the same product re-applies it

  const activePreset = useMemo(() => {
    return presets.find(p => p.id === selectedPresetId) || presets[0];
  }, [presets, selectedPresetId]);

  const activeCabinetPitch = useMemo(() => {
    return activePreset.availablePitches.find(p => p.spec.id === selectedCabinetSpecId)
      || activePreset.availablePitches.find(p => p.spec.id === defaultSpecId(activePreset))
      || activePreset.availablePitches[0];
  }, [activePreset, selectedCabinetSpecId]);

  const activeModularPitch = useMemo(() => {
    const found = modularOptions.find(o => o.spec.id === selectedModularSpecId) || modularOptions[0];
    return {
      ...found,
      name: `${found.pitch} ${found.spec.environment === 'outdoor' ? 'Outdoor' : 'Indoor'} ${found.spec.technology}${isSignModule(found.spec) ? ` ${COLOUR_ENGLISH[moduleColour(found.spec)]} Sign` : ''} Module (32×16cm)`,
      packaging: `${found.spec.ledPackage} · ${found.spec.technology}${found.spec.hub ? ` · ${found.spec.hub}` : ''}`,
      weightKgPerMod: found.spec.environment === 'outdoor' ? 0.55 : 0.45,
      powerMaxWPerMod: +(found.spec.powerWPerM2.max * MODULE_AREA_M2).toFixed(1),
      powerAvgWPerMod: +(found.spec.powerWPerM2.avg * MODULE_AREA_M2).toFixed(1)
    };
  }, [modularOptions, selectedModularSpecId]);

  // Comprehensive Calculations
  const calc = useMemo(() => {
    if (calcMode === 'cabinet') {
      const cabW = activePreset.cabWidthMm / 1000;
      const cabH = activePreset.cabHeightMm / 1000;

      const unitsWide = Math.max(1, blocksToSpan(targetWidthM, activePreset.cabWidthMm));
      const unitsHigh = Math.max(1, blocksToSpan(targetHeightM, activePreset.cabHeightMm));
      const totalUnits = unitsWide * unitsHigh;

      const actualWidthM = +(unitsWide * cabW).toFixed(3);
      const actualHeightM = +(unitsHigh * cabH).toFixed(3);
      const actualAreaM2 = +(actualWidthM * actualHeightM).toFixed(2);

      const pitchMm = activeCabinetPitch.mm;
      const pixelsPerUnitW = Math.round(activePreset.cabWidthMm / pitchMm);
      const pixelsPerUnitH = Math.round(activePreset.cabHeightMm / pitchMm);

      const resolutionW = unitsWide * pixelsPerUnitW;
      const resolutionH = unitsHigh * pixelsPerUnitH;
      const totalPixels = resolutionW * resolutionH;

      const ratioVal = actualWidthM / actualHeightM;
      let aspectRatioStr = `${ratioVal.toFixed(2)} : 1`;
      const isStandard16_9 = Math.abs(ratioVal - 16 / 9) < 0.08;
      if (isStandard16_9) aspectRatioStr = '16 : 9 (Native 1080p/4K/8K)';
      else if (Math.abs(ratioVal - 21 / 9) < 0.1) aspectRatioStr = '21 : 9 (Ultrawide)';
      else if (Math.abs(ratioVal - 1) < 0.05) aspectRatioStr = '1 : 1 (Square)';

      const cabPower = cabinetPowerW(activeCabinetPitch.spec, CABINET_FORMATS[activePreset.cabinet]);
      const totalWeightKg = Math.round(totalUnits * activePreset.weightKgPerCab);
      const powerMaxKW = +((totalUnits * cabPower.max) / 1000).toFixed(1);
      const powerAvgKW = +((totalUnits * cabPower.avg) / 1000).toFixed(1);

      const minViewingDistM = +(pitchMm * 1.0).toFixed(1);
      const optViewingDistM = +(pitchMm * 2.5).toFixed(1);

      // Power Supplies & Receiving Cards for Cabinet Wall
      const receivingCardsCount = totalUnits; // 1 card per cabinet
      const powerSuppliesCount = totalUnits; // 1 PSU per cabinet

      // Controller selection by pixel capacity
      const recommendedController = playerSummaryEnglish(resolutionW, resolutionH);

      return {
        mode: 'cabinet' as const,
        colour: 'full' as const,
        pitchLabel: activeCabinetPitch.pitch,
        pitchMm,
        seriesName: activePreset.name,
        packagingTech: `${activePreset.packagingTech} · ${activeCabinetPitch.spec.ledPackage}`,
        unitsWide,
        unitsHigh,
        totalUnits,
        unitWidthMm: activePreset.cabWidthMm,
        unitHeightMm: activePreset.cabHeightMm,
        unitLabel: 'Cabinets',
        actualWidthM,
        actualHeightM,
        actualAreaM2,
        resolutionW,
        resolutionH,
        totalPixels,
        aspectRatio: aspectRatioStr,
        isStandard16_9,
        totalWeightKg,
        powerMaxKW,
        powerAvgKW,
        minViewingDistM,
        optViewingDistM,
        availability: activeCabinetPitch.availability,
        leadTime: activeCabinetPitch.leadTime,
        leadText: activeCabinetPitch.leadText,
        refresh: activeCabinetPitch.refresh,
        grayscale: activeCabinetPitch.grayscale,
        powerSuppliesCount,
        receivingCardsCount,
        magnetsCount: 0,
        recommendedController
      };
    } else {
      // MODULAR 32cm x 16cm (320mm x 160mm) FRAMLESS DIRECT MOUNT
      const modW = 0.32; // 32cm
      const modH = 0.16; // 16cm

      const unitsWide = Math.max(1, blocksToSpan(targetWidthM, 320));
      const unitsHigh = Math.max(1, blocksToSpan(targetHeightM, 160));
      const totalUnits = unitsWide * unitsHigh;

      const actualWidthM = +(unitsWide * modW).toFixed(3);
      const actualHeightM = +(unitsHigh * modH).toFixed(3);
      const actualAreaM2 = +(actualWidthM * actualHeightM).toFixed(2);

      const pitchMm = activeModularPitch.mm;
      const colour = moduleColour(activeModularPitch.spec);
      const pixelsPerUnitW = Math.round(320 / pitchMm);
      const pixelsPerUnitH = Math.round(160 / pitchMm);

      const resolutionW = unitsWide * pixelsPerUnitW;
      const resolutionH = unitsHigh * pixelsPerUnitH;
      const totalPixels = resolutionW * resolutionH;

      const ratioVal = actualWidthM / actualHeightM;
      let aspectRatioStr = `${ratioVal.toFixed(2)} : 1`;
      const isStandard16_9 = Math.abs(ratioVal - 16 / 9) < 0.08;
      if (isStandard16_9) aspectRatioStr = '16 : 9 (Native 1080p/4K/8K)';
      else if (Math.abs(ratioVal - 21 / 9) < 0.1) aspectRatioStr = '21 : 9 (Ultrawide)';
      else if (Math.abs(ratioVal - 1) < 0.05) aspectRatioStr = '1 : 1 (Square)';

      const totalWeightKg = Math.round(totalUnits * activeModularPitch.weightKgPerMod + (totalUnits * 0.15)); // including frame brackets
      const powerMaxKW = +((totalUnits * activeModularPitch.powerMaxWPerMod) / 1000).toFixed(1);
      const powerAvgKW = +((totalUnits * activeModularPitch.powerAvgWPerMod) / 1000).toFixed(1);

      const minViewingDistM = +(pitchMm * 1.0).toFixed(1);
      const optViewingDistM = +(pitchMm * 2.5).toFixed(1);

      // Hardware Bill of Materials for Frameless 32cm*16cm Module Installation
      // 1 MeanWell 5V 40A/60A PSU powers approximately 4-6 modules of 32x16cm
      const powerSuppliesCount = Math.ceil(totalUnits / 5);
      // 1 Receiving card (MRV208 / HD-R512S) can typically handle 8 to 16 modules (128x64 or 160x80 each)
      const modulesPerCard = pitchMm <= 2.0 ? 8 : 16;
      // Single/dual-colour HUB12 signs are driven directly by the sign card, with no receiving cards.
      const receivingCardsCount = colour === 'full' ? Math.ceil(totalUnits / modulesPerCard) : 0;
      // 4 High-Strength Magnetic Studs per 32x16cm module
      const magnetsCount = totalUnits * 4;

      // Controller selection by pixel capacity and colour type
      const recommendedController = playerSummaryEnglish(resolutionW, resolutionH, colour);

      return {
        mode: 'modular' as const,
        colour,
        pitchLabel: activeModularPitch.pitch,
        pitchMm,
        seriesName: activeModularPitch.name,
        packagingTech: activeModularPitch.packaging,
        unitsWide,
        unitsHigh,
        totalUnits,
        unitWidthMm: 320,
        unitHeightMm: 160,
        unitLabel: 'Modules (32×16cm)',
        actualWidthM,
        actualHeightM,
        actualAreaM2,
        resolutionW,
        resolutionH,
        totalPixels,
        aspectRatio: aspectRatioStr,
        isStandard16_9,
        totalWeightKg,
        powerMaxKW,
        powerAvgKW,
        minViewingDistM,
        optViewingDistM,
        availability: activeModularPitch.availability,
        leadTime: activeModularPitch.leadTime,
        leadText: activeModularPitch.leadText,
        refresh: activeModularPitch.refresh,
        grayscale: activeModularPitch.grayscale,
        powerSuppliesCount,
        receivingCardsCount,
        magnetsCount,
        recommendedController
      };
    }
  }, [calcMode, activePreset, activeCabinetPitch, activeModularPitch, targetWidthM, targetHeightM]);

  const handleApplyQuickPreset = (w: number, h: number) => {
    setTargetWidthM(w);
    setTargetHeightM(h);
  };

  const handleRfqSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName.trim() || !clientEmail.trim()) return;

    setIsSubmitting(true);
    setSubmitError(null);
    try {
      await onCaptureInquiry({
        clientName: clientName.trim().slice(0, 120),
        company: (company.trim() || 'Commercial Client').slice(0, 160),
        email: clientEmail.trim().toLowerCase().slice(0, 254),
        phone: '',
        application: calc.mode === 'cabinet' ? activePreset.category : 'Frameless Magnetic 32×16cm Module Installation',
        seriesInterest: calc.seriesName,
        pixelPitch: calc.pitchLabel,
        availabilityRequirement: calc.availability === 'in_stock' ? 'In-Stock Immediate (P2.5+)' : 'Custom Import by Order (<P2.5 / COB)',
        dimensionsWidthM: calc.actualWidthM,
        dimensionsHeightM: calc.actualHeightM,
        installationType: 'Wall Mounted',
        projectLocation: projectLocation || 'Worldwide Delivery',
        budgetRange: 'Engineering Quote Requested',
        details: `Calculated Configuration: ${calc.actualWidthM}m × ${calc.actualHeightM}m (${calc.actualAreaM2}m²), Resolution: ${calc.resolutionW}×${calc.resolutionH}px (${(calc.totalPixels / 1000000).toFixed(2)} MP), Array: ${calc.unitsWide}W × ${calc.unitsHigh}H (${calc.totalUnits} ${calc.unitLabel}). Controller: ${calc.recommendedController}, Power: ${calc.powerMaxKW}kW Max. Lead Time: ${calc.leadTime}`
      });
      setSubmitted(true);
    } catch (error) {
      console.error('Unable to submit calculator quote request:', error);
      setSubmitError(w.submitError);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDownloadSpecSheet = () => {
    const content = `# DEMAQ LED DISPLAY SYSTEMS - VIDEO WALL ENGINEERING REPORT
Report ID: DEMAQ-CALC-${Date.now()}
Date Generated: ${new Date().toISOString().slice(0, 10)}
Installation Mode: ${calc.mode === 'cabinet' ? 'Standard Die-Cast Aluminum Cabinets' : 'Frameless Magnetic Mount (Direct 32cm × 16cm Modules - No Cabinets)'}

## 1. HARDWARE SPECIFICATION & INVENTORY
- Product Series: ${calc.seriesName}
- Packaging Technology: ${calc.packagingTech}
- Pixel Pitch: ${calc.pitchLabel} (${calc.pitchMm} mm)
- Colour: ${COLOUR_ENGLISH[calc.colour]}
- Refresh Rate: ${calc.refresh} (typical)
- Grayscale: ${calc.grayscale} (typical, set by ${calc.colour === 'full' ? 'receiving card' : 'sign card'})
- Unit Dimension: ${calc.unitWidthMm}mm (W) × ${calc.unitHeightMm}mm (H)
- Unit Array: ${calc.unitsWide} Wide × ${calc.unitsHigh} High (${calc.totalUnits} ${calc.unitLabel} Total)
- Inventory Lead Time: ${calc.leadText}

## 2. OPTICAL & RESOLUTION METRICS
- Active Dimensions: ${calc.actualWidthM} m (W) × ${calc.actualHeightM} m (H)
- Total Active Surface Area: ${calc.actualAreaM2} m²
- Video Wall Resolution: ${calc.resolutionW} × ${calc.resolutionH} Pixels
- Total Pixel Count: ${calc.totalPixels.toLocaleString()} Pixels (${(calc.totalPixels / 1000000).toFixed(2)} MP)
- Aspect Ratio: ${tr(calc.aspectRatio)}
- Minimum Viewing Distance: ${calc.minViewingDistM} meters
- Optimal Viewing Distance: ${calc.optViewingDistM} meters

## 3. ELECTRICAL & AUXILIARY BILL OF MATERIALS
- Total System Net Weight: ~${calc.totalWeightKg} kg
- Maximum Power Load: ${calc.powerMaxKW} kW
- Average Operating Power: ${calc.powerAvgKW} kW
- 5V DC MeanWell Power Supplies: ~${calc.powerSuppliesCount} Units (5V 40A/60A)
- Receiving Cards Required: ${calc.receivingCardsCount ? `${calc.receivingCardsCount} Units (NovaStar MRV208 / Huidu HD-R512S)` : 'None (HUB12 modules driven directly by the sign card)'}
${calc.magnetsCount > 0 ? `- Magnetic Mounting Studs: ${calc.magnetsCount} Units (4 magnets per 32×16cm module)\n` : ''}- Recommended Video Processor: ${calc.recommendedController}

Generated by DEMAQ Video Wall Engineering Configurator.
`;

    const blob = new Blob([content], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `demaq-led-spec-${calc.actualWidthM}x${calc.actualHeightM}m.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <section
      id="calculator"
      className={`py-20 sm:py-24 border-y relative transition-colors duration-200 ${
        isLight ? 'bg-slate-50 border-slate-200 text-slate-800' : 'bg-slate-900/60 border-slate-800 text-slate-100'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-10">
          <div className="text-xs font-mono text-cyan-600 dark:text-cyan-400 mb-2 font-bold uppercase tracking-wider">
            01. {t.calc.title}
          </div>
          <h2 className={`text-lg sm:text-xl lg:text-2xl font-bold font-display tracking-tight [text-wrap:balance] ${
            isLight ? 'text-slate-900' : 'text-white'
          }`}>
            {t.calc.subtitle}
          </h2>
          <p className={`mt-3 text-sm sm:text-base leading-relaxed ${
            isLight ? 'text-slate-600' : 'text-slate-300'
          }`}>
            {w.intro}
          </p>
        </div>

        {/* Installation Mode Toggle (Cabinets vs Modular 32x16cm) */}
        <div className={`p-2 rounded-2xl border mb-8 max-w-2xl flex items-center gap-2 ${
          isLight ? 'bg-white border-slate-200 shadow-xs' : 'bg-slate-950 border-slate-800'
        }`}>
          <button
            type="button"
            onClick={() => setCalcMode('cabinet')}
            className={`flex-1 py-3 px-4 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
              calcMode === 'cabinet'
                ? 'bg-cyan-700 text-white shadow-sm'
                : isLight
                ? 'text-slate-600 hover:bg-slate-100'
                : 'text-slate-400 hover:text-white hover:bg-slate-900'
            }`}
          >
            <Box className="w-4 h-4" />
            <span>{w.modeCabinet}</span>
            <span className="hidden sm:inline text-[10px] font-mono">(640×480, 500×500)</span>
          </button>

          <button
            type="button"
            onClick={() => setCalcMode('modular')}
            className={`flex-1 py-3 px-4 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
              calcMode === 'modular'
                ? 'bg-gradient-to-r from-amber-500 to-cyan-600 text-slate-950 font-extrabold shadow-sm'
                : isLight
                ? 'text-slate-600 hover:bg-slate-100'
                : 'text-slate-400 hover:text-white hover:bg-slate-900'
            }`}
          >
            <Magnet className="w-4 h-4" />
            <span>{w.modeModular}</span>
            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-amber-400/20 text-amber-800 dark:text-amber-300">
              {w.modularNote}
            </span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Controls Column (7 Cols) */}
          <div className="lg:col-span-7 space-y-8">
            {/* Step 1: Mode Specific Platform Selection */}
            {calcMode === 'cabinet' ? (
              <div>
                <label className={`block text-xs font-semibold uppercase tracking-wider mb-3 ${
                  isLight ? 'text-slate-700' : 'text-slate-300'
                }`}>
                  {w.stepCabinet}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {presets.map((preset) => {
                    const isSelected = preset.id === selectedPresetId;
                    const isInStock = preset.availablePitches.some(p => p.availability === 'in_stock');

                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => {
                          setSelectedPresetId(preset.id);
                          setSelectedCabinetSpecId(defaultSpecId(preset));
                        }}
                        className={`p-3.5 text-left rounded-xl border transition-all cursor-pointer ${
                          isSelected
                            ? isLight
                              ? 'bg-cyan-50/80 border-cyan-500 text-cyan-950 ring-1 ring-cyan-500 shadow-sm'
                              : 'bg-cyan-950/50 border-cyan-400 text-white shadow-sm'
                            : isLight
                            ? 'bg-white border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                            : 'bg-slate-950/50 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className={`text-xs font-mono font-bold ${isLight ? 'text-cyan-700' : 'text-cyan-400'}`}>
                            {tr(preset.category)}
                          </span>
                          {isInStock ? (
                            <span className={`text-[10px] px-2 py-0.5 rounded font-mono font-semibold ${
                              isLight
                                ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                                : 'bg-emerald-500/20 text-emerald-300'
                            }`}>
                              {w.inStockBadge}
                            </span>
                          ) : (
                            <span className={`text-[10px] px-2 py-0.5 rounded font-mono ${
                              isLight
                                ? 'bg-cyan-100 text-cyan-800 border border-cyan-300'
                                : 'bg-cyan-500/20 text-cyan-300'
                            }`}>
                              {w.importBadge}
                            </span>
                          )}
                        </div>
                        <div className={`text-sm font-bold mt-1 ${isLight ? 'text-slate-900' : 'text-white'}`}>
                          {preset.name}
                        </div>
                        <div className={`text-[11px] mt-0.5 font-mono ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
                          {preset.packagingTech} · {preset.cabWidthMm}×{preset.cabHeightMm}mm
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className={`block text-xs font-semibold uppercase tracking-wider ${
                    isLight ? 'text-slate-700' : 'text-slate-300'
                  }`}>
                    {w.stepModular}
                  </label>
                  <span className="text-[11px] font-mono text-amber-500 font-bold flex items-center gap-1">
                    <Magnet className="w-3.5 h-3.5" /> {w.magneticService}
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {modularOptions.map((mOpt) => {
                    const isSelected = mOpt.spec.id === activeModularPitch.spec.id;
                    return (
                      <button
                        key={mOpt.spec.id}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => setSelectedModularSpecId(mOpt.spec.id)}
                        className={`p-3 text-left rounded-xl border transition-all cursor-pointer ${
                          isSelected
                            ? isLight
                              ? 'bg-amber-50/80 border-amber-500 text-amber-950 ring-1 ring-amber-500 shadow-sm'
                              : 'bg-amber-950/40 border-amber-400 text-white shadow-sm'
                            : isLight
                            ? 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                            : 'bg-slate-950/50 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-white'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-mono font-bold">{mOpt.pitch}</span>
                          <span className={`text-[9px] px-1.5 py-0.5 rounded font-mono font-bold ${
                            mOpt.availability === 'in_stock'
                              ? 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-300'
                              : 'bg-cyan-500/20 text-cyan-600 dark:text-cyan-300'
                          }`}>
                            {mt.badge[mOpt.availability]}
                          </span>
                        </div>
                        <div className="text-[10px] text-slate-500 mt-1 font-mono">
                          {mOpt.tag} · {mOpt.spec.module.pixelsW}×{mOpt.spec.module.pixelsH}px
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Step 2: Pitch Selector for Cabinet Mode */}
            {calcMode === 'cabinet' && (
              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className={`text-xs font-semibold uppercase tracking-wider ${
                    isLight ? 'text-slate-700' : 'text-slate-300'
                  }`}>
                    {fill(w.stepPitch, { name: activePreset.name })}
                  </label>
                  <div className="text-xs font-mono">
                    {activeCabinetPitch.availability === 'in_stock' ? (
                      <span className="text-emerald-600 dark:text-emerald-400 flex items-center gap-1 font-semibold">
                        <Truck className="w-3.5 h-3.5" /> {activeCabinetPitch.leadText}
                      </span>
                    ) : (
                      <span className="text-cyan-600 dark:text-cyan-400 flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" /> {activeCabinetPitch.leadText}
                      </span>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {activePreset.availablePitches.map((p) => {
                    const isSelected = p.spec.id === activeCabinetPitch.spec.id;
                    return (
                      <button
                        key={p.spec.id}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => setSelectedCabinetSpecId(p.spec.id)}
                        className={`p-3 text-center rounded-xl border transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-cyan-500 text-slate-950 border-cyan-500 font-bold shadow-sm'
                            : isLight
                            ? 'bg-white border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                            : 'bg-slate-950/50 border-slate-800 text-slate-300 hover:border-slate-700'
                        }`}
                      >
                        <div className="text-base font-mono">{p.pitch}</div>
                        {p.tag && <div className={`text-[10px] font-mono ${isSelected ? 'text-slate-950' : 'text-cyan-600 dark:text-cyan-400'}`}>{p.tag}</div>}
                        <div className={`text-[10px] mt-0.5 ${
                          isSelected ? 'text-slate-950 font-medium' : isLight ? 'text-slate-500' : 'text-slate-400'
                        }`}>
                          {p.availability === 'in_stock' ? w.pitchInStock : w.pitchImport}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Step 3: Screen Dimensions Sliders */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <label className={`text-xs font-semibold uppercase tracking-wider ${
                  isLight ? 'text-slate-700' : 'text-slate-300'
                }`}>
                  {calcMode === 'cabinet' ? '3.' : '2.'} {w.dimensions}
                </label>
                <div className="flex flex-wrap items-center gap-1.5 text-xs">
                  <span className="text-slate-600 dark:text-slate-400 text-[11px] font-medium">{w.quickRatios}</span>
                  {[
                    { label: '3.8×2.1m (175")', w: 3.84, h: 2.16 },
                    { label: '5.1×2.9m (230")', w: 5.12, h: 2.88 },
                    { label: '6.4×3.6m (290")', w: 6.40, h: 3.60 },
                    { label: '8.0×4.5m (360")', w: 7.68, h: 4.32 },
                  ].map((preset) => (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => handleApplyQuickPreset(preset.w, preset.h)}
                      className={`px-2 py-0.5 rounded text-[10px] font-mono border transition-colors cursor-pointer ${
                        isLight
                          ? 'bg-white hover:bg-slate-100 border-slate-300 text-slate-700'
                          : 'bg-slate-900 hover:bg-slate-800 border-slate-700 text-slate-300'
                      }`}
                    >
                      {preset.label.split(' ')[0]}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className={isLight ? 'text-slate-600' : 'text-slate-400'}>{w.targetWidth}</span>
                    <span className="font-mono font-bold text-cyan-600 dark:text-cyan-400">{targetWidthM.toFixed(2)} m ({Math.round(targetWidthM * 3.28084)} ft)</span>
                  </div>
                  <input
                    type="range"
                    aria-label={w.targetWidthAria}
                    min="1.6"
                    max="15.04"
                    step="0.16"
                    value={targetWidthM}
                    onChange={(e) => setTargetWidthM(parseFloat(e.target.value))}
                    className="w-full accent-cyan-500 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className={isLight ? 'text-slate-600' : 'text-slate-400'}>{w.targetHeight}</span>
                    <span className="font-mono font-bold text-cyan-600 dark:text-cyan-400">{targetHeightM.toFixed(2)} m ({Math.round(targetHeightM * 3.28084)} ft)</span>
                  </div>
                  <input
                    type="range"
                    aria-label={w.targetHeightAria}
                    min="0.96"
                    max="8.96"
                    step="0.16"
                    value={targetHeightM}
                    onChange={(e) => setTargetHeightM(parseFloat(e.target.value))}
                    className="w-full accent-cyan-500 cursor-pointer"
                  />
                </div>
              </div>
            </div>

            {/* Modular Frame Notice if in Modular Mode */}
            {calcMode === 'modular' && (
              <div className={`p-4 rounded-xl border text-xs leading-relaxed ${
                isLight ? 'bg-amber-50 border-amber-200 text-amber-950' : 'bg-amber-950/20 border-amber-800/40 text-amber-200'
              }`}>
                <div className="font-bold flex items-center gap-1.5 mb-1 text-amber-700 dark:text-amber-300">
                  <Magnet className="w-4 h-4" />
                  <span>{w.modularTitle}</span>
                </div>
                <p>
                  {w.modularBodyStart} <strong>{w.modularBodyStrong}</strong> {w.modularBodyEnd}
                </p>
              </div>
            )}
          </div>

          {/* Output & Engineering Metrics Column (5 Cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className={`p-6 sm:p-7 rounded-2xl border transition-colors relative overflow-hidden ${
              isLight ? 'bg-white border-slate-300 shadow-2xl shadow-slate-900/10 text-slate-900 ring-1 ring-slate-900/5' : 'bg-slate-950 border-slate-800 text-slate-100 shadow-2xl shadow-black/80'
            }`}>
              <div className="flex items-center justify-between border-b pb-4 mb-5 border-slate-200 dark:border-slate-800">
                <div>
                  <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-600 dark:text-cyan-400 font-bold">
                    {calc.mode === 'cabinet' ? w.cabinetSpecs : w.modularSpecs}
                  </span>
                  <h3 className="text-xl font-bold font-display mt-1 text-slate-900 dark:text-white">
                    {calc.actualWidthM}m × {calc.actualHeightM}m
                  </h3>
                </div>

                <div className="text-right">
                  <span className="text-[10px] font-mono text-slate-600 dark:text-slate-400 block font-medium">{w.inventoryStatus}</span>
                  <span className="text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400">
                    {calc.leadText}
                  </span>
                </div>
              </div>

              {/* Grid Metrics */}
              <div className="grid grid-cols-2 gap-3 mb-5 text-xs">
                <div className={`p-3 rounded-xl border ${isLight ? 'bg-white border-slate-300 shadow-xs' : 'bg-slate-900 border-slate-800'}`}>
                  <span className="text-[10px] font-mono text-slate-600 dark:text-slate-400 block font-medium">{w.arrayCount}</span>
                  <span className="text-sm font-bold font-mono text-cyan-600 dark:text-cyan-400">
                    {calc.unitsWide}W × {calc.unitsHigh}H
                  </span>
                  <span className="text-[10px] text-slate-600 dark:text-slate-400 block mt-0.5 font-medium">
                    {calc.totalUnits} {tr(calc.unitLabel)}
                  </span>
                </div>

                <div className={`p-3 rounded-xl border ${isLight ? 'bg-white border-slate-300 shadow-xs' : 'bg-slate-900 border-slate-800'}`}>
                  <span className="text-[10px] font-mono text-slate-600 dark:text-slate-400 block font-medium">{w.totalResolution}</span>
                  <span className="text-sm font-bold font-mono text-slate-900 dark:text-white">
                    {calc.resolutionW} × {calc.resolutionH} px
                  </span>
                  <span className="text-[10px] text-slate-600 dark:text-slate-400 block mt-0.5 font-medium">
                    {fill(w.megapixels, { mp: (calc.totalPixels / 1000000).toFixed(2) })}
                  </span>
                </div>

                <div className={`p-3 rounded-xl border ${isLight ? 'bg-white border-slate-300 shadow-xs' : 'bg-slate-900 border-slate-800'}`}>
                  <span className="text-[10px] font-mono text-slate-600 dark:text-slate-400 block font-medium">{w.aspectRatio}</span>
                  <span className="text-sm font-bold font-mono text-amber-600 dark:text-amber-500">
                    {tr(calc.aspectRatio)}
                  </span>
                  <span className="text-[10px] text-slate-600 dark:text-slate-400 block mt-0.5 font-medium">
                    {fill(w.totalArea, { area: calc.actualAreaM2 })}
                  </span>
                </div>

                <div className={`p-3 rounded-xl border ${isLight ? 'bg-white border-slate-300 shadow-xs' : 'bg-slate-900 border-slate-800'}`}>
                  <span className="text-[10px] font-mono text-slate-600 dark:text-slate-400 block font-medium">{w.electrical}</span>
                  <span className="text-sm font-bold font-mono text-slate-900 dark:text-white">
                    {fill(w.power, { avg: calc.powerAvgKW, peak: calc.powerMaxKW })}
                  </span>
                  <span className="text-[10px] text-slate-600 dark:text-slate-400 block mt-0.5 font-medium">
                    ~{Math.round((calc.powerMaxKW * 1000) / 220)}A @ 220V · Gen: ~{(calc.powerMaxKW * 1.25).toFixed(1)} kVA
                  </span>
                </div>
              </div>
              <p className="-mt-2 mb-5 text-[11px] leading-snug text-slate-600 dark:text-slate-400">{mt.typicalNote}</p>

              <PlayerRecommendation widthPx={calc.resolutionW} heightPx={calc.resolutionH} isLight={isLight} colour={calc.colour} />

              {/* Hardware Bill of Materials Box */}
              <div className={`p-3.5 rounded-xl border mb-5 text-xs ${
                isLight ? 'bg-slate-100/70 border-slate-300 shadow-xs text-slate-800' : 'bg-slate-900/80 border-slate-800 text-slate-200'
              }`}>
                <div className="font-bold font-mono text-[11px] text-cyan-600 dark:text-cyan-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <Cpu className="w-3.5 h-3.5" />
                  <span>{w.kit}</span>
                </div>
                <div className="space-y-1.5 font-mono text-[11px]">
                  <div className="flex justify-between">
                    <span className="text-slate-600 dark:text-slate-400">{w.psu}</span>
                    <span className="font-bold text-slate-900 dark:text-white">~{calc.powerSuppliesCount}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600 dark:text-slate-400">{w.receivingCards}</span>
                    <span className="font-bold text-slate-900 dark:text-white">{calc.receivingCardsCount}</span>
                  </div>
                  {calc.magnetsCount > 0 && (
                    <div className="flex justify-between">
                      <span className="text-slate-600 dark:text-slate-400">{w.studs}</span>
                      <span className="font-bold text-slate-900 dark:text-white">{calc.magnetsCount}</span>
                    </div>
                  )}
                  <div className="flex justify-between gap-3">
                    <span className="text-slate-600 dark:text-slate-400">{mt.refresh} · {mt.grayscale}</span>
                    <span className="font-bold font-mono text-slate-900 dark:text-white text-right">{calc.refresh} · {calc.grayscale}</span>
                  </div>
                  <div className="flex justify-between gap-3">
                    <span className="text-slate-600 dark:text-slate-400 shrink-0">{w.processor}</span>
                    <span className="font-bold text-cyan-600 dark:text-cyan-400 text-right">{calc.recommendedController}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={() => setShowRfqForm(!showRfqForm)}
                  className="w-full py-3 rounded-xl brand-gradient hover:opacity-90 text-slate-950 font-bold text-xs uppercase tracking-wider shadow-md transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  <ArrowRight className="w-4 h-4" />
                  <span>{w.requestQuote}</span>
                </button>

                <button
                  type="button"
                  onClick={handleDownloadSpecSheet}
                  className={`w-full py-2.5 rounded-xl border text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                    isLight
                      ? 'bg-slate-100 hover:bg-slate-200 border-slate-300 text-slate-800'
                      : 'bg-slate-900 hover:bg-slate-800 border-slate-700 text-slate-200'
                  }`}
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{w.downloadSpec}</span>
                </button>
              </div>

              {/* RFQ Form Drawer */}
              {showRfqForm && (
                <form onSubmit={handleRfqSubmit} className={`mt-5 pt-5 border-t space-y-3 ${
                  isLight ? 'border-slate-200' : 'border-slate-800'
                }`}>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    {w.rfqTitle}
                  </h4>

                  <div>
                    <input
                      type="text"
                      required
                      placeholder={w.namePlaceholder}
                      value={clientName}
                      maxLength={120}
                      pattern=".*\S.*"
                      onChange={(e) => setClientName(e.target.value)}
                      className={`w-full p-2.5 rounded-xl text-xs border focus:outline-none ${
                        isLight ? 'bg-slate-50 border-slate-300 text-slate-800' : 'bg-slate-900 border-slate-700 text-white'
                      }`}
                    />
                  </div>

                  <div>
                    <input
                      type="email"
                      required
                      placeholder={w.emailPlaceholder}
                      value={clientEmail}
                      maxLength={254}
                      onChange={(e) => setClientEmail(e.target.value)}
                      className={`w-full p-2.5 rounded-xl text-xs border focus:outline-none ${
                        isLight ? 'bg-slate-50 border-slate-300 text-slate-800' : 'bg-slate-900 border-slate-700 text-white'
                      }`}
                    />
                  </div>

                  <div>
                    <input
                      type="text"
                      placeholder={w.companyPlaceholder}
                      value={company}
                      maxLength={160}
                      onChange={(e) => setCompany(e.target.value)}
                      className={`w-full p-2.5 rounded-xl text-xs border focus:outline-none ${
                        isLight ? 'bg-slate-50 border-slate-300 text-slate-800' : 'bg-slate-900 border-slate-700 text-white'
                      }`}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-2.5 rounded-xl bg-cyan-700 hover:bg-cyan-800 text-white font-bold text-xs transition-colors cursor-pointer"
                  >
                    {isSubmitting ? w.submitting : w.submit}
                  </button>

                  {submitError && <p role="alert" className="text-sm text-rose-500">{submitError}</p>}
                  {submitted && (
                    <div className="p-3 rounded-xl bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-semibold flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>{w.thanks}</span>
                    </div>
                  )}
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
