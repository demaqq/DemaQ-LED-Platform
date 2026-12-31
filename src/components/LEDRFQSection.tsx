import React, { useState } from 'react';
import { LEDInquiry, SiteConfig } from '../types';
import { quoteSpecFromText, stockRequirement, type QuotePrefill } from '../lib/proformaRequest';
import type { QuoteContact } from '../lib/profileSave';
import { exactPitchMm, moduleById } from '../data/ledModules';
import { useModuleStock } from '../hooks/useModuleStock';
import { Mail, Phone, MapPin, Send, Check } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useSectionText } from '../i18n/sectionText';
import { rfqText } from '../i18n/sections/forms';

export interface ProductChoice {
  series: string;
  /** Catalog module, when the visitor picked an exact one. */
  specId?: string;
  /** Stock status of a product series that names no pitch. */
  inStock?: boolean;
  widthM?: number;
  heightM?: number;
}

const DEFAULT_SIZE = { widthM: 4.8, heightM: 2.7 };

interface LEDRFQSectionProps {
  config: SiteConfig;
  onCaptureInquiry: (inquiry: Omit<LEDInquiry, 'id' | 'timestamp' | 'status'>) => Promise<void>;
  /** The product a "Request a quote" button was pressed for, new on every press. */
  productChoice?: ProductChoice;
  /** A complete request handed over from the proforma builder. */
  prefill?: QuotePrefill;
  /** Contact details from the client portal profile; they only fill boxes the visitor left empty. */
  contact?: QuoteContact | null;
}

