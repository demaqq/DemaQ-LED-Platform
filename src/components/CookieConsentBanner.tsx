import React, { useState, useEffect } from 'react';
import { Cookie, Check } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { safeStorage } from '../lib/safeStorage';
import { useSectionText } from '../i18n/sectionText';
import { cookieText } from '../i18n/sections/legal';

interface CookieConsentBannerProps {
  onOpenPrivacyPolicy: () => void;
}

export const CookieConsentBanner: React.FC<CookieConsentBannerProps> = ({ onOpenPrivacyPolicy }) => {
  const { theme } = useApp();
  const c = useSectionText(cookieText);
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

  // The pressed button disappears with the banner; hand keyboard focus to the page instead of losing it.
  const dismiss = () => {
    setIsVisible(false);
    const main = document.querySelector('main');
    if (main) {
      main.tabIndex = -1;
      main.focus({ preventScroll: true });
    }
  };

  const handleAcceptAll = () => {
    const fullConsent = { essential: true, analytics: true, preferences: true, timestamp: new Date().toISOString() };
    safeStorage.setItem('demaq_cookie_consent_v1', JSON.stringify(fullConsent));
    dismiss();
  };

  const handleEssentialOnly = () => {
    const essentialConsent = { essential: true, analytics: false, preferences: true, timestamp: new Date().toISOString() };
    safeStorage.setItem('demaq_cookie_consent_v1', JSON.stringify(essentialConsent));
    dismiss();
  };

  const handleSaveCustom = () => {
    const customConsent = { ...preferences, timestamp: new Date().toISOString() };
    safeStorage.setItem('demaq_cookie_consent_v1', JSON.stringify(customConsent));
    dismiss();
  };

  if (!isVisible) return null;

  return (
    // z-40: dialogs (portal, admin, search, legal) are z-50 and must stay usable while the banner is up.
    <div className="fixed bottom-0 inset-x-0 z-40 p-4 sm:p-6 transition-all duration-300 pointer-events-none">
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
                <h3 className="text-sm font-bold tracking-tight">{c.title}</h3>
              </div>
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {c.body}{' '}
                <button
                  onClick={onOpenPrivacyPolicy}
                  className="text-cyan-600 dark:text-cyan-400 font-medium hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 rounded"
                >
                  {c.readPolicy}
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
              {c.essentialOnly}
            </button>
            <button
              onClick={() => setShowCustomize(!showCustomize)}
              className={`px-3.5 py-2 text-xs font-semibold rounded-xl border transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 ${
                isLight
                  ? 'border-slate-300 hover:bg-slate-100 text-slate-700'
                  : 'border-slate-700 hover:bg-slate-800 text-slate-300'
              }`}
            >
              {showCustomize ? c.hide : c.customize}
            </button>
            <button
              onClick={handleAcceptAll}
              className="px-4 py-2 text-xs font-bold rounded-xl bg-cyan-700 hover:bg-cyan-800 text-white shadow-lg transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 flex items-center gap-1.5"
            >
              <Check className="w-4 h-4" aria-hidden="true" />
              {c.acceptAll}
            </button>
          </div>
        </div>

        {/* Customization Drawer */}
        {showCustomize && (
          <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-800 space-y-3 animate-fadeIn">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <label className="flex items-center justify-between p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50">
                <span className="text-xs font-medium">{c.essential}</span>
                <input type="checkbox" checked disabled className="rounded text-cyan-600 focus:ring-cyan-500" />
              </label>
              <label className="flex items-center justify-between p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 cursor-pointer">
                <span className="text-xs font-medium">{c.preferences}</span>
                <input
                  type="checkbox"
                  checked={preferences.preferences}
                  onChange={(e) => setPreferences({ ...preferences, preferences: e.target.checked })}
                  className="rounded text-cyan-600 focus:ring-cyan-500"
                />
              </label>
              <label className="flex items-center justify-between p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 cursor-pointer">
                <span className="text-xs font-medium">{c.metrics}</span>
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
                className="px-4 py-1.5 text-xs font-semibold rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white transition-all"
              >
                {c.save}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
