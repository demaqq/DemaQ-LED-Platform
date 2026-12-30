import React, { useState, useRef, useEffect } from 'react';
import { Camera, Move, Download, Share2, RefreshCw, Sliders, ShieldCheck, AlertCircle, ArrowRight, Building2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { resolveImageSrc } from '../lib/imageAssets';
import { fill, useSectionText } from '../i18n/sectionText';
import { arText, pixelPitchText } from '../i18n/sections/visualizers';
import { drawArSnapshot } from '../lib/arSnapshot';
import { architectText } from '../i18n/sections/architect';
import { blocksToSpan, buildingBlockMm, LED_MODULES, exactPitchMm, moduleById, pitchCode } from '../data/ledModules';
import { useModuleStock } from '../hooks/useModuleStock';
import { moduleText } from '../i18n/sections/modules';

interface ARWallConfig {
  widthM: number;
  heightM: number;
  pixelPitch: string;
  contentType: 'worship' | 'commercial' | 'cyberpunk' | 'control_room';
  perspectiveTiltX: number;
  perspectiveTiltY: number;
  scalePercent: number;
  brightnessPercent: number;
  environment: 'indoor' | 'outdoor';
  shape: 'flat' | '3d' | 'curved' | 'circular';
}

const AR_SPECS = LED_MODULES.slice().sort((a, b) =>
  exactPitchMm(a) - exactPitchMm(b) || a.environment.localeCompare(b.environment) || a.technology.localeCompare(b.technology));

interface LEDWallARVisualizerProps {
  onRequestQuote?: (series: string, choice: { specId: string; widthM: number; heightM: number }) => void;
}

export const LEDWallARVisualizer: React.FC<LEDWallARVisualizerProps> = ({ onRequestQuote }) => {
  const { theme, t } = useApp();
  const v = useSectionText(arText);
  const pt = useSectionText(pixelPitchText);
  const at = useSectionText(architectText);
  const mt = useSectionText(moduleText);
  const stock = useModuleStock();
  const isLight = theme === 'light';

  const [activeMode, setActiveMode] = useState<'camera_ar' | 'virtual_room'>('virtual_room');
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [uploadedRoomUrl, setUploadedRoomUrl] = useState<string | null>(null);
  const roomPhotoInputRef = useRef<HTMLInputElement | null>(null);
  const uploadedRoomUrlRef = useRef<string | null>(null);
  uploadedRoomUrlRef.current = uploadedRoomUrl;
  useEffect(() => () => {
    if (uploadedRoomUrlRef.current) URL.revokeObjectURL(uploadedRoomUrlRef.current);
  }, []);

  // AR Screen Configuration State
  const [config, setConfig] = useState<ARWallConfig>({
    widthM: 4.8,
    heightM: 2.7,
    pixelPitch: 'p2.5-gob', // catalog module id
    contentType: 'worship',
    perspectiveTiltX: 0,
    perspectiveTiltY: 0,
    scalePercent: 100,
    brightnessPercent: 95,
    environment: 'indoor',
    shape: 'flat'
  });

  // Virtual Room Preset
  const [roomPreset, setRoomPreset] = useState<'church' | 'boardroom' | 'retail' | 'outdoor'>('church');
  const [wallPosition, setWallPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef({ x: 0, y: 0 });

  // Camera stream ref
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const wallRef = useRef<HTMLDivElement | null>(null);
  const roomImageRef = useRef<HTMLImageElement | null>(null);
  const [snapshotTaken, setSnapshotTaken] = useState(false);

  // Pitch calculation specs
  const arSpec = moduleById(config.pixelPitch) ?? moduleById('p2.5-gob')!;
  const arStock = stock(arSpec);
  const pitchLabel = `${pitchCode(arSpec)} ${arSpec.technology}${arSpec.environment === 'outdoor' ? ' Outdoor' : ''}`;
  const pitchSummary = `${pitchLabel} (${arStock.availability === 'in_stock' ? 'In-Stock' : 'Import by Order'})`;
  const pitchMM = exactPitchMm(arSpec);
  const areaM2 = config.widthM * config.heightM;
  const resolutionW = Math.round((config.widthM * 1000) / pitchMM);
  const resolutionH = Math.round((config.heightM * 1000) / pitchMM);

  // Cabinet estimations (assuming standard 640x480mm or 500x500mm)
  const arCabinet = buildingBlockMm(arSpec);
  const cabinetsWide = blocksToSpan(config.widthM, arCabinet.widthMm);
  const cabinetsHigh = blocksToSpan(config.heightM, arCabinet.heightMm);
  const totalCabinets = cabinetsWide * cabinetsHigh;

  // Power load calculations
  const avgPowerKW = ((areaM2 * arSpec.powerWPerM2.avg) / 1000).toFixed(1);
  const maxPowerKW = ((areaM2 * arSpec.powerWPerM2.max) / 1000).toFixed(1);

  // Availability determination
  const isStock = arStock.availability === 'in_stock';
  const wallShapeStyle: React.CSSProperties = config.shape === 'circular'
    ? { borderRadius: '50%' }
    : config.shape === 'curved'
    ? { borderRadius: '50% / 12%', transform: `translate(${wallPosition.x}px, ${wallPosition.y}px) perspective(900px) rotateY(${config.perspectiveTiltY - 10}deg) scale(${config.scalePercent / 100})` }
    : { borderRadius: '0.5rem', transform: `translate(${wallPosition.x}px, ${wallPosition.y}px) perspective(900px) rotateX(${config.perspectiveTiltX + (config.shape === '3d' ? 8 : 0)}deg) rotateY(${config.perspectiveTiltY + (config.shape === '3d' ? -12 : 0)}deg) scale(${config.scalePercent / 100})` };
  const wallWidthPercent = config.shape === 'circular'
    ? Math.min(52, Math.max(28, config.widthM * 5))
    // Tall, narrow screens are limited by the frame height (the frame is about 16:9).
    : Math.min(85, Math.max(30, config.widthM * 9), 85 / ((config.heightM / config.widthM) * (16 / 9)));
  const wallHeightPercent = config.shape === 'circular'
    ? wallWidthPercent
    : wallWidthPercent * (config.heightM / config.widthM);
  const personHeightPercent = Math.min(100, Math.max(4, (1.8 / config.heightM) * wallHeightPercent));
  const screenArtwork = config.contentType === 'worship'
    ? <div aria-hidden="true" className="absolute inset-0 overflow-hidden bg-[radial-gradient(ellipse_at_50%_115%,rgba(255,210,112,0.95),transparent_36%),radial-gradient(ellipse_at_50%_100%,rgba(244,63,94,0.55),transparent_54%),linear-gradient(180deg,#16134b_0%,#422166_55%,#ec6b52_100%)]"><div className="absolute inset-x-0 bottom-0 h-[35%] bg-gradient-to-t from-amber-200/45 to-transparent blur-xl"/><div className="absolute left-[20%] top-0 h-full w-[10%] -skew-x-12 bg-gradient-to-b from-white/35 to-transparent blur-md"/><div className="absolute right-[24%] top-0 h-full w-[8%] skew-x-12 bg-gradient-to-b from-rose-100/30 to-transparent blur-md"/></div>
    : config.contentType === 'commercial'
    ? <div aria-hidden="true" className="absolute inset-0 overflow-hidden bg-[radial-gradient(circle_at_78%_30%,rgba(255,255,255,0.85),transparent_12%),radial-gradient(ellipse_at_78%_90%,rgba(34,211,238,0.8),transparent_38%),linear-gradient(120deg,#071b3b,#087eaa_55%,#a5f3fc)]"><div className="absolute -right-[8%] top-[15%] h-[90%] w-[42%] -rotate-12 rounded-t-[45%] border border-white/40 bg-gradient-to-br from-cyan-100/55 via-sky-400/15 to-blue-950/70 shadow-2xl"/><div className="absolute bottom-[18%] left-[8%] h-px w-[40%] bg-white/70 shadow-[0_0_16px_4px_rgba(255,255,255,0.35)]"/></div>
    : config.contentType === 'cyberpunk'
    ? <div aria-hidden="true" className="absolute inset-0 overflow-hidden bg-[radial-gradient(ellipse_at_50%_95%,rgba(236,72,153,0.9),transparent_40%),linear-gradient(180deg,#09051b,#291052_55%,#10102d)]"><div className="absolute inset-0 opacity-60 bg-[repeating-conic-gradient(from_250deg_at_50%_100%,transparent_0deg,rgba(34,211,238,0.65)_1deg,transparent_3deg,transparent_12deg)]"/><div className="absolute inset-x-0 bottom-0 h-[40%] bg-gradient-to-t from-fuchsia-400/35 to-transparent"/></div>
    : <div aria-hidden="true" className="absolute inset-0 overflow-hidden bg-[linear-gradient(135deg,#06111c,#092b3c_55%,#050914)]"><div className="absolute inset-[12%] opacity-70 bg-[linear-gradient(to_right,rgba(34,211,238,0.15)_1px,transparent_1px),linear-gradient(to_bottom,rgba(34,211,238,0.15)_1px,transparent_1px)] bg-[size:7%_15%]"/><div className="absolute left-[10%] right-[10%] top-[35%] h-[22%] border-y border-emerald-300/40 bg-[linear-gradient(165deg,transparent_40%,rgba(52,211,153,0.9)_41%,transparent_43%,transparent_62%,rgba(34,211,238,0.7)_63%,transparent_65%)]"/><div className="absolute right-[12%] top-[15%] h-[25%] w-[20%] rounded-full border border-cyan-300/60 shadow-[inset_0_0_25px_rgba(34,211,238,0.3)]"/></div>;

  // Handle starting camera stream
  const startCamera = async () => {
    setCameraError(null);
    try {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(t => t.stop());
      }
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: { ideal: 'environment' },
          width: { ideal: 1920 },
          height: { ideal: 1080 }
        }
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play().catch(() => { /* autoplay can be refused; the user can tap the video */ });
      }
      setActiveMode('camera_ar');
    } catch (err: any) {
      console.warn('Camera permission denied or unavailable:', err);
      setCameraError(v.cameraError);
      setActiveMode('virtual_room');
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(t => t.stop());
      streamRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, []);

  // Handle dragging the AR LED screen on screen
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    dragStart.current = { x: e.clientX - wallPosition.x, y: e.clientY - wallPosition.y };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    setWallPosition({
      x: e.clientX - dragStart.current.x,
      y: e.clientY - dragStart.current.y
    });
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  // Capture snapshot with composite dimensions HUD overlay
  const handleTakeSnapshot = async () => {
    const stage = stageRef.current;
    const wall = wallRef.current;
    const source = activeMode === 'camera_ar' ? videoRef.current : roomImageRef.current;
    if (!stage || !wall || !source) return;
    try {
      const photo = await drawArSnapshot({
        stage: stage.getBoundingClientRect(),
        wall: wall.getBoundingClientRect(),
        source,
        circular: config.shape === 'circular',
        contentType: config.contentType,
        title: currentTheme.text,
        caption: `${config.widthM} × ${config.heightM} m · ${pitchCode(arSpec)} ${arSpec.technology}`
      });
      const link = document.createElement('a');
      link.href = URL.createObjectURL(photo);
      link.download = `demaq-ar-${config.widthM}x${config.heightM}m.png`;
      link.click();
      window.setTimeout(() => URL.revokeObjectURL(link.href), 10_000);
      setSnapshotTaken(true);
      window.setTimeout(() => setSnapshotTaken(false), 2000);
    } catch (error) {
      console.warn('Unable to save the AR photo:', error);
      setCameraError(v.snapFailed);
    }
  };

  // Content theme styles
  const contentThemes = {
    worship: {
      name: 'Worship / Sanctuary Stage',
      bg: 'from-amber-600 via-rose-700 to-indigo-950',
      text: 'HOPE · FAITH · GLORY',
      accent: 'text-amber-300'
    },
    commercial: {
      name: '4K Commercial Billboard',
      bg: 'from-cyan-500 via-blue-600 to-indigo-900',
      text: 'EXPERIENCE THE FUTURE · 8K ULTRA HDR',
      accent: 'text-cyan-300'
    },
    cyberpunk: {
      name: 'Concert & EDM Live Lightshow',
      bg: 'from-fuchsia-600 via-purple-700 to-slate-950',
      text: 'LIVE AT MILLENNIUM HALL · 7,680Hz',
      accent: 'text-fuchsia-300'
    },
    control_room: {
      name: 'Mission Control Telemetry',
      bg: 'from-slate-900 via-cyan-950 to-slate-950',
      text: 'NETWORK SOC · ALL SYSTEMS OPTIMAL',
      accent: 'text-emerald-300'
    }
  };

  const currentTheme = contentThemes[config.contentType];

  const handleRoomPhotoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setCameraError(v.imageOnly);
      return;
    }
    setUploadedRoomUrl(previous => {
      if (previous) URL.revokeObjectURL(previous);
      return URL.createObjectURL(file);
    });
    setActiveMode('virtual_room');
    stopCamera();
    setCameraError(null);
  };

  // Room backdrops for Virtual 3D Room mode
  const roomBackgrounds = {
    church: '/src/assets/images/demaq_sanctuary_worship_1793720829466.webp',
    boardroom: '/src/assets/images/demaq_boardroom_kazanchis_1793720831641.webp',
    retail: '/src/assets/images/led_retail_flexible_real_1790853123520.webp',
    outdoor: '/src/assets/images/led_outdoor_dooh_bole_1793718498687.webp'
  };

  return (
    <section
      id="ar-visualizer"
      className={`py-20 sm:py-28 border-t relative overflow-hidden transition-colors duration-200 ${
        isLight ? 'bg-slate-100/70 border-slate-200 text-slate-800' : 'bg-slate-950 border-slate-800 text-slate-100'
      }`}
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[1000px] h-[400px] bg-gradient-to-b from-cyan-500/10 via-amber-500/5 to-transparent blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-8 sm:mb-12">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-cyan-600 dark:text-cyan-400 mb-2 uppercase tracking-wider">
            <span className={`px-2 py-0.5 rounded border font-bold uppercase ${
              isLight ? 'bg-cyan-100 border-cyan-300 text-cyan-800' : 'bg-cyan-950/80 border-cyan-800 text-cyan-300'
            }`}>
              {v.newTool}
            </span>
            <span>· {v.tag}</span>
          </div>

          <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-extrabold font-display tracking-tight [text-wrap:balance] ${
            isLight ? 'text-slate-900' : 'text-white'
          }`}>
            {t.ar.title}
          </h2>
          <p className={`mt-3 text-sm sm:text-base leading-relaxed font-normal ${
            isLight ? 'text-slate-600' : 'text-slate-300'
          }`}>
            {t.ar.subtitle}
          </p>
        </div>

        {/* Mode & Action Switcher Bar */}
        <div className={`flex flex-wrap items-center justify-between gap-3 mb-6 p-2 sm:p-3 border rounded-2xl ${
          isLight ? 'bg-white border-slate-200 text-slate-800 shadow-xs' : 'bg-slate-900/80 border-slate-800 text-slate-100'
        }`}>
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setActiveMode('virtual_room');
                stopCamera();
              }}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
                activeMode === 'virtual_room'
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/60 shadow-[0_0_12px_rgba(6,182,212,0.3)]'
                  : isLight
                  ? 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <Building2 className="w-4 h-4 text-cyan-500" />
              <span>{t.ar?.studioMode || '3D Virtual Room Studio'}</span>
            </button>

            <button
              onClick={startCamera}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
                activeMode === 'camera_ar'
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/60 shadow-[0_0_12px_rgba(245,158,11,0.3)]'
                  : isLight
                  ? 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <Camera className="w-4 h-4 text-amber-500" />
              <span>{t.ar?.cameraMode || 'Live Camera AR Mode'}</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
            {activeMode === 'virtual_room' && (
              <div className="flex flex-wrap items-center gap-1">
                {(['church', 'boardroom', 'retail', 'outdoor'] as const).map(preset => (
                  <button
                    key={preset}
                    onClick={() => setRoomPreset(preset)}
                    className={`px-2.5 py-1 rounded-lg capitalize cursor-pointer transition-colors ${
                      roomPreset === preset
                        ? isLight
                          ? 'bg-slate-200 text-slate-900 font-bold border border-slate-300'
                          : 'bg-slate-800 text-white font-bold border border-slate-700'
                        : isLight
                        ? 'text-slate-600 hover:text-slate-900'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {preset === 'outdoor' ? (t.ar?.dooh || 'Outdoor DOOH') : (t.ar?.[preset as 'church' | 'boardroom' | 'retail'] || preset)}
                  </button>
                ))}
              </div>
            )}

            <button
              onClick={() => setWallPosition({ x: 0, y: 0 })}
              className={`px-2.5 py-1 rounded transition-colors flex items-center gap-1 cursor-pointer ${
                isLight ? 'text-slate-600 hover:text-slate-900 hover:bg-slate-100' : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
              title={v.resetPosition}
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>{v.center}</span>
            </button>
          </div>
        </div>

        {cameraError && (
          <div className="mb-4 p-3 bg-amber-950/40 border border-amber-800/80 rounded-xl text-xs text-amber-300 flex items-center gap-2 font-mono">
            <AlertCircle className="w-4 h-4 shrink-0 text-amber-400" />
            <span>{cameraError}</span>
          </div>
        )}

        {/* Main AR Canvas & Control Deck Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Main Visualizer Stage (8 cols) */}
          <div className="lg:col-span-8 bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden relative shadow-2xl flex flex-col">
            {/* Viewport Canvas Frame */}
            <div
              ref={stageRef}
              className="relative w-full aspect-[16/10] sm:aspect-[16/9] max-h-[560px] bg-slate-950 overflow-hidden cursor-move select-none"
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              style={{ touchAction: 'none' }}
            >
              {/* Camera Feed or Virtual Room Backdrop */}
              {activeMode === 'camera_ar' ? (
                <video
                  ref={videoRef}
                  playsInline
                  autoPlay
                  muted
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="relative w-full h-full overflow-hidden">
                  <img
                    ref={roomImageRef}
                    src={uploadedRoomUrl || resolveImageSrc(roomBackgrounds[roomPreset])}
                    alt={v.roomAlt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover filter brightness-[0.75]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/30 via-transparent to-slate-950/10 pointer-events-none" />
                </div>
              )}

              {/* Human Scale Reference (1.8m height) in Virtual Room Mode */}
              {activeMode === 'virtual_room' && (
                <div className="absolute bottom-4 left-6 pointer-events-none opacity-80 flex flex-col items-center">
                  <div style={{ height: `${personHeightPercent}%`, width: `${personHeightPercent * 0.24}%` }} className="min-w-[10px] border border-dashed border-cyan-400/80 rounded-t-full flex flex-col justify-end items-center pb-1 bg-cyan-950/20 backdrop-blur-xs">
                    <span className="text-[9px] font-mono text-cyan-300 font-bold">1.8m</span>
                  </div>
                  <span className="text-[10px] text-slate-400 font-mono mt-0.5">{v.person}</span>
                </div>
              )}

              {/* THE VIRTUAL LED VIDEO WALL DISPLAY (AR OVERLAY) */}
              <div
                ref={wallRef}
                style={{
                  ...wallShapeStyle,
                  transformStyle: 'preserve-3d',
                  borderWidth: config.shape === '3d' || config.shape === 'curved' ? '6px' : '2px',
                  boxShadow: '0 24px 48px rgba(0,0,0,.58), 0 0 28px rgba(34,211,238,.24), inset 0 0 0 1px rgba(255,255,255,.28)',
                  width: `${wallWidthPercent}%`,
                  aspectRatio: config.shape === 'circular' ? '1 / 1' : `${config.widthM} / ${config.heightM}`
                }}
                className={`absolute inset-0 m-auto overflow-hidden border-2 border-cyan-200/80 shadow-[0_18px_55px_rgba(0,0,0,0.55),0_0_28px_rgba(6,182,212,0.28)] ${isDragging ? 'cursor-grabbing' : 'cursor-grab transition-[transform,width,border-radius] duration-150'} group`}
              >
                {screenArtwork}
                {/* Simulated Screen Content Loop */}
                <div
                  className="relative z-[1] flex h-full w-full flex-col justify-between overflow-hidden p-1.5 sm:p-4"
                  style={{ opacity: config.brightnessPercent / 100, filter: config.environment === 'outdoor' ? 'saturate(1.2) brightness(1.18)' : 'saturate(1.08) brightness(0.94)' }}
                >
                  {/* High-tech fine pixel matrix overlay grid */}
                  <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000018_1px,transparent_1px),linear-gradient(to_bottom,#00000018_1px,transparent_1px)] bg-[size:4px_4px] pointer-events-none" />

                  {/* Top Bar of Screen */}
                  <div className="hidden sm:flex justify-between items-center text-white/90 font-mono text-[10px] z-10">
                    <span className="bg-black/60 px-2 py-0.5 rounded backdrop-blur-xs flex items-center gap-1 font-bold">
                      <span>DEMAQ LED · {pitchCode(arSpec)}</span>
                    </span>
                    <span className="bg-black/60 px-2 py-0.5 rounded backdrop-blur-xs">
                      {resolutionW} × {resolutionH} px
                    </span>
                  </div>

                  {/* Dynamic Motion Center Graphic */}
                  <div className="text-center z-10 space-y-1 my-auto">
                    <div className={`text-xs sm:text-2xl leading-tight font-black font-display tracking-tight text-white drop-shadow-md`}>
                      {currentTheme.text}
                    </div>
                    <div className="text-[9px] sm:text-[11px] leading-tight font-mono text-cyan-200/90 font-medium">
                      {config.widthM} × {config.heightM} m · {areaM2.toFixed(1)} m²
                    </div>
                  </div>

                  {/* Bottom Telemetry of Screen */}
                  <div className="hidden sm:flex justify-between items-center text-[9px] font-mono text-white/80 z-10">
                    <span className="bg-black/50 px-1.5 py-0.5 rounded">
                      NovaStar GenLock · 7,680Hz
                    </span>
                    <span className="bg-black/50 px-1.5 py-0.5 rounded text-amber-300">
                      {isStock ? v.readyIn24h : v.customImportCob}
                    </span>
                  </div>
                </div>

                <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[2] bg-[linear-gradient(115deg,rgba(255,255,255,0.22),transparent_18%,transparent_74%,rgba(255,255,255,0.08))] mix-blend-screen" />
                <div aria-hidden="true" className="pointer-events-none absolute bottom-0 left-0 right-0 z-[3] h-[2.5%] bg-gradient-to-b from-slate-300/40 to-slate-950/80 shadow-[0_5px_8px_rgba(0,0,0,0.6)]" />

                {/* Cabinet Seam Lines Simulator */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    backgroundImage: `linear-gradient(to right, rgba(0,0,0,0.3) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.3) 1px, transparent 1px)`,
                    backgroundSize: `${100 / cabinetsWide}% ${100 / cabinetsHigh}%`
                  }}
                />
              </div>

              {/* Move instruction badge */}
              <div className="absolute top-3 left-3 pointer-events-none bg-slate-950/80 backdrop-blur-md px-3 py-1.5 rounded-lg border border-slate-800 text-[11px] font-mono text-slate-300 flex items-center gap-1.5">
                <Move className="w-3.5 h-3.5 text-cyan-400" />
                <span>{v.dragHint}</span>
              </div>

              <input ref={roomPhotoInputRef} type="file" accept="image/*" className="hidden" onChange={handleRoomPhotoUpload} />
              <button type="button" onClick={() => roomPhotoInputRef.current?.click()} className="absolute bottom-3 right-3 z-20 rounded-lg border border-white/30 bg-slate-950/80 px-3 py-2 text-[11px] font-mono text-white shadow-lg backdrop-blur hover:bg-slate-900">
                {uploadedRoomUrl ? v.changePhoto : v.uploadPhoto}
              </button>

              {/* Live Status Tag */}
              <div className="absolute top-3 right-3 bg-slate-950/80 backdrop-blur-md px-3 py-1.5 rounded-lg border border-slate-800 text-[11px] font-mono text-cyan-300 flex items-center gap-1.5">
                <span>{v.sizerActive}</span>
              </div>
            </div>

            {/* Bottom Visualizer Toolbar */}
            <div className="p-4 bg-slate-950 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="flex flex-wrap items-center gap-2">
                <label className="text-slate-400 font-mono text-[11px]" htmlFor="ar-environment">{v.environment}</label>
                <select id="ar-environment" aria-label={v.environmentAria} value={config.environment} onChange={e => setConfig({ ...config, environment: e.target.value as ARWallConfig['environment'] })} className="px-2 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-slate-200 text-[11px]">
                  <option value="indoor">{v.indoor}</option>
                  <option value="outdoor">{v.outdoor}</option>
                </select>
                <label className="text-slate-400 font-mono text-[11px]" htmlFor="ar-shape">{v.shape}</label>
                <select id="ar-shape" aria-label={v.shapeAria} value={config.shape} onChange={e => setConfig({ ...config, shape: e.target.value as ARWallConfig['shape'] })} className="px-2 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-slate-200 text-[11px]">
                  <option value="flat">{v.shapes.flat}</option>
                  <option value="3d">{v.shapes['3d']}</option>
                  <option value="curved">{v.shapes.curved}</option>
                  <option value="circular">{v.shapes.circular}</option>
                </select>
                <span className="text-slate-400 font-mono text-[11px]">{v.content}</span>
                {(['worship', 'commercial', 'cyberpunk', 'control_room'] as const).map(theme => (
                  <button
                    key={theme}
                    onClick={() => setConfig({ ...config, contentType: theme })}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-mono capitalize cursor-pointer transition-colors ${
                      config.contentType === theme
                        ? 'bg-cyan-500/20 text-cyan-300 font-bold border border-cyan-500/50'
                        : 'text-slate-400 hover:text-white bg-slate-900 border border-slate-800'
                    }`}
                  >
                    {v.contentTypes[theme]}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleTakeSnapshot}
                  className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-white rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer font-mono text-[11px]"
                >
                  <Download className="w-3.5 h-3.5 text-cyan-400" />
                  <span>{snapshotTaken ? v.saved : v.snap}</span>
                </button>

                <a
                  href={`https://wa.me/251942992799?text=${encodeURIComponent(
                    `Hello DemaQ! I tested my wall in your AR Visualizer with dimensions: ${config.widthM}m (W) × ${config.heightM}m (H) · ${pitchSummary}. Estimated Area: ${areaM2.toFixed(1)} m². Could you quote for our venue in Addis Ababa?`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-1.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer text-xs"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>{v.sendWhatsapp}</span>
                </a>
              </div>
            </div>
          </div>

          {/* AR Sizing & Telemetry Control Deck (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            {/* Live Dimensions Sliders Card */}
            <div className={`p-5 border rounded-2xl space-y-4 shadow-xl ${
              isLight ? 'bg-white border-slate-200 text-slate-800' : 'bg-slate-900 border-slate-800 text-white'
            }`}>
              <div className={`flex items-center justify-between pb-2 border-b ${
                isLight ? 'border-slate-200' : 'border-slate-800'
              }`}>
                <span className={`text-xs font-bold uppercase tracking-wider font-display flex items-center gap-1.5 ${
                  isLight ? 'text-slate-900' : 'text-white'
                }`}>
                  <Sliders className="w-4 h-4 text-cyan-500" />
                  <span>{v.dimensionsTitle}</span>
                </span>
                <span className="text-[11px] font-mono text-cyan-600 dark:text-cyan-300">{v.realtimeCad}</span>
              </div>

              {/* Width Slider */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-mono">
                  <span className={isLight ? 'text-slate-600' : 'text-slate-400'}>{v.screenWidth}</span>
                  <span className={`font-bold ${isLight ? 'text-slate-900' : 'text-white'}`}>{fill(pt.distance, { m: config.widthM.toFixed(1), ft: (config.widthM * 3.28084).toFixed(1) })}</span>
                </div>
                <input
                  type="range"
                  aria-label={v.screenWidthAria}
                  min={1.2}
                  max={16.0}
                  step={0.2}
                  value={config.widthM}
                  onChange={(e) => setConfig({ ...config, widthM: parseFloat(e.target.value) })}
                  className="w-full accent-cyan-500 cursor-pointer"
                />
              </div>

              {/* Height Slider */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-mono">
                  <span className={isLight ? 'text-slate-600' : 'text-slate-400'}>{v.screenHeight}</span>
                  <span className={`font-bold ${isLight ? 'text-slate-900' : 'text-white'}`}>{fill(pt.distance, { m: config.heightM.toFixed(1), ft: (config.heightM * 3.28084).toFixed(1) })}</span>
                </div>
                <input
                  type="range"
                  aria-label={v.screenHeightAria}
                  min={0.9}
                  max={8.0}
                  step={0.1}
                  value={config.heightM}
                  onChange={(e) => setConfig({ ...config, heightM: parseFloat(e.target.value) })}
                  className="w-full accent-cyan-500 cursor-pointer"
                />
              </div>

              {/* Pixel Pitch Selection */}
              <div className="space-y-1.5 pt-1">
                <label htmlFor="ar-led-hardware-pitch-series" className={`block text-xs font-mono ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>{v.pitchSeries}</label>
                <select id="ar-led-hardware-pitch-series"
                  aria-label={v.pitchSeriesAria}
                  value={config.pixelPitch}
                  onChange={(e) => setConfig({ ...config, pixelPitch: e.target.value })}
                  className={`w-full px-3 py-2 text-xs border rounded-lg font-mono focus:outline-none focus:border-cyan-500 cursor-pointer ${
                    isLight ? 'bg-slate-50 border-slate-300 text-slate-900' : 'bg-slate-950 border-slate-700 text-white'
                  }`}
                >
                  {AR_SPECS.map(spec => (
                    <option key={spec.id} value={spec.id}>
                      {pitchCode(spec)} {spec.technology} · {mt.env[spec.environment]} ({stock(spec).availability === 'in_stock' ? v.inStock : v.customImport})
                    </option>
                  ))}
                </select>
              </div>

              {/* Perspective Sliders for matching wall slant */}
              <div className={`grid grid-cols-2 gap-3 pt-1 border-t text-[11px] font-mono ${
                isLight ? 'border-slate-200' : 'border-slate-800'
              }`}>
                <div>
                  <span className={`block mb-1 ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>{v.tilt}</span>
                  <input
                    type="range"
                    aria-label={v.tiltAria}
                    min={-35}
                    max={35}
                    value={config.perspectiveTiltY}
                    onChange={(e) => setConfig({ ...config, perspectiveTiltY: parseInt(e.target.value) })}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                </div>
                <div>
                  <span className={`block mb-1 ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>{v.scale}</span>
                  <input
                    type="range"
                    aria-label={v.scaleAria}
                    min={50}
                    max={150}
                    value={config.scalePercent}
                    onChange={(e) => setConfig({ ...config, scalePercent: parseInt(e.target.value) })}
                    className="w-full accent-cyan-500 cursor-pointer"
                  />
                </div>
              </div>
            </div>

            {/* Live Engineering Telemetry Summary */}
            <div className={`p-5 border rounded-2xl space-y-3 font-mono text-xs ${
              isLight ? 'bg-white border-slate-200 text-slate-800 shadow-sm' : 'bg-slate-950 border-slate-800 text-slate-100 shadow-xl'
            }`}>
              <div className={`font-bold text-xs uppercase tracking-wider font-display mb-2 flex items-center gap-1.5 ${
                isLight ? 'text-slate-900' : 'text-white'
              }`}>
                <ShieldCheck className="w-4 h-4 text-emerald-500" />
                <span>{v.specsTitle}</span>
              </div>

              <div className={`flex justify-between py-1.5 border-b ${isLight ? 'border-slate-100' : 'border-slate-900'}`}>
                <span className={isLight ? 'text-slate-500' : 'text-slate-400'}>{v.activeArea}</span>
                <span className={`font-bold ${isLight ? 'text-slate-900' : 'text-white'}`}>{areaM2.toFixed(2)} m²</span>
              </div>

              <div className={`flex justify-between py-1.5 border-b ${isLight ? 'border-slate-100' : 'border-slate-900'}`}>
                <span className={isLight ? 'text-slate-500' : 'text-slate-400'}>{v.resolution}</span>
                <span className="text-cyan-600 dark:text-cyan-300 font-bold">{resolutionW} × {resolutionH} px</span>
              </div>

              <div className={`flex justify-between py-1.5 border-b ${isLight ? 'border-slate-100' : 'border-slate-900'}`}>
                <span className={isLight ? 'text-slate-500' : 'text-slate-400'}>{v.cabinets}</span>
                <span className={`font-bold ${isLight ? 'text-slate-900' : 'text-white'}`}>{arCabinet.isCabinet ? `${totalCabinets}` : `${totalCabinets} × ${arCabinet.widthMm}×${arCabinet.heightMm} mm`}</span>
              </div>

              <div className={`flex justify-between py-1.5 border-b ${isLight ? 'border-slate-100' : 'border-slate-900'}`}>
                <span className={isLight ? 'text-slate-500' : 'text-slate-400'}>{v.power}</span>
                <span className={isLight ? 'text-slate-700' : 'text-slate-200'}>{fill(at.power, { avg: avgPowerKW, peak: maxPowerKW })}</span>
              </div>

              <div className={`flex justify-between py-1.5 border-b ${isLight ? 'border-slate-100' : 'border-slate-900'}`}>
                <span className={isLight ? 'text-slate-500' : 'text-slate-400'}>{v.stock}</span>
                <span className={isStock ? 'text-emerald-600 dark:text-emerald-400 font-bold' : 'text-amber-600 dark:text-amber-400 font-bold'}>
                  {isStock ? v.localDelivery : v.airImport}
                </span>
              </div>

              <div className={`flex justify-between py-2 px-3 rounded-lg border text-xs ${
                isLight ? 'bg-slate-50 border-slate-200' : 'bg-slate-900/80 border-slate-800'
              }`}>
                <span className={isLight ? 'text-slate-600' : 'text-slate-300'}>{v.quotation}</span>
                <span className="text-cyan-600 dark:text-cyan-400 font-bold">{v.quotationValue}</span>
              </div>

              <div className="flex flex-col gap-1.5 mt-2">
                <a
                  href="#rfq"
                  onClick={(e) => {
                    if (!onRequestQuote) return;
                    e.preventDefault();
                    onRequestQuote(`${pitchLabel} LED wall`, { specId: arSpec.id, widthM: config.widthM, heightM: config.heightM });
                  }}
                  className="w-full py-2.5 px-4 bg-gradient-to-r from-cyan-400 to-amber-300 hover:opacity-90 text-slate-950 font-bold rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-md text-xs font-sans"
                >
                  <span>{v.requestQuote}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>

                <a
                  href={`https://wa.me/251942992799?text=${encodeURIComponent(
                    `Hello DemaQ, I tested a ${config.widthM}m x ${config.heightM}m wall in AR (${pitchSummary}). Please provide an official quotation and proforma.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2 px-3 bg-emerald-700 hover:bg-emerald-800 text-white font-bold rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer text-xs"
                >
                  <span>{v.whatsappDm}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