export const LEDRFQSection: React.FC<LEDRFQSectionProps> = ({ config, onCaptureInquiry, productChoice, prefill, contact }) => {
  const { theme, t } = useApp();
  const r = useSectionText(rfqText);
  const stock = useModuleStock();
  const isLight = theme === 'light';

  const [clientName, setClientName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [application] = useState('Commercial Retail / Houses of Worship');
  const [seriesInterest, setSeriesInterest] = useState(productChoice?.series || 'DEMAQ Shield-GOB Commercial Series');
  const [widthM, setWidthM] = useState<number>(productChoice?.widthM ?? DEFAULT_SIZE.widthM);
  const [heightM, setHeightM] = useState<number>(productChoice?.heightM ?? DEFAULT_SIZE.heightM);
  const [installationType, setInstallationType] = useState<LEDInquiry['installationType']>('Wall Mounted');
  const [projectLocation, setProjectLocation] = useState('');
  const [budgetRange] = useState('Official Quotation upon Request');
  const [details, setDetails] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);


  // A new object arrives on every "Request a quote" click, so picking the same product again works too.
  React.useEffect(() => {
    if (!productChoice) return;
    setSeriesInterest(productChoice.series.slice(0, 160));
    if (productChoice.widthM && productChoice.heightM) {
      setWidthM(productChoice.widthM);
      setHeightM(productChoice.heightM);
    } else if (prefill && widthM === prefill.dimensionsWidthM && heightM === prefill.dimensionsHeightM) {
      // The size came from an earlier proforma for another screen.
      setWidthM(DEFAULT_SIZE.widthM);
      setHeightM(DEFAULT_SIZE.heightM);
    }
    if (prefill && details === prefill.details) setDetails('');
    setSubmitted(false);
    setSubmitError(null);
  }, [productChoice]);

  React.useEffect(() => {
    if (!prefill) return;
    setClientName(prefill.clientName);
    setPhone(prefill.phone);
    setCompany(prefill.company);
    setProjectLocation(prefill.projectLocation);
    setSeriesInterest(prefill.seriesInterest);
    setWidthM(prefill.dimensionsWidthM);
    setHeightM(prefill.dimensionsHeightM);
    setDetails(prefill.details);
    setSubmitted(false);
    setSubmitError(null);
  }, [prefill]);

  React.useEffect(() => {
    if (!contact) return;
    const fill = (value: string) => (current: string) => (current.trim() ? current : value);
    setClientName(fill(contact.clientName));
    setCompany(fill(contact.company));
    setPhone(fill(contact.phone));
    setEmail(fill(contact.email));
    setProjectLocation(fill(contact.projectLocation));
    setSubmitted(false);
  }, [contact]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName.trim() || !phone.trim()) return;
    // Firestore rules accept 0 < width/height <= 100 m; explain instead of failing with a generic error.
    if (!(widthM > 0 && widthM <= 100 && heightM > 0 && heightM <= 100)) {
      setSubmitError(r.sizeError);
      return;
    }

    // Use the exact module when it is known; otherwise read the pitch from the platform field.
    const chosen = productChoice && productChoice.series.slice(0, 160) === seriesInterest ? productChoice : undefined;
    const chosenSpec = chosen?.specId ? moduleById(chosen.specId) : undefined;
    const { pixelPitch, availabilityRequirement } = chosenSpec
      ? { pixelPitch: `P${exactPitchMm(chosenSpec)}`, availabilityRequirement: stockRequirement(stock(chosenSpec).availability === 'in_stock') }
      : prefill && prefill.seriesInterest === seriesInterest
      ? prefill
      : { ...quoteSpecFromText(seriesInterest), ...(chosen?.inStock !== undefined && { availabilityRequirement: stockRequirement(chosen.inStock) }) };

    setIsSubmitting(true);
    setSubmitError(null);
    try {
      await onCaptureInquiry({
        clientName: clientName.trim().slice(0, 120),
        company: (company.trim() || 'Commercial Client').slice(0, 160),
        email: email.trim().toLowerCase().slice(0, 254),
        phone: phone.trim().slice(0, 40),
        application,
        seriesInterest: seriesInterest.trim().slice(0, 160),
        pixelPitch,
        availabilityRequirement,
        dimensionsWidthM: widthM,
        dimensionsHeightM: heightM,
        installationType,
        projectLocation: projectLocation.trim().slice(0, 200),
        budgetRange,
        details: (details.trim() || `Quotation for ${widthM}m x ${heightM}m ${seriesInterest.trim()} (${pixelPitch}). Installation Site: ${projectLocation.trim()}. Mount: ${installationType}. Requirement: ${availabilityRequirement}.`).slice(0, 4000)
      });
      setSubmitted(true);
    } catch (error) {
      console.error('Unable to submit quote request:', error);
      setSubmitError(r.submitError);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="rfq"
      className={`py-20 sm:py-24 border-t transition-colors duration-200 ${
        isLight ? 'bg-slate-50 border-slate-200 text-slate-800' : 'bg-slate-900/60 border-slate-800 text-slate-100'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <div className="text-xs font-mono font-bold text-cyan-600 dark:text-cyan-400 mb-2 uppercase tracking-wider">
            09. {t.rfq.tag}
          </div>
          <h2 className={`text-lg sm:text-xl lg:text-2xl font-bold font-display tracking-tight [text-wrap:balance] ${
            isLight ? 'text-slate-900' : 'text-white'
          }`}>
            {t.rfq.title}
          </h2>
          <p className={`mt-3 text-sm sm:text-base leading-relaxed ${
            isLight ? 'text-slate-600' : 'text-slate-300'
          }`}>
            {t.rfq.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Details & SLA (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            <div className={`p-6 rounded-2xl border space-y-4 shadow-sm ${
              isLight ? 'bg-white border-slate-200 text-slate-800' : 'bg-slate-950 border-slate-800 text-slate-100'
            }`}>
              <div className={`text-sm font-bold font-display ${isLight ? 'text-slate-900' : 'text-white'}`}>
                {r.hqTitle}
              </div>
              <div className="space-y-3 text-xs">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-cyan-500 shrink-0 mt-0.5" />
                  <span className={isLight ? 'text-slate-600' : 'text-slate-300'}>{config.location}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-cyan-500 shrink-0" />
                  <a href={`tel:${config.phone}`} className="hover:underline text-cyan-600 dark:text-cyan-400 font-mono">
                    {config.phone}
                  </a>
                </div>
                <div className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-cyan-500 shrink-0" />
                  <span className={isLight ? 'text-slate-600' : 'text-slate-300'}>{config.contactEmail}</span>
                </div>
              </div>
            </div>

            <div className={`p-6 rounded-2xl border space-y-3 text-xs shadow-sm ${
              isLight ? 'bg-white border-slate-200 text-slate-600' : 'bg-slate-950 border-slate-800 text-slate-400'
            }`}>
              <div className={`font-bold text-sm font-sans mb-1 ${isLight ? 'text-slate-900' : 'text-white'}`}>
                {r.includedTitle}
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                <span>{r.included[0]}</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                <span>{r.included[1]}</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                <span>{r.included[2]}</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                <span>{r.included[3]}</span>
              </div>
            </div>
          </div>

          {/* Form (8 cols) */}
          <div className={`lg:col-span-8 rounded-2xl border p-6 sm:p-8 shadow-sm transition-colors ${
            isLight ? 'bg-white border-slate-200 text-slate-900' : 'bg-slate-950 border-slate-800 text-slate-100 shadow-2xl'
          }`}>
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Direct DM / Call Banner */}
                <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
                  <div className="text-slate-300">
                    <span className="font-bold text-amber-400">{r.pricingDesk}</span> {r.pricingDeskText}
                  </div>
                  <div className="flex items-center gap-2">
                    <a
                      href="https://wa.me/251942992799?text=Hello%20DemaQ,%20I%20would%20like%20to%20request%20a%20direct%20quote%20and%20pricing%20for%20an%20LED%20video%20wall."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white font-bold font-mono text-[11px] flex items-center gap-1 cursor-pointer transition-colors shadow-xs"
                    >
                      <span>{r.whatsapp}</span>
                    </a>
                    <a
                      href="tel:+251942992799"
                      className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-bold font-mono text-[11px] flex items-center gap-1 cursor-pointer transition-colors border border-slate-700"
                    >
                      <span>{r.call} (+251 942 992 799)</span>
                    </a>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="rfq-full-name" className={`block text-xs font-medium mb-1 ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>
                      {t.rfq.fullName} *
                    </label>
                    <input id="rfq-full-name"
                      type="text"
                      required
                      value={clientName}
                      maxLength={120}
                      pattern=".*\S.*"
                      onChange={(e) => setClientName(e.target.value)}
                      placeholder={r.namePlaceholder}
                      className={`w-full px-3.5 py-2.5 text-xs rounded-xl border focus:outline-none transition-colors ${
                        isLight
                          ? 'bg-slate-50 border-slate-300 text-slate-900 focus:border-cyan-500'
                          : 'bg-slate-900 border-slate-800 text-white focus:border-cyan-400'
                      }`}
                    />
                  </div>
                  <div>
                    <label htmlFor="rfq-company" className={`block text-xs font-medium mb-1 ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>
                      {t.rfq.company}
                    </label>
                    <input id="rfq-company"
                      type="text"
                      value={company}
                      maxLength={160}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder={r.companyPlaceholder}
                      className={`w-full px-3.5 py-2.5 text-xs rounded-xl border focus:outline-none transition-colors ${
                        isLight
                          ? 'bg-slate-50 border-slate-300 text-slate-900 focus:border-cyan-500'
                          : 'bg-slate-900 border-slate-800 text-white focus:border-cyan-400'
                      }`}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="rfq-phone" className={`block text-xs font-medium mb-1 ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>
                      {t.rfq.phone} *
                    </label>
                    <input id="rfq-phone"
                      type="tel"
                      required
                      value={phone}
                      maxLength={40}
                      pattern=".*[0-9].*"
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+251 9..."
                      className={`w-full px-3.5 py-2.5 text-xs rounded-xl border focus:outline-none transition-colors ${
                        isLight
                          ? 'bg-slate-50 border-slate-300 text-slate-900 focus:border-cyan-500'
                          : 'bg-slate-900 border-slate-800 text-white focus:border-cyan-400'
                      }`}
                    />
                  </div>
                  <div>
                    <label htmlFor="rfq-email" className={`block text-xs font-medium mb-1 ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>
                      {t.rfq.email}
                    </label>
                    <input id="rfq-email"
                      type="email"
                      value={email}
                      maxLength={254}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@organization.et"
                      className={`w-full px-3.5 py-2.5 text-xs rounded-xl border focus:outline-none transition-colors ${
                        isLight
                          ? 'bg-slate-50 border-slate-300 text-slate-900 focus:border-cyan-500'
                          : 'bg-slate-900 border-slate-800 text-white focus:border-cyan-400'
                      }`}
                    />
                  </div>
                </div>

                {/* Installation Venue & Mounting Type */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="rfq-installation-venue-site-addr" className={`block text-xs font-medium mb-1 ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>
                      {r.venueLabel} *
                    </label>
                    <input id="rfq-installation-venue-site-addr"
                      type="text"
                      required
                      value={projectLocation}
                      maxLength={200}
                      pattern=".*\S.*"
                      onChange={(e) => setProjectLocation(e.target.value)}
                      placeholder={r.venuePlaceholder}
                      className={`w-full px-3.5 py-2.5 text-xs rounded-xl border focus:outline-none transition-colors ${
                        isLight
                          ? 'bg-slate-50 border-slate-300 text-slate-900 focus:border-cyan-500'
                          : 'bg-slate-900 border-slate-800 text-white focus:border-cyan-400'
                      }`}
                    />
                  </div>
                  <div>
                    <label htmlFor="rfq-mounting-framework" className={`block text-xs font-medium mb-1 ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>
                      {r.mountingLabel}
                    </label>
                    <select id="rfq-mounting-framework"
                      value={installationType}
                      onChange={(e: any) => setInstallationType(e.target.value)}
                      className={`w-full px-3.5 py-2.5 text-xs rounded-xl border focus:outline-none transition-colors ${
                        isLight
                          ? 'bg-slate-50 border-slate-300 text-slate-900 focus:border-cyan-500'
                          : 'bg-slate-900 border-slate-800 text-white focus:border-cyan-400'
                      }`}
                    >
                      <option value="Wall Mounted">{r.mounting.wall}</option>
                      <option value="Hanging Rig / Truss">{r.mounting.hanging}</option>
                      <option value="Ground Stack">{r.mounting.ground}</option>
                      <option value="Curved / Architectural">{r.mounting.curved}</option>
                      <option value="Pole Mount">{r.mounting.pole}</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label htmlFor="rfq-hardware-platform" className={`block text-xs font-medium mb-1 ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>
                      {r.hardwareLabel}
                    </label>
                    <input id="rfq-hardware-platform"
                      type="text"
                      value={seriesInterest}
                      maxLength={160}
                      onChange={(e) => setSeriesInterest(e.target.value)}
                      className={`w-full px-3.5 py-2.5 text-xs rounded-xl border focus:outline-none ${
                        isLight
                          ? 'bg-slate-50 border-slate-300 text-slate-900'
                          : 'bg-slate-900 border-slate-800 text-white'
                      }`}
                    />
                  </div>
                  <div>
                    <label htmlFor="rfq-dimensions-width-m" className={`block text-xs font-medium mb-1 ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>
                      {r.widthLabel}
                    </label>
                    <input id="rfq-dimensions-width-m"
                      type="number"
                      step="any"
                      min="0.1"
                      max="100"
                      required
                      inputMode="decimal"
                      value={Number.isFinite(widthM) ? widthM : ''}
                      onChange={(e) => setWidthM(e.target.value === '' ? Number.NaN : e.target.valueAsNumber)}
                      className={`w-full px-3.5 py-2.5 text-xs rounded-xl border focus:outline-none ${
                        isLight
                          ? 'bg-slate-50 border-slate-300 text-slate-900'
                          : 'bg-slate-900 border-slate-800 text-white'
                      }`}
                    />
                  </div>
                  <div>
                    <label htmlFor="rfq-dimensions-height-m" className={`block text-xs font-medium mb-1 ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>
                      {r.heightLabel}
                    </label>
                    <input id="rfq-dimensions-height-m"
                      type="number"
                      step="any"
                      min="0.1"
                      max="100"
                      required
                      inputMode="decimal"
                      value={Number.isFinite(heightM) ? heightM : ''}
                      onChange={(e) => setHeightM(e.target.value === '' ? Number.NaN : e.target.valueAsNumber)}
                      className={`w-full px-3.5 py-2.5 text-xs rounded-xl border focus:outline-none ${
                        isLight
                          ? 'bg-slate-50 border-slate-300 text-slate-900'
                          : 'bg-slate-900 border-slate-800 text-white'
                      }`}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="rfq-notes" className={`block text-xs font-medium mb-1 ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>
                    {t.rfq.notes}
                  </label>
                  <textarea id="rfq-notes"
                    rows={3}
                    value={details}
                    maxLength={4000}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder={r.notesPlaceholder}
                    className={`w-full px-3.5 py-2.5 text-xs rounded-xl border focus:outline-none ${
                      isLight
                        ? 'bg-slate-50 border-slate-300 text-slate-900 focus:border-cyan-500'
                        : 'bg-slate-900 border-slate-800 text-white focus:border-cyan-400'
                    }`}
                  />
                </div>

                {/* Consent & Privacy Checkbox */}
                <div className="pt-2 space-y-2">
                  <label className={`flex items-start gap-2 text-xs cursor-pointer ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>
                    <input
                      type="checkbox"
                      required
                      className="mt-0.5 rounded border-slate-300 text-cyan-600 focus:ring-cyan-500 shrink-0"
                    />
                    <span>
                      {r.consent}
                    </span>
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 rounded-xl brand-gradient hover:opacity-95 text-slate-950 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-md transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>{isSubmitting ? r.submitting : t.rfq.submitBtn}</span>
                </button>
                {submitError && <p role="alert" className="text-sm text-rose-500">{submitError}</p>}
              </form>
            ) : (
              <div className="text-center py-8 space-y-4">
                <div className="w-12 h-12 bg-emerald-500/20 text-emerald-500 rounded-full flex items-center justify-center mx-auto">
                  <Check className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold font-display text-slate-900 dark:text-white">
                  {t.rfq.successTitle}
                </h3>
                <p className={`text-xs max-w-md mx-auto ${isLight ? 'text-slate-600' : 'text-slate-300'}`}>
                  {t.rfq.successDesc}
                </p>
                <div className="pt-2">
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setClientName('');
                      setDetails('');
                    }}
                    className="px-4 py-2 rounded-xl bg-slate-200 dark:bg-slate-800 text-xs font-semibold cursor-pointer"
                  >
                    {r.submitAnother}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
