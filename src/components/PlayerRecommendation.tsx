import React from 'react';
import { Cpu, PlayCircle, AlertTriangle, Type } from 'lucide-react';
import { fill, useSectionText } from '../i18n/sectionText';
import { moduleText } from '../i18n/sections/modules';
import { ethernetPortsNeeded, playerLimits, recommendPlayers, type PlayerRole } from '../data/ledPlayers';
import type { ModuleColour } from '../data/ledModules';

interface PlayerRecommendationProps {
  widthPx: number;
  heightPx: number;
  isLight: boolean;
  /** Module colour type; single/dual-colour signs get sign cards instead of video players. */
  colour?: ModuleColour;
}

const num = (value: number) => value.toLocaleString('en-US');

/** Smallest unit per brand able to drive a wall of this resolution: sign cards for single/dual colour, media players and live controllers for full colour. */
export const PlayerRecommendation: React.FC<PlayerRecommendationProps> = ({ widthPx, heightPx, isLight, colour = 'full' }) => {
  const mt = useSectionText(moduleText);
  const recs = recommendPlayers(widthPx, heightPx, colour);
  const sign = colour !== 'full';
  const muted = isLight ? 'text-slate-600' : 'text-slate-400';
  const tile = `p-2.5 rounded-lg border ${isLight ? 'bg-white border-slate-300' : 'bg-slate-900 border-slate-800'}`;

  const groups: Array<{ role: PlayerRole; label: string; Icon: typeof Cpu }> = [
    { role: 'sign', label: mt.players.sign, Icon: Type },
    { role: 'media', label: mt.players.media, Icon: PlayCircle },
    { role: 'controller', label: mt.players.controller, Icon: Cpu }
  ];

  const unit = (label: string, rec: typeof recs[number]) => (
    <div key={`${rec.brand}-${rec.role}`} className={tile}>
      <div className={`text-[10px] font-mono uppercase ${muted}`}>{label}</div>
      {rec.player ? (
        <>
          <div className="text-sm font-bold font-mono text-cyan-600 dark:text-cyan-400">{rec.player.model}</div>
          <div className={`text-[10px] ${muted}`}>
            {sign
              ? `${playerLimits(rec.player, colour).maxWidthPx} × ${playerLimits(rec.player, colour).maxHeightPx} px`
              : fill(mt.players.capacity, { px: num(rec.player.capacityPx) })}
          </div>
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
        {sign
          ? fill(mt.players.signResolution, { w: num(widthPx), h: num(heightPx), px: num(widthPx * heightPx) })
          : fill(mt.players.resolution, { w: num(widthPx), h: num(heightPx), px: num(widthPx * heightPx), ports: ethernetPortsNeeded(widthPx, heightPx) })}
      </p>
      {groups.map(({ role, label, Icon }) => {
        const list = recs.filter(r => r.role === role);
        if (!list.length) return null;
        return (
          <React.Fragment key={role}>
            <div className={`flex items-center gap-1.5 text-[11px] font-semibold mb-1.5 ${muted}`}>
              <Icon className="w-3.5 h-3.5" aria-hidden="true" />
              {label}
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-3">
              {list.map(rec => unit(rec.brand, rec))}
            </div>
          </React.Fragment>
        );
      })}
      <p className={`text-[10px] leading-snug ${muted}`}>{sign ? mt.players.signNote : mt.players.note}</p>
    </div>
  );
};
