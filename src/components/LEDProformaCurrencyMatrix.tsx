import React, { useState } from 'react';
import { Eye, Sliders, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { LED_MODULES, exactPitchMm, isSignModule, pitchCode } from '../data/ledModules';
import { useModuleStock } from '../hooks/useModuleStock';
import { moduleText } from '../i18n/sections/modules';
import { fill, useSectionText } from '../i18n/sectionText';
import { proformaText } from '../i18n/sections/forms';
import { PROFORMA_SIZE, isProformaSize, moduleName, screenBuild, type ProformaRequest, type QuotePrefill } from '../lib/proformaRequest';
import { ProformaPreviewDialog } from './ProformaPreviewDialog';

/** Every catalog module, finest first; indoor before outdoor at the same pitch. */
const PROFORMA_SPECS = LED_MODULES.slice().sort((a, b) =>
  exactPitchMm(a) - exactPitchMm(b) || a.environment.localeCompare(b.environment) || a.technology.localeCompare(b.technology));

const PRESETS = [
  { id: 'small', widthM: 4.8, heightM: 2.7 },
  { id: 'standard', widthM: 6.4, heightM: 3.6 },
  { id: 'sanctuary', widthM: 9.6, heightM: 3.84 },
  { id: 'dooh', widthM: 14, heightM: 6 }
] as const;

interface Props {
  onTransferToRFQ?: (prefill: QuotePrefill) => void;
}

export const LEDProformaCurrencyMatrix: React.FC<Props> = ({ onTransferToRFQ }) => {
  const { theme } = useApp();
  const p = useSectionText(proformaText);
  const mt = useSectionText(moduleText);
  const stock = useModuleStock();
  const isLight = theme === 'light';

  const [widthM, setWidthM] = useState(6.4);
  const [heightM, setHeightM] = useState(3.6);
  const [selectedSpecId, setSelectedSpecId] = useState('p2.5-gob');
  const [structure, setStructure] = useState(true);
  const [installation, setInstallation] = useState(true);
  const [vat, setVat] = useState(true);
  const [clientName, setClientName] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [location, setLocation] = useState('');
  const [notes, setNotes] = useState('');
  const [preview, setPreview] = useState<{ request: ProformaRequest; leadText: string; date: Date } | null>(null);

  const spec = PROFORMA_SPECS.find(item => item.id === selectedSpecId) ?? PROFORMA_SPECS[0];
  const specStock = stock(spec);
  const sizeOk = isProformaSize(widthM) && isProformaSize(heightM);
  const build = sizeOk ? screenBuild(spec, widthM, heightM) : null;

  const openPreview = (event: React.FormEvent) => {
    event.preventDefault();
    if (!sizeOk || !clientName.trim() || !phone.trim()) return;
    setPreview({
      request: {
        spec, widthM, heightM, structure, installation, vat, clientName, phone, company, location, notes,
        leadTime: specStock.leadEnglish,
        inStock: specStock.availability === 'in_stock'
      },
      leadText: specStock.leadText,
      date: new Date()
    });
  };

  const field = `w-full px-3.5 py-2.5 text-sm rounded-xl border transition-colors ${
    isLight ? 'bg-slate-50 border-slate-300 text-slate-900' : 'bg-slate-900 border-slate-700 text-white'
  }`;
  const label = `block text-xs font-medium mb-1 ${isLight ? 'text-slate-700' : 'text-slate-300'}`;
  const heading = 'text-sm font-bold font-display text-cyan-700 dark:text-cyan-400';
  const optional = <span className="font-normal text-slate-500 dark:text-slate-400"> ({p.optional})</span>;

  const sizes = [
    { id: 'width', text: p.width, aria: p.widthAria, value: widthM, set: setWidthM, sliderMin: 1.5, sliderMax: 24 },
    { id: 'height', text: p.height, aria: p.heightAria, value: heightM, set: setHeightM, sliderMin: 1, sliderMax: 12 }
  ];
  const options = [
    { text: p.optStructure, checked: structure, set: setStructure },
    { text: p.optInstall, checked: installation, set: setInstallation },
    { text: p.optVat, checked: vat, set: setVat }
  ];

  return (
    <section id="proforma-matrix" className="py-20 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mb-10">
        <div className="text-xs font-mono font-bold text-cyan-600 dark:text-cyan-400 mb-2 uppercase tracking-wider flex items-center gap-2">
          <Sparkles className="w-3.5 h-3.5 text-amber-500" aria-hidden="true" />
          <span>{p.tag}</span>
        </div>
        <h2 className={`text-3xl sm:text-4xl font-extrabold font-display tracking-tight [text-wrap:balance] ${isLight ? 'text-slate-900' : 'text-white'}`}>
          {p.title}
        </h2>
        <p className={`mt-3 text-sm sm:text-base leading-relaxed ${isLight ? 'text-slate-600' : 'text-slate-300'}`}>{p.intro}</p>
      </div>

      <form
        id="proforma-form"
        onSubmit={openPreview}
        className={`rounded-3xl border p-5 sm:p-8 ${isLight ? 'bg-white border-slate-200 shadow-sm text-slate-900' : 'bg-slate-950 border-slate-800 shadow-xl text-slate-100'}`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-8">
          <div className="space-y-8 min-w-0">
            <fieldset className="space-y-4 min-w-0">
              <legend className={`${heading} flex items-center gap-2`}>
                <Sliders className="w-4 h-4" aria-hidden="true" />
                <span>{p.step1}</span>
              </legend>
              <p className="text-xs text-slate-500 dark:text-slate-400">{p.step1Hint}</p>

              <div className="flex flex-wrap gap-2">
                {PRESETS.map(preset => {
                  const active = preset.widthM === widthM && preset.heightM === heightM;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => { setWidthM(preset.widthM); setHeightM(preset.heightM); }}
                      className={`px-3 py-2 rounded-lg border text-xs transition-colors cursor-pointer hover:border-cyan-500 ${
                        active
                          ? 'bg-cyan-500/10 border-cyan-500 text-cyan-700 dark:text-cyan-300 font-semibold'
                          : 'border-slate-300 dark:border-slate-700'
                      }`}
                    >
                      {p.presets[preset.id]} ({preset.widthM} × {preset.heightM} m)
                    </button>
                  );
                })}
              </div>

              {sizes.map(size => (
                <div key={size.id}>
                  <div className="flex items-center justify-between gap-3 mb-2">
                    <label htmlFor={`proforma-${size.id}`} className="text-xs font-medium text-slate-700 dark:text-slate-300">{size.text}</label>
                    <input
                      id={`proforma-${size.id}`}
                      type="number"
                      inputMode="decimal"
                      step="any"
                      min={PROFORMA_SIZE.min}
                      max={PROFORMA_SIZE.max}
                      required
                      value={Number.isFinite(size.value) ? size.value : ''}
                      onChange={e => size.set(e.target.value === '' ? Number.NaN : e.target.valueAsNumber)}
                      className={`${field} !w-28 text-right tabular-nums`}
                    />
                  </div>
                  <input
                    type="range"
                    aria-label={size.aria}
                    min={size.sliderMin}
                    max={size.sliderMax}
                    step="0.1"
                    value={Number.isFinite(size.value) ? size.value : size.sliderMin}
                    onChange={e => size.set(e.target.valueAsNumber)}
                    className="w-full accent-cyan-500"
                  />
                </div>
              ))}
            </fieldset>

            <fieldset className="space-y-3 min-w-0">
              <legend className={heading}>{p.step2}</legend>
              <select aria-label={p.pitchAria} value={spec.id} onChange={e => setSelectedSpecId(e.target.value)} className={`${field} cursor-pointer`}>
                {PROFORMA_SPECS.map(item => (
                  <option key={item.id} value={item.id}>
                    {pitchCode(item)} — {item.technology} · {mt.env[item.environment]} · {item.ledPackage}{isSignModule(item) ? ` · ${mt.signModule}` : ''} ({stock(item).availability === 'in_stock' ? p.inStock : p.customImport})
                  </option>
                ))}
              </select>

              <div aria-live="polite" className={`text-xs p-4 rounded-xl border ${isLight ? 'bg-cyan-50 border-cyan-200' : 'bg-cyan-950/40 border-cyan-800/40'}`}>
                {build ? (
                  <dl className="space-y-2">
                    <SummaryRow name={p.buildSize} value={`${build.size} m · ${fill(build.isCabinet ? p.cabinets : p.modules, { w: build.across, h: build.down })}`} />
                    <SummaryRow name={p.resolution} value={`${build.pixelsW} × ${build.pixelsH} px`} />
                    <SummaryRow name={p.delivery} value={specStock.leadText} />
                  </dl>
                ) : (
                  <p>{fill(p.sizeError, { min: PROFORMA_SIZE.min, max: PROFORMA_SIZE.max })}</p>
                )}
              </div>
            </fieldset>
          </div>

          <div className="space-y-8 min-w-0">
            <fieldset className="space-y-1 min-w-0">
              <legend className={`${heading} mb-2`}>{p.step3}</legend>
              {options.map(option => (
                <label key={option.text} className="flex items-start gap-2.5 py-1.5 text-sm cursor-pointer">
                  <input type="checkbox" checked={option.checked} onChange={e => option.set(e.target.checked)} className="mt-0.5 w-4 h-4 shrink-0 accent-cyan-500" />
                  <span>{option.text}</span>
                </label>
              ))}
            </fieldset>

            <fieldset className="min-w-0">
              <legend className={`${heading} mb-3`}>{p.recipient}</legend>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="proforma-name" className={label}>{p.clientPlaceholder} *</label>
                  <input id="proforma-name" type="text" required pattern=".*\S.*" maxLength={120} autoComplete="name" value={clientName} onChange={e => setClientName(e.target.value)} className={field} />
                </div>
                <div>
                  <label htmlFor="proforma-phone" className={label}>{p.phoneLabel} *</label>
                  <input id="proforma-phone" type="tel" required pattern=".*[0-9].*" maxLength={40} autoComplete="tel" placeholder="+251 9..." value={phone} onChange={e => setPhone(e.target.value)} className={field} />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="proforma-company" className={label}>{p.companyPlaceholder}{optional}</label>
                  <input id="proforma-company" type="text" maxLength={160} autoComplete="organization" value={company} onChange={e => setCompany(e.target.value)} className={field} />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="proforma-location" className={label}>{p.addressPlaceholder}{optional}</label>
                  <input id="proforma-location" type="text" maxLength={200} value={location} onChange={e => setLocation(e.target.value)} className={field} />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="proforma-notes" className={label}>{p.notesLabel}{optional}</label>
                  <textarea id="proforma-notes" rows={3} maxLength={500} value={notes} onChange={e => setNotes(e.target.value)} className={field} />
                </div>
              </div>
            </fieldset>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="text-xs text-slate-600 dark:text-slate-400 max-w-md">
            {build && <strong className="block text-sm text-slate-900 dark:text-white mb-1">{moduleName(spec)} · {build.size} m</strong>}
            {p.previewHint}
          </div>
          <button type="submit" className="w-full sm:w-auto shrink-0 px-6 py-3 rounded-xl brand-gradient hover:opacity-95 text-slate-950 font-bold text-sm flex items-center justify-center gap-2 cursor-pointer shadow-md">
            <Eye className="w-4 h-4" aria-hidden="true" />
            <span>{p.previewButton}</span>
          </button>
        </div>
      </form>

      {preview && (
        <ProformaPreviewDialog
          {...preview}
          onClose={() => setPreview(null)}
          onUseWebsiteForm={onTransferToRFQ && (prefill => { setPreview(null); onTransferToRFQ(prefill); })}
        />
      )}
    </section>
  );
};

const SummaryRow = ({ name, value }: { name: string; value: string }) => (
  <div className="flex flex-wrap items-baseline justify-between gap-x-4">
    <dt className="text-slate-600 dark:text-slate-300">{name}</dt>
    <dd className="font-semibold tabular-nums">{value}</dd>
  </div>
);
