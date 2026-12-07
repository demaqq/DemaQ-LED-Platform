import React, { useState } from 'react';
import { Loader2, Sparkles, TerminalSquare } from 'lucide-react';

export interface CommandResult { ok: boolean; message: string }

const EXAMPLES = [
  'blog: choosing single, dual or full-colour P10 sign modules',
  'write a buyer guide about indoor P2.5 vs P3 walls',
  'case study: Bole church, client St. Mary, 6 m x 3 m P2.5 GOB, NovaStar VX600, installed March 2026, replaced projector',
  'new case study',
  'open rfqs'
];

/** Command bar at the top of the admin studio. Commands create drafts or open editors; nothing is published. */
export function AdminCommandBar({ isLight, onRun }: { isLight: boolean; onRun: (text: string) => Promise<CommandResult> }) {
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<CommandResult | null>(null);
  const [showHelp, setShowHelp] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (busy || !text.trim()) return;
    setBusy(true);
    setResult(null);
    try {
      const outcome = await onRun(text);
      setResult(outcome);
      if (outcome.ok) setText('');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className={`rounded-2xl border p-3 sm:p-4 ${isLight ? 'bg-white border-slate-200' : 'bg-slate-950/60 border-slate-800'}`}>
      <form onSubmit={submit} className="flex flex-col sm:flex-row gap-2">
        <label className="sr-only" htmlFor="admin-command">Admin command</label>
        <div className="relative flex-1">
          <TerminalSquare className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${isLight ? 'text-slate-400' : 'text-slate-500'}`} aria-hidden />
          <input
            id="admin-command"
            value={text}
            onChange={e => setText(e.target.value)}
            disabled={busy}
            maxLength={6000}
            placeholder="Command: “blog: …”, “case study: <notes>”, “new blog”, “open rfqs”"
            className={`w-full pl-9 pr-3 py-2.5 rounded-xl border text-sm outline-none focus:ring-2 focus:ring-cyan-500/40 ${
              isLight ? 'bg-slate-50 border-slate-300 text-slate-900' : 'bg-slate-900 border-slate-700 text-slate-100'
            }`}
          />
        </div>
        <button
          type="submit"
          disabled={busy || !text.trim()}
          className="px-4 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 disabled:opacity-50 text-white text-sm font-semibold flex items-center justify-center gap-2"
        >
          {busy ? <Loader2 className="w-4 h-4 animate-spin" aria-hidden /> : <Sparkles className="w-4 h-4" aria-hidden />}
          {busy ? 'Working…' : 'Run'}
        </button>
      </form>
      <div className="mt-2 flex items-start justify-between gap-3 text-xs">
        <p role="status" aria-live="polite" className={result ? (result.ok ? (isLight ? 'text-emerald-700' : 'text-emerald-400') : (isLight ? 'text-amber-700' : 'text-amber-400')) : (isLight ? 'text-slate-500' : 'text-slate-400')}>
          {busy ? 'Running… AI drafts can take up to a minute.' : result?.message ?? 'Generated posts are saved as unpublished drafts and opened for review.'}
        </p>
        <button type="button" onClick={() => setShowHelp(v => !v)} className={`shrink-0 underline ${isLight ? 'text-cyan-700' : 'text-cyan-400'}`}>
          {showHelp ? 'Hide examples' : 'Examples'}
        </button>
      </div>
      {showHelp && (
        <ul className="mt-2 space-y-1">
          {EXAMPLES.map(example => (
            <li key={example}>
              <button
                type="button"
                onClick={() => setText(example)}
                className={`text-left text-xs font-mono hover:underline ${isLight ? 'text-slate-600' : 'text-slate-300'}`}
              >
                {example}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
