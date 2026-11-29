import React, { useState, useEffect } from 'react';
import { ShieldCheck, Cookie, X, Check } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { safeStorage } from '../lib/safeStorage';

interface CookieConsentBannerProps {
  onOpenPrivacyPolicy: () => void;
}

export const CookieConsentBanner: React.FC<CookieConsentBannerProps> = ({ onOpenPrivacyPolicy }) => {
  const { theme } = useApp();
  const isLight = theme === 'light';
  const [isVisible, setIsVisible] = useState(false);
  const [showCustomize, setShowCustomize] = useState(false);
  const [preferences, setPreferences] = useState({
    essential: true,
    analytics: false,
    preferences: true
  });

  useEffect(() => {
    const consent = safeStorage.getItem('demaq_cookie_consent_v1');
    if (!consent) {
      // Show banner after short delay for smooth entrance
      const timer = setTimeout(() => setIsVisible(true), 800);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAcceptAll = () => {
    const fullConsent = { essential: true, analytics: true, preferences: true, timestamp: new Date().toISOString() };
    safeStorage.setItem('demaq_cookie_consent_v1', JSON.stringify(fullConsent));
    setIsVisible(false);
  };

  const handleEssentialOnly = () => {
    const essentialConsent = { essential: true, analytics: false, preferences: true, timestamp: new Date().toISOString() };
    safeStorage.setItem('demaq_cookie_consent_v1', JSON.stringify(essentialConsent));
    setIsVisible(false);
  };

  const handleSaveCustom = () => {
    const customConsent = { ...preferences, timestamp: new Date().toISOString() };
    safeStorage.setItem('demaq_cookie_consent_v1', JSON.stringify(customConsent));
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 inset-x-0 z-50 p-4 sm:p-6 transition-all duration-300 pointer-events-none">
      <div className={`max-w-4xl mx-auto rounded-2xl border p-5 shadow-2xl backdrop-blur-xl pointer-events-auto transition-all ${
        isLight
          ? 'bg-white/95 border-slate-300 text-slate-800 shadow-slate-300/50'
          : 'bg-slate-900/95 border-slate-700/80 text-slate-100 shadow-black/80'
      }`}>
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5 flex-1">
            <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-500 shrink-0 mt-0.5">
              <Cookie className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-bold tracking-tight">Privacy & Cookie Preferences</h3>
                <span className="text-[10px] font-mono font-medium px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                  GDPR & Ethiopian Law Compliant
                </span>
              </div>
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                DemaQ Digital Solution uses essential local storage for language settings, theme preferences, and secure quotation data. We do not use intrusive third-party tracking pixels or sell your data.{' '}
                <button
                  onClick={onOpenPrivacyPolicy}
                  className="text-cyan-600 dark:text-cyan-400 font-medium hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 rounded"
                >
                  Read Privacy Policy
                </button>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto shrink-0 pt-2 md:pt-0 border-t md:border-t-0 border-slate-200 dark:border-slate-800">
            <button
              onClick={handleEssentialOnly}
              className={`px-3.5 py-2 text-xs font-semibold rounded-xl border transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 ${
                isLight
                  ? 'border-slate-300 hover:bg-slate-100 text-slate-700'
                  : 'border-slate-700 hover:bg-slate-800 text-slate-300'
              }`}
            >
              Essential Only
            </button>
            <button
              onClick={() => setShowCustomize(!showCustomize)}
              className={`px-3.5 py-2 text-xs font-semibold rounded-xl border transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 ${
                isLight
                  ? 'border-slate-300 hover:bg-slate-100 text-slate-700'
                  : 'border-slate-700 hover:bg-slate-800 text-slate-300'
              }`}
            >
              {showCustomize ? 'Hide Settings' : 'Customize'}
            </button>
            <button
              onClick={handleAcceptAll}
              className="px-4 py-2 text-xs font-bold rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white shadow-lg shadow-cyan-600/20 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 flex items-center gap-1.5"
            >
              <Check className="w-4 h-4" aria-hidden="true" />
              Accept All
            </button>
          </div>
        </div>

        {/* Customization Drawer */}
        {showCustomize && (
          <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-800 space-y-3 animate-fadeIn">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <label className="flex items-center justify-between p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50">
                <span className="text-xs font-medium">Essential Storage (Required)</span>
                <input type="checkbox" checked disabled className="rounded text-cyan-600 focus:ring-cyan-500" />
              </label>
              <label className="flex items-center justify-between p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 cursor-pointer">
                <span className="text-xs font-medium">UI Preferences (Theme/Lang)</span>
                <input
                  type="checkbox"
                  checked={preferences.preferences}
                  onChange={(e) => setPreferences({ ...preferences, preferences: e.target.checked })}
                  className="rounded text-cyan-600 focus:ring-cyan-500"
                />
              </label>
              <label className="flex items-center justify-between p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 cursor-pointer">
                <span className="text-xs font-medium">Performance Metrics</span>
                <input
                  type="checkbox"
                  checked={preferences.analytics}
                  onChange={(e) => setPreferences({ ...preferences, analytics: e.target.checked })}
                  className="rounded text-cyan-600 focus:ring-cyan-500"
                />
              </label>
            </div>
            <div className="flex justify-end">
              <button
                onClick={handleSaveCustom}
                className="px-4 py-1.5 text-xs font-semibold rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white transition-all"
              >
                Save Preferences
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
