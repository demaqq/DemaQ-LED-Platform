import React, { useEffect, useState } from 'react';
import { Save, RotateCcw } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { db, doc, setDoc } from '../lib/firebase';
import {
  DEFAULT_LEAD_DAYS, LED_MODULES, defaultAvailability, pitchCode, sanitizeStockOverrides,
  type StockOverride, type StockOverrides
} from '../data/ledModules';
import type { AvailabilityStatus } from '../types';

interface ModuleStockEditorProps {
  isLight: boolean;
  userId?: string;
}

interface DraftRow {
  availability: '' | AvailabilityStatus;
  min: string;
  max: string;
}

const toDraft = (overrides: StockOverrides): Record<string, DraftRow> =>
  Object.fromEntries(LED_MODULES.map(spec => {
    const o = overrides[spec.id];
    return [spec.id, { availability: o?.availability ?? '', min: o?.leadDays ? String(o.leadDays[0]) : '', max: o?.leadDays ? String(o.leadDays[1]) : '' }];
  }));

const STATUS_LABEL: Record<AvailabilityStatus, string> = { in_stock: 'In stock', import_by_order: 'Import to order' };

/** Admin table that overrides the default stock rule and lead time per catalog module (siteSettings/moduleStock). */
export const ModuleStockEditor: React.FC<ModuleStockEditorProps> = ({ isLight, userId }) => {
  const { stockOverrides } = useApp();
  const [draft, setDraft] = useState(() => toDraft(stockOverrides));
  const [dirty, setDirty] = useState(false);
  const [status, setStatus] = useState<{ kind: 'ok' | 'error'; text: string } | null>(null);
  const [saving, setSaving] = useState(false);

  // Follow live changes (e.g. another admin saving) until this admin starts editing.
  useEffect(() => {
    if (!dirty) setDraft(toDraft(stockOverrides));
  }, [stockOverrides, dirty]);

  const update = (id: string, patch: Partial<DraftRow>) => {
    setDraft(current => ({ ...current, [id]: { ...current[id], ...patch } }));
    setDirty(true);
    setStatus(null);
  };

  const buildOverrides = (): StockOverrides | string => {
    const result: Record<string, StockOverride> = {};
    for (const spec of LED_MODULES) {
      const row = draft[spec.id];
      if (!row?.availability) continue;
      const hasMin = row.min.trim() !== '';
      const hasMax = row.max.trim() !== '';
      if (hasMin !== hasMax) return `${pitchCode(spec)} ${spec.technology}: enter both minimum and maximum days, or neither.`;
      if (hasMin) {
        const min = Number(row.min);
        const max = Number(row.max);
        if (!Number.isInteger(min) || !Number.isInteger(max) || min < 0 || max > 365 || min > max) {
          return `${pitchCode(spec)} ${spec.technology}: lead days must be whole numbers from 0 to 365, minimum not above maximum.`;
        }
        result[spec.id] = { availability: row.availability, leadDays: [min, max] };
      } else {
        result[spec.id] = { availability: row.availability };
      }
    }
    return sanitizeStockOverrides(result);
  };

  const save = async () => {
    const overrides = buildOverrides();
    if (typeof overrides === 'string') {
      setStatus({ kind: 'error', text: overrides });
      return;
    }
    setSaving(true);
    try {
      await setDoc(doc(db, 'siteSettings', 'moduleStock'), {
        overrides,
        updatedAt: new Date().toISOString(),
        updatedBy: userId ?? null
      });
      setDirty(false);
      setStatus({ kind: 'ok', text: `Saved. ${Object.keys(overrides).length} module(s) override the default rule; the website updates immediately.` });
    } catch (error) {
      console.error('Unable to save module stock:', error);
      setStatus({ kind: 'error', text: 'Could not save. Check that you are signed in as an admin and try again.' });
    } finally {
      setSaving(false);
    }
  };

  const input = `w-14 border rounded-lg px-2 py-1 text-xs ${isLight ? 'bg-white border-slate-300 text-slate-900' : 'bg-slate-900 border-slate-700 text-white'}`;
  const muted = isLight ? 'text-slate-500' : 'text-slate-400';

  return (
    <section className={`mt-6 p-6 rounded-2xl border space-y-4 ${isLight ? 'bg-white border-slate-200 shadow-2xs' : 'bg-slate-950 border-slate-800'}`}>
      <div className={`flex flex-wrap items-center justify-between gap-3 border-b pb-4 ${isLight ? 'border-slate-200' : 'border-slate-800'}`}>
        <div>
          <h4 className={`text-base font-bold font-display ${isLight ? 'text-slate-900' : 'text-white'}`}>Module Stock & Lead Times</h4>
          <p className={`text-xs ${muted}`}>
            Default rule: SMD/GOB from P2.5 in stock ({DEFAULT_LEAD_DAYS.in_stock.join('–')} days); COB and finer pitches imported ({DEFAULT_LEAD_DAYS.import_by_order.join('–')} days).
            Override a module only when stock differs. Leave lead days empty to use the default for the chosen status.
          </p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            disabled={!dirty || saving}
            onClick={() => { setDraft(toDraft(stockOverrides)); setDirty(false); setStatus(null); }}
            className={`px-3 py-2 rounded-xl border text-xs font-semibold flex items-center gap-1.5 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
              isLight ? 'bg-white border-slate-300 text-slate-700 hover:bg-slate-100' : 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800'
            }`}
          >
            <RotateCcw className="w-3.5 h-3.5" /> Discard
          </button>
          <button
            type="button"
            disabled={!dirty || saving}
            onClick={save}
            className="px-4 py-2 rounded-xl bg-cyan-700 hover:bg-cyan-800 text-white font-bold text-xs flex items-center gap-1.5 cursor-pointer shadow-xs disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Save className="w-4 h-4" /> {saving ? 'Saving…' : 'Save Stock'}
          </button>
        </div>
      </div>

      {status && (
        <p role={status.kind === 'error' ? 'alert' : 'status'} className={`text-xs ${status.kind === 'error' ? 'text-red-500' : 'text-emerald-600 dark:text-emerald-400'}`}>
          {status.text}
        </p>
      )}

      <div className="overflow-x-auto">
        <table className="w-full text-xs text-left min-w-[560px]">
          <thead className={muted}>
            <tr>
              <th scope="col" className="py-2 pr-3">Module</th>
              <th scope="col" className="py-2 pr-3">Default</th>
              <th scope="col" className="py-2 pr-3">Override</th>
              <th scope="col" className="py-2">Lead days (min – max)</th>
            </tr>
          </thead>
          <tbody className={`divide-y ${isLight ? 'divide-slate-200' : 'divide-slate-800'}`}>
            {LED_MODULES.map(spec => {
              const row = draft[spec.id];
              const label = `${pitchCode(spec)} ${spec.technology} ${spec.environment}${spec.cabinets.some(c => c.startsWith('rental')) ? ' rental' : ''}${spec.hub ? ` ${spec.colour ?? 'full'}-colour sign` : ''}`;
              return (
                <tr key={spec.id} className={row.availability ? (isLight ? 'bg-amber-50/60' : 'bg-amber-950/20') : undefined}>
                  <th scope="row" className={`py-1.5 pr-3 font-mono font-semibold whitespace-nowrap ${isLight ? 'text-slate-900' : 'text-white'}`}>{label}</th>
                  <td className={`py-1.5 pr-3 ${muted}`}>{STATUS_LABEL[defaultAvailability(spec)]}</td>
                  <td className="py-1.5 pr-3">
                    <select
                      aria-label={`Stock status for ${label}`}
                      value={row.availability}
                      onChange={e => update(spec.id, { availability: e.target.value as DraftRow['availability'] })}
                      className={`border rounded-lg px-2 py-1 text-xs ${isLight ? 'bg-white border-slate-300 text-slate-900' : 'bg-slate-900 border-slate-700 text-white'}`}
                    >
                      <option value="">Use default</option>
                      <option value="in_stock">In stock</option>
                      <option value="import_by_order">Import to order</option>
                    </select>
                  </td>
                  <td className="py-1.5">
                    <div className="flex items-center gap-1.5">
                      <input
                        type="number" min={0} max={365} inputMode="numeric"
                        aria-label={`Minimum lead days for ${label}`}
                        disabled={!row.availability}
                        value={row.min}
                        placeholder={row.availability ? String(DEFAULT_LEAD_DAYS[row.availability][0]) : '–'}
                        onChange={e => update(spec.id, { min: e.target.value })}
                        className={`${input} disabled:opacity-40`}
                      />
                      <span className={muted}>–</span>
                      <input
                        type="number" min={0} max={365} inputMode="numeric"
                        aria-label={`Maximum lead days for ${label}`}
                        disabled={!row.availability}
                        value={row.max}
                        placeholder={row.availability ? String(DEFAULT_LEAD_DAYS[row.availability][1]) : '–'}
                        onChange={e => update(spec.id, { max: e.target.value })}
                        className={`${input} disabled:opacity-40`}
                      />
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
};
