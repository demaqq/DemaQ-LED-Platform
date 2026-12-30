import React, { useMemo, useState } from 'react';
import { Boxes, Ruler, Truck, Clock, Calculator, FileText } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { fill, useSectionText } from '../i18n/sectionText';
import { moduleGuideText } from '../i18n/sections/moduleGuide';
import { moduleText } from '../i18n/sections/modules';
import { useModuleStock } from '../hooks/useModuleStock';
import { playerAreaM2, playerGroups } from '../data/ledPlayers';
import {
  CABINET_FORMATS, COLOUR_ENGLISH, CORE_PITCH_CLASSES, LED_MODULES, MODULE_COLOURS, RENTAL_PITCH_CLASSES,
  cabinetPixels, exactPitchMm, grayscaleLabel, isSignModule, moduleById, moduleColour, pitchCode, recommendPitchClasses, refreshLabel, viewingDistanceM,
  type LEDModuleSpec, type ModuleColour, type ModuleEnvironment, type ModuleTechnology, type PitchClass
} from '../data/ledModules';

interface LEDModuleGuideProps {
  onSelectForCalculator?: (series: string, specId: string) => void;
  onNavigateToRFQ?: (series: string, specId: string) => void;
}

const TECHNOLOGIES: readonly ModuleTechnology[] = ['SMD', 'GOB', 'COB', 'DIP'];
const EXPLAINED = ['SMD', 'GOB', 'COB', 'MIP'] as const;
const num = (value: number) => value.toLocaleString('en-US');
const isRental = (spec: LEDModuleSpec) => spec.cabinets.some(id => id.startsWith('rental'));

/** English one-liner for the sales desk (RFQ prefill and calculator handoff). */
const englishSummary = (spec: LEDModuleSpec) =>
  `${pitchCode(spec)} ${spec.environment === 'outdoor' ? 'Outdoor' : 'Indoor'} ${spec.technology}${isRental(spec) ? ' Rental' : ''}${isSignModule(spec) ? ` ${COLOUR_ENGLISH[moduleColour(spec)]} Sign` : ''} Module (${spec.ledPackage})`;

