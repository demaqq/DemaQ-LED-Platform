import React, { useState, useRef, useEffect } from 'react';
import { SiteConfig } from '../types';
import {
  Phone,
  FileText,
  Sparkles,
  ChevronDown,
  Layers,
  Boxes,
  Eye,
  Cpu,
  Briefcase,
  Camera,
  Sun,
  Moon,
  Check,
  ArrowRight,
  Search,
  Monitor,
  ShieldCheck,
  User as UserIcon
} from 'lucide-react';
import { DemaqLogo } from './DemaqLogo';
import { useApp } from '../context/AppContext';
import { SUPPORTED_LANGUAGES } from '../i18n/translations';
import type { User } from '../lib/firebase';
import { isAdminUser } from '../lib/adminAccess';

import { whenIdle } from '../lib/idle';
import { routePath, routeSlugForSection } from '../lib/seo';
import { ScrollStrip } from './common/ScrollStrip';
import { useSectionText } from '../i18n/sectionText';
import { headerText } from '../i18n/sections/header';

interface HeaderProps {
  config: SiteConfig;
  onOpenPortal?: () => void;
  onOpenAdmin?: () => void;
  onOpenAdminAutomation?: () => void;
  onNavigate: (sectionId: string) => void;
  onOpenSearch?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  config,
  onOpenPortal,
  onOpenAdmin,
  onOpenAdminAutomation,
  onNavigate,
  onOpenSearch
}) => {
  const { language, setLanguage, theme, toggleTheme, t } = useApp();
  const h = useSectionText(headerText);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);
  const [activeNavId, setActiveNavId] = useState<string>('');
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  const langDropdownRef = useRef<HTMLDivElement>(null);
  const isLight = theme === 'light';
  const scrollLockRef = useRef(false);
  const scrollLockTimer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(scrollLockTimer.current), []);
  const activeNavRef = useRef<string>('');
  const lastChangeRef = useRef(0);

  // ScrollSpy via scroll position. Debounced at 400ms so lazy-mounted sections
  // don't cause the highlight to flip back and forth (e.g. ai-architect <-> calculator).
  useEffect(() => {
    const ids = ['products', 'module-guide', 'calculator', 'solutions', 'case-studies', 'blog', 'maintenance',
      'ai-architect', 'comparison-matrix', 'controllers', 'technology-guide', 'sector-journeys',
      'pixel-pitch-visualizer', 'ar-visualizer', 'venue-visualizer', 'proforma-matrix'];
    let ticking = false;

    const updateActive = () => {
      if (scrollLockRef.current) return;
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const now = Date.now();
        const scrollTop = window.pageYOffset;
        const header = document.querySelector('header');
        const headerH = header ? Math.round(header.getBoundingClientRect().height) : 112;
        const offset = scrollTop + headerH + 120;
        let active = activeNavRef.current;
        let bestTop = -1;
        for (const id of ids) {
          const el = document.getElementById(id);
          if (!el) continue;
          const top = scrollTop + el.getBoundingClientRect().top;
          if (top <= offset && top > bestTop) {
            bestTop = top;
            active = id;
          }
        }
        if (active && active !== activeNavRef.current && now - lastChangeRef.current > 400) {
          activeNavRef.current = active;
          lastChangeRef.current = now;
          setActiveNavId(active);
        }
        ticking = false;
      });
    };

    updateActive();

    const main = document.querySelector('main');
    const mountObserver = new MutationObserver(updateActive);
    if (main) mountObserver.observe(main, { childList: true, subtree: true });

    window.addEventListener('scroll', updateActive, { passive: true });
    window.addEventListener('resize', updateActive, { passive: true });

    return () => {
      mountObserver.disconnect();
      window.removeEventListener('scroll', updateActive);
      window.removeEventListener('resize', updateActive);
    };
  }, []);

  // Listen to Firebase Auth state for displaying user profile badge
  useEffect(() => {
    let active = true;
    let unsubscribe = () => {};
    void whenIdle().then(() => import('../lib/firebase')).then(({ auth, onAuthStateChanged }) => {
      if (!active) return;
      unsubscribe = onAuthStateChanged(auth, user => setCurrentUser(user));
    }).catch(error => console.warn('User profile is unavailable:', error));
    return () => { active = false; unsubscribe(); };
  }, []);

  // The tools panel closes on Escape or a click outside the header.
  const headerRef = useRef<HTMLElement>(null);
  const langButtonRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!toolsOpen) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setToolsOpen(false); };
    const onPointer = (event: MouseEvent | TouchEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) setToolsOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onPointer);
    document.addEventListener('touchstart', onPointer);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onPointer);
      document.removeEventListener('touchstart', onPointer);
    };
  }, [toolsOpen]);

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent | TouchEvent) => {
      const target = event.target as Node;
      if (langDropdownRef.current && !langDropdownRef.current.contains(target)) {
        setLangDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, []);

  const handleNavClick = (id: string) => {
    if (id === 'client-portal') {
      if (onOpenPortal) onOpenPortal();
      setLangDropdownOpen(false);
      return;
    }
    setActiveNavId(id);
    activeNavRef.current = id;
    scrollLockRef.current = true;
    onNavigate(id);
    window.clearTimeout(scrollLockTimer.current);
    scrollLockTimer.current = window.setTimeout(() => { scrollLockRef.current = false; }, 800);
    setLangDropdownOpen(false);
    setToolsOpen(false);
  };

  // Real links, so search engines can follow them to each section's own page (/products, /am/blog, ...).
  const sectionHref = (id: string) => {
    const slug = routeSlugForSection(id);
    return slug ? routePath(language, slug) : `#${id}`;
  };
  const followNavLink = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    handleNavClick(id);
  };

  const currentLangObj = SUPPORTED_LANGUAGES.find((l) => l.code === language) || SUPPORTED_LANGUAGES[0];

  // Main sections stay in the strip; the other planning tools sit behind "More tools".
  const NAV_ITEMS = [
    { id: 'products', label: t.nav?.products || 'Products' },
    { id: 'module-guide', label: h.nav.moduleGuide },
    { id: 'solutions', label: t.solutions?.title || 'Solutions' },
    { id: 'case-studies', label: t.nav?.caseStudies || 'Case Studies' },
    { id: 'calculator', label: t.nav?.calculator || 'Wall Calculator' },
    { id: 'maintenance', label: t.nav?.maintenance || 'Maintenance' },
    { id: 'blog', label: t.nav?.blog || 'Blog' },
  ];
  const TOOL_ITEMS = [
    { id: 'ai-architect', label: t.nav?.aiArchitect || 'AI Architect', icon: Sparkles },
    { id: 'comparison-matrix', label: t.nav?.comparison || 'Compare Models', icon: Layers },
    { id: 'controllers', label: t.nav?.controllers || 'Controllers', icon: Cpu },
    { id: 'technology-guide', label: t.nav?.techGuide || 'Technology Guide', icon: Boxes },
    { id: 'sector-journeys', label: h.nav.sectorJourneys, icon: Briefcase },
    { id: 'pixel-pitch-visualizer', label: t.nav?.distanceVisualizer || 'Viewing Distance', icon: Eye },
    { id: 'ar-visualizer', label: t.nav?.arVisualizer || 'AR Visualizer', icon: Camera },
    { id: 'venue-visualizer', label: h.nav.beforeAfter, icon: Monitor },
    { id: 'proforma-matrix', label: h.nav.proforma, icon: FileText },
  ];
  const toolActive = TOOL_ITEMS.some(item => item.id === activeNavId);

  return (
    <header
      ref={headerRef}
      className={`fixed top-0 left-0 right-0 z-50 w-full backdrop-blur-xl transition-all duration-200 border-b ${
        isLight
            ? 'bg-white/95 border-slate-200 text-[var(--text-primary)]'
            : 'bg-[#0b1220]/95 border-slate-800 text-[var(--text-primary)]'
      }`}
    >
      <div
        className={`px-3 sm:px-6 lg:px-8 py-1 text-[11px] sm:text-xs flex items-center justify-between gap-3 border-b ${
          isLight ? 'bg-slate-50 border-slate-200 text-slate-600' : 'bg-slate-900 border-slate-800 text-slate-400'
        }`}
      >
        <span className="truncate">{h.topBar.stock}</span>
        <a
          href={config.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`shrink-0 flex items-center gap-1 font-semibold hover:underline ${isLight ? 'text-slate-800' : 'text-slate-200'}`}
        >
          <Phone className="w-3 h-3" />
          <span className="hidden sm:inline">{h.topBar.call}</span>
          <span>{config.phone}</span>
        </a>
      </div>

      {/* Main Navbar Header Row */}
      <div className="max-w-7xl mx-auto px-2 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-1.5 sm:gap-4 relative">
        {/* Left: Brand with Minimized DemaQ Logo */}
        <div className="flex items-center gap-1.5 shrink-0">
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('hero');
            }}
            className="hover:opacity-90 transition-opacity cursor-pointer flex items-center gap-1 sm:gap-1.5"
            aria-label="DemaQ Digital Solution"
          >
            <DemaqLogo size="sm" showText={true} theme={theme} />
          </a>
        </div>

        {/* Right Action Controls: Admin, Search, Language, Theme, Get Quote */}
        <div className="flex items-center gap-1 sm:gap-1.5 shrink-0 flex-nowrap">
          {/* Client Portal Button */}
          <button
            onClick={onOpenPortal}
            className={`h-8 sm:h-9 px-2 sm:px-3 rounded-xl border text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer shrink-0 relative ${
              isLight
                ? 'bg-white hover:bg-slate-50 border-slate-300 text-slate-800'
                : 'bg-slate-900 hover:bg-slate-800 border-slate-700 text-slate-200'
            }`}
            title={h.openClientPortal}
            aria-label={h.clientPortal}
          >
            <UserIcon className="w-3.5 h-3.5 shrink-0" />
            <span className="hidden min-[480px]:inline font-bold">{h.clientPortal}</span>
          </button>

          {/* Admin portal is hidden from public navigation; admins can open it via #admin. */}
          {isAdminUser(currentUser) && (
            <button
              onClick={onOpenAdmin}
              className={`h-8 sm:h-9 px-1.5 sm:px-3 rounded-xl border text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer shrink-0 relative ${
                isLight
                  ? 'bg-violet-50 hover:bg-violet-100 border-violet-300 text-violet-900 shadow-xs'
                  : 'bg-violet-950/60 hover:bg-violet-900/80 border-violet-500/50 text-violet-300'
              }`}
              title={h.openAdminPortal}
              aria-label={h.openAdminPortal}
            >
              <ShieldCheck className="w-3.5 h-3.5 text-violet-500 shrink-0" />
              <span className="hidden min-[480px]:inline font-bold">{h.adminPortal}</span>
              <span className="w-2 h-2 rounded-full bg-emerald-500" aria-label={h.adminSignedIn} />
            </button>
          )}

          {isAdminUser(currentUser) && (
            <button
              onClick={onOpenAdminAutomation}
              className={`h-8 sm:h-9 px-1.5 sm:px-3 rounded-xl border text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer shrink-0 ${
                isLight
                  ? 'bg-amber-50 hover:bg-amber-100 border-amber-300 text-amber-900 shadow-xs'
                  : 'bg-amber-950/60 hover:bg-amber-900/80 border-amber-500/50 text-amber-300'
              }`}
              title={h.openAiDrafts}
              aria-label={h.openAiDrafts}
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-500 shrink-0" />
              <span className="hidden min-[480px]:inline font-bold">{h.aiDrafts}</span>
            </button>
          )}



          {/* Quick Search Button (Hidden on very small screens to give room to Get Quote) */}
          <button
            onClick={onOpenSearch}
            className={`hidden xs:flex h-8 sm:h-9 px-1.5 sm:px-2 rounded-xl border text-xs font-semibold items-center justify-center gap-1 transition-colors cursor-pointer shrink-0 ${
              isLight
                ? 'bg-white/70 hover:bg-white/95 backdrop-blur-md border-slate-300/80 text-slate-800 shadow-xs'
                : 'bg-slate-900 hover:bg-slate-800 border-slate-700 text-slate-200'
            }`}
            title={h.searchHint}
            aria-label={`${h.search} (⌘K)`}
          >
            <Search className="w-3.5 h-3.5 shrink-0" />
            <kbd className="hidden lg:inline-flex items-center px-1 py-0.2 rounded text-[9px] font-mono border bg-slate-200/60 dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400">
              ⌘K
            </kbd>
          </button>

          {/* Language Switcher Dropdown */}
          <div
            className="relative shrink-0"
            ref={langDropdownRef}
            onBlur={(e) => {
              // A null target means a click on something unfocusable; the outside-click handler covers that.
              if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setLangDropdownOpen(false);
            }}
            onKeyDown={(e) => {
              if (e.key !== 'Escape' || !langDropdownOpen) return;
              e.stopPropagation();
              setLangDropdownOpen(false);
              langButtonRef.current?.focus();
            }}
          >
            <button
              onClick={(e) => {
                e.stopPropagation();
                setLangDropdownOpen(!langDropdownOpen);
              }}
              className={`h-8 sm:h-9 px-1.5 sm:px-2 rounded-xl border text-xs font-semibold flex items-center justify-center gap-1 transition-colors cursor-pointer ${
                isLight
                  ? 'bg-white/70 hover:bg-white/95 backdrop-blur-md border-slate-300/80 text-slate-800 shadow-xs'
                  : 'bg-slate-900 hover:bg-slate-800 border-slate-700 text-slate-200'
              }`}
              title={h.changeLanguage}
              aria-label={`${currentLangObj.code.toUpperCase()} – ${h.changeLanguage}`}
              aria-expanded={langDropdownOpen}
              ref={langButtonRef}
            >
              {currentLangObj.flag && <span className="hidden min-[385px]:inline text-sm">{currentLangObj.flag}</span>}
              <span className="font-mono uppercase text-[10px]">{currentLangObj.code}</span>
              <ChevronDown className={`w-2.5 h-2.5 transition-transform duration-200 opacity-60 ${langDropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            {langDropdownOpen && (
              <div
                className={`absolute right-0 top-full mt-2 w-52 rounded-2xl shadow-2xl p-2 z-[100] border animate-in fade-in slide-in-from-top-2 ${
                  isLight
                    ? 'bg-white/85 backdrop-blur-2xl border-white/70 text-slate-900 shadow-2xl shadow-slate-900/15 ring-1 ring-slate-900/5'
                    : 'bg-slate-950/95 backdrop-blur-xl border-slate-800 text-slate-100 shadow-black/80'
                }`}
              >
                <div className="px-2.5 py-1 text-[10px] font-mono text-slate-400 uppercase tracking-wider font-bold">
                  {h.selectLanguage}
                </div>
                <div className="space-y-1 mt-1">
                  {SUPPORTED_LANGUAGES.map((item) => (
                    <button
                      key={item.code}
                      onClick={(e) => {
                        e.stopPropagation();
                        setLanguage(item.code);
                        setLangDropdownOpen(false);
                        langButtonRef.current?.focus();
                      }}
                      className={`w-full flex items-center justify-between px-2.5 py-2 rounded-xl text-xs transition-colors cursor-pointer ${
                        language === item.code
                          ? isLight
                            ? 'bg-cyan-50 text-cyan-800 font-bold border border-cyan-200'
                            : 'bg-cyan-950 text-cyan-300 font-bold border border-cyan-800'
                          : isLight
                          ? 'hover:bg-slate-100 text-slate-700'
                          : 'hover:bg-slate-900 text-slate-300'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        {item.flag && <span className="text-base">{item.flag}</span>}
                        <div className="text-left leading-tight">
                          <div className="font-bold">{item.nativeName}</div>
                          <div className="text-[10px] opacity-60 font-mono">{item.name} ({item.region})</div>
                        </div>
                      </div>
                      {language === item.code && <Check className="w-3.5 h-3.5 text-cyan-500 shrink-0" />}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Theme Switcher Toggle */}
          <button
            onClick={toggleTheme}
            className={`w-8 h-8 sm:w-9 sm:h-9 rounded-xl border flex items-center justify-center transition-all duration-300 cursor-pointer shrink-0 active:scale-90 ${
              isLight
                ? 'bg-white hover:bg-slate-50 border-slate-300 text-slate-700'
                : 'bg-slate-900 hover:bg-slate-800 border-slate-700 text-slate-200'
            }`}
            title={isLight ? h.switchToDark : h.switchToLight}
            aria-label={h.toggleTheme}
          >
            <span className="transition-transform duration-300 inline-flex items-center justify-center">
              {isLight ? (
                <Moon className="w-3.5 h-3.5 sm:w-4 sm:h-4 animate-in fade-in duration-200" />
              ) : (
                <Sun className="w-3.5 h-3.5 sm:w-4 sm:h-4 animate-in fade-in duration-200" />
              )}
            </span>
          </button>

          {/* Perfectly Aligned Direct RFQ CTA Button */}
          <a
            href={sectionHref('rfq')}
            onClick={(e) => followNavLink(e, 'rfq')}
            className="brand-gradient h-8 sm:h-9 px-2 min-[385px]:px-2.5 sm:px-4 rounded-xl text-slate-950 font-bold text-[11px] sm:text-xs hover:opacity-90 transition-opacity cursor-pointer shrink-0 inline-flex items-center justify-center gap-1 leading-none select-none"
          >
            <span className="whitespace-nowrap">{t.nav?.rfq || 'Get Quote'}</span>
            <ArrowRight className="w-3 h-3 hidden sm:inline" />
          </a>
        </div>
      </div>

      <div className={`border-t ${isLight ? 'bg-white border-slate-200' : 'bg-[#0b1220] border-slate-800'}`}>
        <div className="max-w-7xl mx-auto flex items-center">
          <ScrollStrip
            activeKey={activeNavId}
            fade={40}
            ariaLabel={h.pageSections}
            wrapperClassName="min-w-0 flex-1"
            className="nav-scroll px-3 sm:px-6 lg:px-8 flex flex-nowrap items-center gap-1 text-sm"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeNavId === item.id;
              return (
                <a
                  key={item.id}
                  href={sectionHref(item.id)}
                  data-nav-id={item.id}
                  data-strip-active={isActive}
                  onClick={(e) => followNavLink(e, item.id)}
                  aria-current={isActive ? 'true' : undefined}
                  className={`inline-block px-3 py-2.5 whitespace-nowrap text-[13px] font-medium shrink-0 border-b-2 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-cyan-500 ${
                    isActive
                      ? isLight ? 'border-cyan-600 text-slate-950' : 'border-cyan-400 text-white'
                      : isLight ? 'border-transparent text-slate-600 hover:text-slate-950' : 'border-transparent text-slate-400 hover:text-white'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </ScrollStrip>
          {/* Phones have no room for search in the top row */}
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label={h.search}
            title={h.search}
            className={`xs:hidden shrink-0 px-2.5 py-3 cursor-pointer ${isLight ? 'text-slate-700' : 'text-slate-200'}`}
          >
            <Search className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setToolsOpen(open => !open)}
            aria-expanded={toolsOpen}
            className={`shrink-0 mr-2 sm:mr-6 lg:mr-8 px-3 py-2.5 text-[13px] font-medium flex items-center gap-1 border-b-2 cursor-pointer ${
              toolActive || toolsOpen
                ? isLight ? 'border-cyan-600 text-slate-950' : 'border-cyan-400 text-white'
                : isLight ? 'border-transparent text-slate-600 hover:text-slate-950' : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            <span className="whitespace-nowrap">{h.nav.moreTools}</span>
            <ChevronDown className={`w-3.5 h-3.5 transition-transform ${toolsOpen ? 'rotate-180' : ''}`} />
          </button>
        </div>
        {toolsOpen && (
          <div className={`border-t ${isLight ? 'border-slate-200' : 'border-slate-800'}`}>
            <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-3 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-1">
              {TOOL_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg text-left text-[13px] cursor-pointer ${
                      activeNavId === item.id
                        ? isLight ? 'bg-cyan-50 text-cyan-800 font-semibold' : 'bg-cyan-500/10 text-cyan-200 font-semibold'
                        : isLight ? 'text-slate-700 hover:bg-slate-100' : 'text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0 opacity-70" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
