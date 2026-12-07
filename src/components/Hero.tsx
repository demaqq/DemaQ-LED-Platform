import React, { useState } from 'react';
import { SiteConfig, PortfolioItem } from '../types';
import { portfolioItems } from '../data/mockData';
import { ArrowRight, Calculator, MapPin } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { LazyImage } from './common/LazyImage';
import { ScrollStrip } from './common/ScrollStrip';
import { useSectionText } from '../i18n/sectionText';
import { heroText } from '../i18n/sections/hero';

interface HeroProps {
  config: SiteConfig;
  onExploreCalculator: () => void;
  onExploreProducts: () => void;
  onSelectPortfolioForCalc?: (portfolio: PortfolioItem) => void;
  onSelectPortfolioForRFQ?: (portfolio: PortfolioItem) => void;
}

export const Hero: React.FC<HeroProps> = ({
  config,
  onExploreCalculator,
  onExploreProducts,
  onSelectPortfolioForCalc,
  onSelectPortfolioForRFQ
}) => {
  const { theme, t } = useApp();
  const h = useSectionText(heroText);
  // Display text for a portfolio item in the current language; callbacks still receive the original item.
  const localize = (item: PortfolioItem) => ({
    ...item,
    ...h.common,
    ...(h.portfolio as Record<string, { title: string; category: string; pitch: string } | undefined>)[item.id]
  });
  const [selectedPortfolioIndex, setSelectedPortfolioIndex] = useState(0);
  const activePortfolio = portfolioItems[selectedPortfolioIndex] || portfolioItems[0];
  const shown = localize(activePortfolio);
  const isLight = theme === 'light';

  return (
    <section id="hero" className="relative pt-6 pb-14 md:pt-12 md:pb-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl">
          <p className={`text-sm font-semibold mb-3 ${isLight ? 'text-cyan-700' : 'text-cyan-300'}`}>
            {t.nav.inStockBadge}
          </p>

          <h1
            className={`text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight font-display leading-[1.12] mb-4 [text-wrap:balance] ${
              isLight ? 'text-slate-950' : 'text-white'
            }`}
          >
            {t.hero.headline1}{' '}
            <span className={isLight ? 'text-cyan-700' : 'text-cyan-300'}>{t.hero.headline2}</span>{' '}
            {t.hero.headlineCity}
          </h1>
          {/* The logo's blue-to-gold stroke, used once as an accent */}
          <div className="brand-gradient h-1 w-20 rounded-full mb-5" aria-hidden="true" />

          <p className={`text-base sm:text-lg leading-relaxed max-w-2xl mb-7 ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>
            {t.hero.subhead}
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <a
              href="#rfq"
              className="brand-gradient inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-bold text-slate-950 rounded-xl transition-opacity hover:opacity-90"
            >
              <span>{t.nav.rfq}</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href={config.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold rounded-xl border transition-colors ${
                isLight
                  ? 'bg-white hover:bg-slate-50 text-slate-800 border-slate-300'
                  : 'bg-transparent hover:bg-white/5 text-slate-100 border-slate-600'
              }`}
            >
              <span>WhatsApp {config.phone}</span>
            </a>
          </div>

          <button
            type="button"
            onClick={onExploreCalculator}
            className={`mt-5 inline-flex items-center gap-2 text-sm font-semibold underline-offset-4 hover:underline cursor-pointer ${
              isLight ? 'text-cyan-700' : 'text-cyan-300'
            }`}
          >
            <Calculator className="w-4 h-4" />
            <span>{t.hero.calcCta}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* HERO PORTFOLIO SHOWCASE SECTION */}
        <div id="hero-portfolios" className="mt-12 sm:mt-16 scroll-mt-24">
          <span id="portfolios" className="scroll-mt-24 block" />
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-4">
            <div>
              <div className={`text-sm font-semibold mb-1 ${isLight ? 'text-cyan-700' : 'text-cyan-300'}`}>
                {t.hero.featuredWork}
              </div>
              <h2 className={`text-base sm:text-lg font-bold font-display ${isLight ? 'text-slate-900' : 'text-white'}`}>
                {t.hero.viewAllWork || 'Featured LED Screen Deployments by DemaQ'}
              </h2>
            </div>
            <div className={`text-xs ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
              {t.hero.clientReview || 'Addis Ababa & Regional Turnkey Projects'}
            </div>
          </div>

          {/* Portfolio Tabs Navigation (Mobile Horizontally Scrollable) */}
          <ScrollStrip wrapperClassName="mb-4" className="flex gap-2 py-1" activeKey={selectedPortfolioIndex} ariaLabel={h.conceptsLabel}>
            {portfolioItems.map((item, index) => {
              const isActive = index === selectedPortfolioIndex;
              const label = localize(item);
              return (
                <button
                  data-strip-active={isActive}
                  key={item.id}
                  onClick={() => setSelectedPortfolioIndex(index)}
                  className={`px-3.5 py-2 rounded-xl text-xs whitespace-nowrap transition-all flex items-center gap-2 cursor-pointer ${
                    isActive
                      ? isLight
                        ? 'bg-cyan-100 text-cyan-900 border border-cyan-400 font-bold shadow-sm'
                        : 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/60'
                      : isLight
                      ? 'bg-slate-100 text-slate-600 border border-slate-300 hover:text-slate-900'
                      : 'bg-slate-900/80 text-slate-400 border border-slate-800 hover:text-white hover:border-slate-700'
                  }`}
                >
                  <span className={`w-2 h-2 rounded-full ${isActive ? 'bg-cyan-500' : 'bg-slate-400 dark:bg-slate-600'}`} />
                  <span className="font-semibold">{label.category}</span>
                  <span className="text-[10px] opacity-90 hidden sm:inline">({label.location})</span>
                </button>
              );
            })}
          </ScrollStrip>

          {/* Active Portfolio Hero Display Card */}
          <div
            className={`relative rounded-2xl overflow-hidden border transition-all duration-300 ${
              isLight
                ? 'border-slate-300/80 bg-white/80 backdrop-blur-xl text-slate-900 shadow-2xl shadow-slate-900/12 ring-1 ring-slate-900/5'
                : 'border-slate-800 bg-slate-950 text-slate-100 shadow-2xl shadow-black/80'
            }`}
          >
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Media Carrier (8 Cols on Desktop) */}
              <div className={`lg:col-span-8 relative aspect-[16/9] lg:aspect-auto lg:h-[460px] w-full overflow-hidden ${
                isLight ? 'bg-slate-100' : 'bg-slate-900'
              }`}>
                <LazyImage
                  src={activePortfolio.image}
                  sizes="(min-width: 1024px) 66vw, 100vw"
                  alt={shown.title}
                  aspectRatio="16/9"
                  priority={true}
                  className="w-full h-full lg:h-[460px]"
                  imgClassName="transition-all duration-700"
                />
                <div
                  className={`absolute inset-0 pointer-events-none ${
                    isLight
                      ? 'bg-gradient-to-t from-black/30 via-transparent to-transparent'
                      : 'bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-slate-950/80'
                  }`}
                />

                {/* Badges on Image */}
                <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-slate-950/90 backdrop-blur-md text-cyan-300 text-xs font-mono font-bold rounded-lg border border-cyan-800/80 shadow-md">
                    {shown.category}
                  </span>
                  <span className="px-3 py-1 bg-emerald-950/90 backdrop-blur-md text-emerald-300 text-xs font-mono font-semibold rounded-lg border border-emerald-800/80 shadow-md">
                    {shown.metric}
                  </span>
                </div>
              </div>

              {/* Technical Telemetry & Specifications Panel */}
              <div
                className={`lg:col-span-4 p-5 sm:p-6 lg:p-7 flex flex-col justify-between border-t lg:border-t-0 lg:border-l ${
                  isLight
                    ? 'bg-white/70 backdrop-blur-md border-slate-200'
                    : 'bg-slate-950 border-slate-800'
                }`}
              >
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center gap-1.5 text-xs text-cyan-600 dark:text-cyan-400 font-mono mb-1">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{shown.venue} · {shown.location}</span>
                    </div>
                    <h3 className={`text-xl sm:text-2xl font-bold font-display ${isLight ? 'text-slate-900' : 'text-white'}`}>
                      {shown.title}
                    </h3>
                  </div>

                  {/* Hardware Spec HUD */}
                  <div
                    className={`space-y-2.5 pt-3 border-t text-xs font-mono ${
                      isLight ? 'border-slate-200 text-slate-700' : 'border-slate-800/80 text-slate-300'
                    }`}
                  >
                    <div className={`flex justify-between items-center py-1.5 border-b ${isLight ? 'border-slate-100' : 'border-slate-900'}`}>
                      <span className="text-slate-600 dark:text-slate-400">{h.specs.screenSize}</span>
                      <span className={`font-bold ${isLight ? 'text-slate-900' : 'text-white'}`}>
                        {shown.screenSize}
                      </span>
                    </div>
                    <div className={`flex justify-between items-center py-1.5 border-b ${isLight ? 'border-slate-100' : 'border-slate-900'}`}>
                      <span className="text-slate-600 dark:text-slate-400">{h.specs.pixelPitch}</span>
                      <span className="text-cyan-600 dark:text-cyan-300 font-bold">{shown.pitch}</span>
                    </div>
                    <div className={`flex justify-between items-center py-1.5 border-b ${isLight ? 'border-slate-100' : 'border-slate-900'}`}>
                      <span className="text-slate-600 dark:text-slate-400">{h.specs.controller}</span>
                      <span className={isLight ? 'text-slate-900 font-semibold' : 'text-slate-200'}>{h.specs.controllerValue}</span>
                    </div>
                    <div className="flex justify-between items-center py-1.5">
                      <span className="text-slate-600 dark:text-slate-400">{h.specs.keyNote}</span>
                      <span className="text-amber-600 dark:text-amber-400 font-semibold">{shown.metric}</span>
                    </div>
                  </div>
                </div>

                {/* Portfolio CTAs */}
                <div className="pt-6 space-y-2">
                  <button
                    onClick={() => {
                      if (onSelectPortfolioForCalc) {
                        onSelectPortfolioForCalc(activePortfolio);
                      } else {
                        onExploreCalculator();
                      }
                    }}
                    className="w-full py-2.5 px-4 text-xs font-bold text-slate-950 bg-cyan-400 hover:bg-cyan-300 rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-md"
                  >
                    <Calculator className="w-3.5 h-3.5" />
                    <span>{t.hero.calcCta || 'Launch Wall Calculator'}</span>
                  </button>

                  <a
                    href={`https://wa.me/251942992799?text=${encodeURIComponent(
                      `Hello DEMAQ! I am inquiring about the ${activePortfolio.title} (${activePortfolio.screenSize}, ${activePortfolio.pitch}). Could you provide quotation details for my project?`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full py-2.5 px-4 text-xs font-semibold rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer border ${
                      isLight
                        ? 'bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border-emerald-300'
                        : 'bg-emerald-950/60 hover:bg-emerald-900/60 text-emerald-300 hover:text-white border-emerald-700/60'
                    }`}
                  >
                    <span>{t.nav.directCall || h.whatsappCta}</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Thumbnail switcher bar at the bottom */}
            <div
              className={`p-3 border-t grid grid-cols-2 sm:grid-cols-4 gap-2 ${
                isLight ? 'bg-slate-100/60 backdrop-blur-md border-slate-300/70' : 'bg-slate-900/80 border-slate-800'
              }`}
            >
              {portfolioItems.map((item, idx) => {
                const isSelected = idx === selectedPortfolioIndex;
                return (
                  <button
                    key={item.id}
                    onClick={() => setSelectedPortfolioIndex(idx)}
                    className={`p-2 rounded-lg text-left transition-all flex items-center gap-2.5 cursor-pointer ${
                      isSelected
                        ? isLight
                          ? 'bg-white/95 border-2 border-cyan-500 shadow-md ring-1 ring-cyan-500/20'
                          : 'bg-slate-800 border border-cyan-500/60'
                        : isLight
                        ? 'bg-white/70 backdrop-blur-xs border border-slate-300/80 hover:border-slate-400 hover:bg-white/90 shadow-xs'
                        : 'bg-slate-950/50 border border-transparent hover:border-slate-700'
                    }`}
                  >
                    <img
                      src={`${import.meta.env.BASE_URL}assets/demaq-${item.id}-40.webp`}
                      srcSet={`${import.meta.env.BASE_URL}assets/demaq-${item.id}-40.webp 1x, ${import.meta.env.BASE_URL}assets/demaq-${item.id}-80.webp 2x`}
                      alt={localize(item).title}
                      width="40"
                      height="40"
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="w-10 h-10 object-cover rounded-md shrink-0"
                    />
                    <div className="overflow-hidden">
                      <div className={`text-[11px] font-bold truncate font-display ${isLight ? 'text-slate-900' : 'text-white'}`}>
                        {localize(item).title}
                      </div>
                      <div className="text-[9px] text-cyan-600 dark:text-cyan-400 font-mono truncate">
                        {localize(item).category}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
