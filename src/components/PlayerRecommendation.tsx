import React from 'react';
import { Cpu, PlayCircle, AlertTriangle } from 'lucide-react';
import { fill, useSectionText } from '../i18n/sectionText';
import { moduleText } from '../i18n/sections/modules';
import { ethernetPortsNeeded, recommendPlayers } from '../data/ledPlayers';

interface PlayerRecommendationProps {
  widthPx: number;
  heightPx: number;
  isLight: boolean;
}

const num = (value: number) => value.toLocaleString('en-US');

/** Smallest media player per brand and live video controller able to drive a wall of this resolution. */
export const PlayerRecommendation: React.FC<PlayerRecommendationProps> = ({ widthPx, heightPx, isLight }) => {
  const mt = useSectionText(moduleText);
  const recs = recommendPlayers(widthPx, heightPx);
  const media = recs.filter(r => r.role === 'media');
  const controller = recs.find(r => r.role === 'controller');
  const muted = isLight ? 'text-slate-600' : 'text-slate-400';
  const tile = `p-2.5 rounded-lg border ${isLight ? 'bg-white border-slate-300' : 'bg-slate-900 border-slate-800'}`;

  const unit = (label: string, rec: typeof recs[number]) => (
    <div key={`${rec.brand}-${rec.role}`} className={tile}>
      <div className={`text-[10px] font-mono uppercase ${muted}`}>{label}</div>
      {rec.player ? (
        <>
          <div className="text-sm font-bold font-mono text-cyan-600 dark:text-cyan-400">{rec.player.model}</div>
          <div className={`text-[10px] ${muted}`}>{fill(mt.players.capacity, { px: num(rec.player.capacityPx) })}</div>
        </>
      ) : (
        <div className="flex items-start gap-1 text-[11px] text-amber-700 dark:text-amber-400">
          <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-px" aria-hidden="true" />
          <span>{mt.players.tooLarge}</span>
        </div>
      )}
    </div>
  );

  return (
    <div className={`p-3.5 rounded-xl border mb-5 text-xs ${isLight ? 'bg-slate-50 border-slate-300' : 'bg-slate-950/60 border-slate-800'}`}>
      <div className={`font-bold mb-1 flex items-center gap-1.5 ${isLight ? 'text-slate-900' : 'text-white'}`}>
        <Cpu className="w-4 h-4 text-cyan-500" aria-hidden="true" />
        {mt.players.heading}
      </div>
      <p className={`font-mono text-[11px] mb-3 ${muted}`}>
        {fill(mt.players.resolution, { w: num(widthPx), h: num(heightPx), px: num(widthPx * heightPx), ports: ethernetPortsNeeded(widthPx, heightPx) })}
      </p>
      <div className={`flex items-center gap-1.5 text-[11px] font-semibold mb-1.5 ${muted}`}>
        <PlayCircle className="w-3.5 h-3.5" aria-hidden="true" />
        {mt.players.media}
      </div>
      <div className="grid grid-cols-3 gap-2 mb-3">
        {media.map(rec => unit(rec.brand, rec))}
      </div>
      {controller && (
        <>
          <div className={`flex items-center gap-1.5 text-[11px] font-semibold mb-1.5 ${muted}`}>
            <Cpu className="w-3.5 h-3.5" aria-hidden="true" />
            {mt.players.controller}
          </div>
          <div className="grid grid-cols-3 gap-2 mb-2">{unit(controller.brand, controller)}</div>
        </>
      )}
      <p className={`text-[10px] leading-snug ${muted}`}>{mt.players.note}</p>
    </div>
  );
};