export const LEDModuleGuide: React.FC<LEDModuleGuideProps> = ({ onSelectForCalculator, onNavigateToRFQ }) => {
  const { theme } = useApp();
  const isLight = theme === 'light';
  const g = useSectionText(moduleGuideText);
  const mt = useSectionText(moduleText);
  const stock = useModuleStock();

  const [environment, setEnvironment] = useState<ModuleEnvironment>('indoor');
  const [rental, setRental] = useState(false);
  const [colour, setColour] = useState<ModuleColour>('full');
  // Single/dual-colour modules are outdoor-rated fixed sign modules.
  const chooseColour = (next: ModuleColour) => {
    setColour(next);
    if (next !== 'full') { setEnvironment('outdoor'); setRental(false); }
  };
  const [distanceM, setDistanceM] = useState(4);
  const [selectedId, setSelectedId] = useState('p2.5-gob');

  const { rows, technologies } = useMemo(() => {
    const classes: readonly PitchClass[] = rental ? RENTAL_PITCH_CLASSES : CORE_PITCH_CLASSES;
    const matching = LED_MODULES.filter(spec =>
      spec.environment === environment && isRental(spec) === rental && moduleColour(spec) === colour);
    // Only show technology columns that have at least one module in this view (outdoor is SMD only).
    const techs = TECHNOLOGIES.filter(tech => matching.some(spec => spec.technology === tech));
    // Cabinet modules and framed sign modules of the same pitch get separate rows.
    const tableRows = classes.flatMap(pitchClass => [false, true].map(sign => ({
      pitchClass,
      sign,
      cells: techs.map(tech => matching.find(spec => spec.pitchClass === pitchClass && spec.technology === tech && isSignModule(spec) === sign))
    }))).filter(row => row.cells.some(Boolean));
    return { rows: tableRows, technologies: techs };
  }, [environment, rental, colour]);

  const recommended = useMemo(() => new Set(recommendPitchClasses(distanceM, environment)), [distanceM, environment]);
  const visibleRecommended = rows.filter(row => recommended.has(row.pitchClass)).map(row => row.pitchClass);

  const visibleIds = rows.flatMap(row => row.cells.filter((c): c is LEDModuleSpec => Boolean(c)).map(c => c.id));
  const selected = moduleById(visibleIds.includes(selectedId) ? selectedId : visibleIds[0]) ?? LED_MODULES[0];
  const selectedStock = stock(selected);
  const mm = exactPitchMm(selected);
  const viewing = viewingDistanceM(mm);

  const toggleClass = (active: boolean) => `px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer border ${
    active
      ? isLight ? 'bg-cyan-700 border-cyan-700 text-white' : 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
      : isLight ? 'bg-white border-slate-300 text-slate-700 hover:bg-slate-100' : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
  }`;
  const panel = isLight ? 'bg-white/80 border-slate-200 text-slate-900' : 'bg-slate-950 border-slate-800 text-slate-100';
  const muted = isLight ? 'text-slate-600' : 'text-slate-400';

  const specRows: Array<[string, string]> = [
    [g.card.module, `${selected.module.widthMm} × ${selected.module.heightMm} mm`],
    [g.card.resolution, `${selected.module.pixelsW} × ${selected.module.pixelsH} px`],
    [g.card.ledPackage, selected.ledPackage],
    [g.card.scan, selected.scan],
    [g.card.brightness, `${num(selected.brightnessNits[0])} – ${num(selected.brightnessNits[1])} nits`],
    [mt.colour.label, `${mt.colour[moduleColour(selected)]}${selected.hub ? ` · ${selected.hub}` : ''}`],
    [g.card.refresh, refreshLabel(selected)],
    [mt.grayscale, grayscaleLabel(selected)],
    [g.card.protection, selected.ipRating],
    [g.card.power, `${selected.powerWPerM2.avg} / ${selected.powerWPerM2.max} W/m²`],
    ...selected.cabinets.map((id): [string, string] => {
      const cab = CABINET_FORMATS[id];
      const px = cabinetPixels(selected, cab);
      return [g.card.cabinet, fill(g.card.cabinetValue, { size: `${cab.widthMm} × ${cab.heightMm} mm`, w: px.w, h: px.h, kg: cab.weightKg })];
    }),
    [g.card.viewing, fill(g.card.viewingValue, { min: viewing.min, comfortable: viewing.comfortable })]
  ];

  // Screen area each unit drives at this pitch, grouped by brand; live controllers listed last.
  const selectedColour = moduleColour(selected);
  const areaGroups = playerGroups(selectedColour).map(group => ({
    label: group.role === 'controller' ? `${group.brand} · ${mt.players.live}` : group.brand,
    players: group.players
  }));

  return (
    <section id="module-guide" className="py-20 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mb-10">
        <div className="flex items-center gap-2 text-xs font-mono font-bold text-cyan-600 dark:text-cyan-400 mb-2 uppercase tracking-wider">
          <Boxes className="w-4 h-4" aria-hidden="true" />
          <span>{g.tag}</span>
        </div>
        <h2 className={`text-3xl sm:text-4xl font-extrabold font-display tracking-tight [text-wrap:balance] ${isLight ? 'text-slate-900' : 'text-white'}`}>
          {g.title}
        </h2>
        <p className={`mt-3 text-sm sm:text-base leading-relaxed ${isLight ? 'text-slate-600' : 'text-slate-300'}`}>{g.intro}</p>
      </div>

      {/* Technology explainer */}
      <h3 className={`text-lg font-bold mb-4 ${isLight ? 'text-slate-900' : 'text-white'}`}>{g.techHeading}</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
        {EXPLAINED.map(key => {
          const tech = g.tech[key];
          const offered = key !== 'MIP';
          return (
            <div key={key} className={`p-5 rounded-2xl border ${panel}`}>
              <div className="flex items-baseline justify-between gap-2 mb-1">
                <span className="text-xl font-extrabold font-mono text-cyan-600 dark:text-cyan-400">{tech.title}</span>
                <span className={`text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded-full ${
                  offered ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300' : 'bg-slate-500/15 text-slate-600 dark:text-slate-400'
                }`}>
                  {offered ? g.available : g.notStocked}
                </span>
              </div>
              <div className={`text-xs font-semibold mb-2 ${muted}`}>{tech.name}</div>
              <p className={`text-sm leading-relaxed mb-3 ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>{tech.body}</p>
              <p className="text-xs text-emerald-700 dark:text-emerald-300 mb-1">+ {tech.pros}</p>
              <p className="text-xs text-rose-700 dark:text-rose-300">− {tech.cons}</p>
            </div>
          );
        })}
      </div>

      {/* Distance helper and filters */}
      <div className={`p-5 sm:p-6 rounded-2xl border mb-6 ${panel}`}>
        <div className="flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-8">
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-3 mb-2">
              <label htmlFor="module-guide-distance" className="flex items-center gap-2 text-sm font-bold">
                <Ruler className="w-4 h-4 text-cyan-500" aria-hidden="true" />
                {g.distanceLabel}
              </label>
              <span className="text-xl font-extrabold font-mono tabular-nums text-cyan-600 dark:text-cyan-400">
                {fill(g.meters, { value: distanceM })}
              </span>
            </div>
            <input
              id="module-guide-distance"
              type="range"
              min={1}
              max={60}
              step={0.5}
              value={distanceM}
              onChange={e => setDistanceM(parseFloat(e.target.value))}
              className="w-full h-3 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-500"
            />
          </div>
          <div className="flex flex-wrap gap-2" role="group" aria-label={g.distanceHeading}>
            <button type="button" aria-pressed={environment === 'indoor'} disabled={colour !== 'full'} className={`${toggleClass(environment === 'indoor')} disabled:opacity-40 disabled:cursor-not-allowed`} onClick={() => setEnvironment('indoor')}>{g.indoor}</button>
            <button type="button" aria-pressed={environment === 'outdoor'} className={toggleClass(environment === 'outdoor')} onClick={() => setEnvironment('outdoor')}>{g.outdoor}</button>
            <span className="w-px bg-slate-300 dark:bg-slate-700 mx-1" aria-hidden="true" />
            <button type="button" aria-pressed={!rental} className={toggleClass(!rental)} onClick={() => setRental(false)}>{g.fixed}</button>
            <button type="button" aria-pressed={rental} disabled={colour !== 'full'} className={`${toggleClass(rental)} disabled:opacity-40 disabled:cursor-not-allowed`} onClick={() => setRental(true)}>{g.rental}</button>
          </div>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-2" role="group" aria-label={mt.colour.label}>
          <span className={`text-xs font-bold mr-1 ${muted}`}>{mt.colour.label}</span>
          {MODULE_COLOURS.map(c => (
            <button key={c} type="button" aria-pressed={colour === c} className={toggleClass(colour === c)} onClick={() => chooseColour(c)}>
              {mt.colour[c]}
            </button>
          ))}
        </div>
        <p className="mt-4 text-sm font-semibold" aria-live="polite">
          {visibleRecommended.length
            ? fill(g.recommended, { value: distanceM, pitches: visibleRecommended.join(' · ') })
            : g.noneFits}
        </p>
        <p className={`mt-1 text-xs ${muted}`}>{g.rule}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Pitch × technology matrix */}
        <div className={`lg:col-span-3 rounded-2xl border overflow-hidden ${panel}`}>
          <div className={`px-4 py-3 text-sm font-bold border-b ${isLight ? 'border-slate-200' : 'border-slate-800'}`}>{g.matrixHeading}</div>
          <table className="w-full text-left text-xs">
            <thead>
              <tr className={isLight ? 'bg-slate-100/70' : 'bg-slate-900/60'}>
                <th scope="col" className={`px-3 py-2 font-mono uppercase ${muted}`}>{g.pitch}</th>
                {technologies.map(tech => (
                  <th key={tech} scope="col" className={`px-2 py-2 font-mono uppercase text-center ${muted}`}>{tech}</th>
                ))}
              </tr>
            </thead>
            <tbody className={`divide-y ${isLight ? 'divide-slate-200' : 'divide-slate-800'}`}>
              {rows.map(row => {
                const fits = recommended.has(row.pitchClass);
                return (
                  <tr key={`${row.pitchClass}-${row.sign}`} className={fits ? (isLight ? 'bg-cyan-50/70' : 'bg-cyan-950/30') : undefined}>
                    <th scope="row" className="px-3 py-2 font-mono font-bold whitespace-nowrap">
                      {row.pitchClass}
                      {row.sign && <span className={`block text-[10px] font-normal ${muted}`}>{mt.signModule}</span>}
                      {fits && <span className="sr-only"> · {g.fits}</span>}
                      {fits && <span className="ml-1.5 inline-block w-1.5 h-1.5 rounded-full bg-cyan-500 align-middle" aria-hidden="true" />}
                    </th>
                    {row.cells.map((spec, i) => {
                      if (!spec) return <td key={technologies[i]} className="px-2 py-2 text-center text-slate-400">—</td>;
                      const s = stock(spec);
                      const active = spec.id === selected.id;
                      return (
                        <td key={spec.id} className="px-1.5 py-1.5 text-center">
                          <button
                            type="button"
                            aria-pressed={active}
                            onClick={() => setSelectedId(spec.id)}
                            className={`w-full min-h-[44px] rounded-lg border px-1.5 py-1 font-mono transition-colors cursor-pointer ${
                              active
                                ? isLight ? 'bg-cyan-700 border-cyan-700 text-white' : 'bg-cyan-500/25 border-cyan-400 text-white'
                                : isLight ? 'bg-white border-slate-300 hover:border-cyan-500' : 'bg-slate-900 border-slate-800 hover:border-cyan-500'
                            }`}
                          >
                            <span className="block font-bold">{pitchCode(spec)}</span>
                            <span className={`block text-[10px] ${active ? 'opacity-90' : muted}`}>{spec.refreshHz.length ? `${num(Math.max(...spec.refreshHz))} Hz` : spec.hub}</span>
                            <span className={`block text-[10px] ${active ? 'opacity-90' : s.availability === 'in_stock' ? 'text-emerald-600 dark:text-emerald-400' : 'text-cyan-700 dark:text-cyan-300'}`}>
                              {s.badge}
                            </span>
                          </button>
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Spec card */}
        <div className={`lg:col-span-2 rounded-2xl border p-5 ${panel}`} aria-live="polite">
          <div className="flex items-start justify-between gap-3 mb-1">
            <div>
              <div className="text-2xl font-extrabold font-mono text-cyan-600 dark:text-cyan-400">{pitchCode(selected)}</div>
              <div className={`text-xs ${muted}`}>{mm} mm · {selected.technology} · {mt.env[selected.environment]}{isRental(selected) ? ` · ${g.rental}` : ''}{isSignModule(selected) ? ` · ${mt.colour[selectedColour]} ${mt.signModule}` : ''}</div>
            </div>
            <span className={`shrink-0 text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded-full ${
              selectedStock.availability === 'in_stock' ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300' : 'bg-cyan-500/15 text-cyan-700 dark:text-cyan-300'
            }`}>
              {selectedStock.badge}
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-xs font-semibold mt-3 mb-4">
            {selectedStock.availability === 'in_stock'
              ? <Truck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
              : <Clock className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" aria-hidden="true" />}
            <span><span className="sr-only">{g.card.stock}: </span>{selectedStock.leadText}</span>
          </div>
          <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 text-xs">
            {specRows.map(([label, value], i) => (
              <React.Fragment key={`${label}-${i}`}>
                <dt className={muted}>{label}</dt>
                <dd className="font-mono font-semibold break-words">{value}</dd>
              </React.Fragment>
            ))}
          </dl>
          {selected.note && <p className={`mt-3 text-xs ${muted}`}>{selected.note}</p>}
          <div className="mt-4">
            <div className={`text-xs font-semibold mb-1.5 ${muted}`}>{mt.players.areaHeading}</div>
            <dl className="space-y-1 text-[11px]">
              {areaGroups.map(({ label, players }) => (
                <div key={label} className="flex gap-2">
                  <dt className="font-semibold shrink-0 w-28">{label}</dt>
                  <dd className="font-mono">
                    {players.map(p => `${p.model.replace('Taurus ', '')} ${fill(mt.players.area, { area: playerAreaM2(p, mm, selectedColour) })}`).join(' · ')}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="mt-4">
            <div className={`text-xs font-semibold mb-1.5 ${muted}`}>{g.card.uses}</div>
            <div className="flex flex-wrap gap-1.5">
              {selected.uses.map(use => (
                <span key={use} className={`text-[11px] px-2 py-0.5 rounded-full ${isLight ? 'bg-slate-100 text-slate-700' : 'bg-slate-800 text-slate-300'}`}>
                  {mt.uses[use]}
                </span>
              ))}
            </div>
          </div>
          <div className="mt-5 flex flex-col sm:flex-row gap-2">
            {onSelectForCalculator && (
              <button
                type="button"
                onClick={() => onSelectForCalculator(englishSummary(selected), selected.id)}
                className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-lg bg-cyan-700 hover:bg-cyan-800 text-white text-xs font-bold px-3 cursor-pointer"
              >
                <Calculator className="w-3.5 h-3.5" aria-hidden="true" />
                {g.card.configure}
              </button>
            )}
            {onNavigateToRFQ && (
              <button
                type="button"
                onClick={() => onNavigateToRFQ(englishSummary(selected), selected.id)}
                className={`flex-1 min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-lg border text-xs font-semibold px-3 cursor-pointer ${
                  isLight ? 'bg-white hover:bg-slate-100 border-slate-300 text-slate-700' : 'bg-slate-800 hover:bg-slate-700 border-slate-700 text-slate-200'
                }`}
              >
                <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                {g.card.quote}
              </button>
            )}
          </div>
          <p className={`mt-4 text-[11px] leading-snug ${muted}`}>{mt.typicalNote}</p>
        </div>
      </div>
    </section>
  );
};
