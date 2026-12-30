import React, { useRef, useState } from 'react';
import { MaintenanceRequest } from '../types';
import { Wrench, Check, ShieldAlert, Image as ImageIcon, Send } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { fill, useSectionText } from '../i18n/sectionText';
import { maintenanceFormText } from '../i18n/sections/forms';

interface LEDMaintenancePortalProps {
  onCaptureMaintenanceRequest: (request: Omit<MaintenanceRequest, 'id' | 'timestamp' | 'status'>) => Promise<string>;
}

export const LEDMaintenancePortal: React.FC<LEDMaintenancePortalProps> = ({
  onCaptureMaintenanceRequest
}) => {
  const { theme, t } = useApp();
  const m = useSectionText(maintenanceFormText);
  const isLight = theme === 'light';

  const [clientName, setClientName] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [screenLocation, setScreenLocation] = useState('');
  const [pixelPitch, setPixelPitch] = useState('');
  const [controllerBrand, setControllerBrand] = useState<MaintenanceRequest['controllerBrand']>('NovaStar');
  const [issueType, setIssueType] = useState<MaintenanceRequest['issueType']>('Dead Pixels / Dark Modules');
  const [description, setDescription] = useState('');
  const [urgency, setUrgency] = useState<MaintenanceRequest['urgency']>('Urgent (Same Day)');
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const photoInputRef = useRef<HTMLInputElement>(null);
  const [ticketId, setTicketId] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const input = e.target;
    const file = input.files?.[0];
    if (file) {
      if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
        setSubmitError(m.typeError);
        input.value = '';
        return;
      }
      if (file.size > 500 * 1024) {
        setSubmitError(m.sizeError);
        input.value = '';
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          // Only attach files that really decode as an image.
          const dataUrl = reader.result;
          const probe = new Image();
          probe.onload = () => {
            setSubmitError(null);
            setImagePreview(dataUrl);
          };
          probe.onerror = () => {
            input.value = '';
            setSubmitError(m.readError);
          };
          probe.src = dataUrl;
        } else {
          setSubmitError(m.readError);
        }
      };
      reader.onerror = () => setSubmitError(m.readError);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName.trim() || !phone.trim()) return;

    const reportedPitch = pixelPitch.trim().slice(0, 40) || 'Not provided';
    setIsSubmitting(true);
    setSubmitError(null);
    try {
      const id = await onCaptureMaintenanceRequest({
        clientName: clientName.trim().slice(0, 120),
        company: (company.trim() || 'Commercial Venue').slice(0, 160),
        phone: phone.trim().slice(0, 40),
        email: email.trim().toLowerCase().slice(0, 254),
        screenLocation: screenLocation.trim().slice(0, 200),
        pixelPitch: reportedPitch,
        controllerBrand,
        issueType,
        description: description.trim().slice(0, 4000) || `Reported ${issueType} on screen (pitch: ${reportedPitch}) with ${controllerBrand} processor.`,
        urgency,
        ...(imagePreview ? { imageAttachment: imagePreview } : {})
      });
      setTicketId(id);
    } catch (error) {
      console.error('Unable to submit maintenance request:', error);
      setSubmitError(m.submitError);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="maintenance"
      className={`py-20 sm:py-24 border-t transition-colors duration-200 ${
        isLight ? 'bg-slate-50 border-slate-200 text-slate-800' : 'bg-slate-900/60 border-slate-800 text-slate-100'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <div className="text-xs font-mono font-bold text-cyan-600 dark:text-cyan-400 mb-2 uppercase tracking-wider">
            07. {m.tag}
          </div>
          <h2 className={`text-3xl sm:text-4xl font-extrabold font-display tracking-tight [text-wrap:balance] ${
            isLight ? 'text-slate-900' : 'text-white'
          }`}>
            {t.maintenance.title}
          </h2>
          <p className={`mt-3 text-sm sm:text-base leading-relaxed ${
            isLight ? 'text-slate-600' : 'text-slate-300'
          }`}>
            {t.maintenance.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Emergency Info Sidebar (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            <div className={`p-6 rounded-2xl border space-y-4 shadow-sm ${
              isLight ? 'bg-white border-slate-200 text-slate-800' : 'bg-slate-950 border-slate-800 text-slate-100'
            }`}>
              <div className="flex items-center gap-2.5 text-amber-500 font-bold text-sm">
                <ShieldAlert className="w-5 h-5 text-amber-500" />
                <span>{t.maintenance?.emergencyTitle || 'Emergency 4-Hour On-Site Service'}</span>
              </div>
              <p className={`text-xs leading-relaxed ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
                {t.maintenance?.emergencyDesc || 'For live concerts, church Sunday broadcasts, or commercial billboard outages in Addis Ababa, our rapid-response van carries spare modules, power supplies, and NovaStar/Huidu/Colorlight cards for same-day recovery.'}
              </p>
              <div className={`p-3 rounded-xl border text-xs font-mono ${
                isLight ? 'bg-amber-50 border-amber-200 text-amber-800' : 'bg-amber-950/30 border-amber-800/40 text-amber-300'
              }`}>
                {t.maintenance?.directLine || 'Direct Emergency Line:'}
                <a href="tel:+251942992799" className="block text-sm font-bold mt-0.5 hover:underline text-cyan-600 dark:text-cyan-400">
                  +251 942 992 799
                </a>
              </div>
            </div>

            <div className={`p-6 rounded-2xl border space-y-3 text-xs font-mono shadow-sm ${
              isLight ? 'bg-white border-slate-200 text-slate-700' : 'bg-slate-950 border-slate-800 text-slate-400'
            }`}>
              <div className={`font-bold text-sm font-sans mb-1 ${isLight ? 'text-slate-900' : 'text-white'}`}>
                {t.maintenance?.commonRepairsTitle || 'Common Repairs Handled:'}
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-emerald-500" />
                <span>{t.maintenance?.repairDeadPixels || 'Dead pixel & cold solder diode re-working'}</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-emerald-500" />
                <span>{t.maintenance?.repairCards || 'NovaStar/Huidu/Colorlight card replacement'}</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-emerald-500" />
                <span>{t.maintenance?.repairPower || 'Burned MeanWell power supply swaps'}</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-emerald-500" />
                <span>{t.maintenance?.repairMapping || 'Recovery of lost .rcfgx mapping files'}</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-emerald-500" />
                <span>{t.maintenance?.repairChroma || 'Chroma & luminance uniformity calibration'}</span>
              </div>
            </div>
          </div>

          {/* Issue Submission & Quotation Request Form (8 cols) */}
          <div className={`lg:col-span-8 rounded-2xl border p-6 sm:p-8 shadow-sm transition-colors ${
            isLight ? 'bg-white border-slate-200 text-slate-900' : 'bg-slate-950 border-slate-800 text-slate-100 shadow-2xl'
          }`}>
            {!ticketId ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className={`flex items-center justify-between pb-3 border-b ${
                  isLight ? 'border-slate-200' : 'border-slate-800'
                }`}>
                  <span className={`text-xs font-semibold uppercase tracking-wider flex items-center gap-2 ${
                    isLight ? 'text-slate-900' : 'text-white'
                  }`}>
                    <Wrench className="w-4 h-4 text-cyan-500" />
                    <span>{t.maintenance?.formTitle || 'Upload Issue & Request Repair Quotation'}</span>
                  </span>
                  <span className="text-[11px] font-mono text-cyan-600 dark:text-cyan-400">
                    {t.maintenance?.step1Title || 'Step 1 of 2: Diagnostic Submission'}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="maint-client-name" className={`block text-xs font-medium mb-1 ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>
                      {t.maintenance.clientName} *
                    </label>
                    <input id="maint-client-name"
                      type="text"
                      required
                      value={clientName}
                      maxLength={120}
                      pattern=".*\S.*"
                      onChange={(e) => setClientName(e.target.value)}
                      placeholder={m.namePlaceholder}
                      className={`w-full px-3.5 py-2.5 text-xs rounded-xl border focus:outline-none transition-colors ${
                        isLight
                          ? 'bg-slate-50 border-slate-300 text-slate-900 focus:border-cyan-500'
                          : 'bg-slate-900 border-slate-800 text-white focus:border-cyan-400'
                      }`}
                    />
                  </div>
                  <div>
                    <label htmlFor="maint-company" className={`block text-xs font-medium mb-1 ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>
                      {t.maintenance.company}
                    </label>
                    <input id="maint-company"
                      type="text"
                      value={company}
                      maxLength={160}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder={m.companyPlaceholder}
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
                    <label htmlFor="maint-phone" className={`block text-xs font-medium mb-1 ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>
                      {t.maintenance.phone} *
                    </label>
                    <input id="maint-phone"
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
                    <label htmlFor="maint-email" className={`block text-xs font-medium mb-1 ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>
                      {t.maintenance.email}
                    </label>
                    <input id="maint-email"
                      type="email"
                      value={email}
                      maxLength={254}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.et"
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
                    <label htmlFor="maint-location" className={`block text-xs font-medium mb-1 ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>
                      {t.maintenance.screenLocation} *
                    </label>
                    <input id="maint-location"
                      type="text"
                      required
                      value={screenLocation}
                      maxLength={200}
                      pattern=".*\S.*"
                      onChange={(e) => setScreenLocation(e.target.value)}
                      placeholder={m.locationPlaceholder}
                      className={`w-full px-3.5 py-2.5 text-xs rounded-xl border focus:outline-none transition-colors ${
                        isLight
                          ? 'bg-slate-50 border-slate-300 text-slate-900 focus:border-cyan-500'
                          : 'bg-slate-900 border-slate-800 text-white focus:border-cyan-400'
                      }`}
                    />
                  </div>
                  <div>
                    <label htmlFor="maint-pitch" className={`block text-xs font-medium mb-1 ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>
                      {m.pitchLabel}
                    </label>
                    <input id="maint-pitch"
                      type="text"
                      value={pixelPitch}
                      maxLength={40}
                      onChange={(e) => setPixelPitch(e.target.value)}
                      placeholder="P2.5, P4, P10"
                      className={`w-full px-3.5 py-2.5 text-xs rounded-xl border focus:outline-none transition-colors ${
                        isLight
                          ? 'bg-slate-50 border-slate-300 text-slate-900 focus:border-cyan-500'
                          : 'bg-slate-900 border-slate-800 text-white focus:border-cyan-400'
                      }`}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label htmlFor="maint-issue-type" className={`block text-xs font-medium mb-1 ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>
                      {t.maintenance.issueType}
                    </label>
                    <select id="maint-issue-type"
                      aria-label={t.maintenance.issueType}
                      value={issueType}
                      onChange={(e) => setIssueType(e.target.value as any)}
                      className={`w-full px-3.5 py-2.5 text-xs rounded-xl border focus:outline-none cursor-pointer ${
                        isLight
                          ? 'bg-slate-50 border-slate-300 text-slate-900'
                          : 'bg-slate-900 border-slate-800 text-white'
                      }`}
                    >
                      <option value="Dead Pixels / Dark Modules">{t.maintenance.issueDeadPixels}</option>
                      <option value="Sending Card / Signal Loss">{t.maintenance.issueSignal}</option>
                      <option value="Power Supply Failure">{t.maintenance.issuePower}</option>
                      <option value="Flickering / Scan Lines">{t.maintenance.issueFlicker}</option>
                      <option value="Configuration / Software Setup">{t.maintenance.issueSetup}</option>
                      <option value="Physical Damage">{t.maintenance.issuePhysical}</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="maint-controller-brand" className={`block text-xs font-medium mb-1 ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>
                      {t.maintenance.controllerBrand}
                    </label>
                    <select id="maint-controller-brand"
                      aria-label={t.maintenance.controllerBrand}
                      value={controllerBrand}
                      onChange={(e) => setControllerBrand(e.target.value as any)}
                      className={`w-full px-3.5 py-2.5 text-xs rounded-xl border focus:outline-none cursor-pointer ${
                        isLight
                          ? 'bg-slate-50 border-slate-300 text-slate-900'
                          : 'bg-slate-900 border-slate-800 text-white'
                      }`}
                    >
                      <option value="NovaStar">NovaStar (TB30/50, VX1000)</option>
                      <option value="Huidu">Huidu (HDPlayer, C16/36)</option>
                      <option value="Colorlight">Colorlight (Z6 PRO, X8)</option>
                      <option value="Linsn">Linsn (TS802/TS901)</option>
                      <option value="Brompton">Brompton (Tessera SX40)</option>
                      <option value="Unknown">{m.otherBrand}</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="maint-urgency" className={`block text-xs font-medium mb-1 ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>
                      {t.maintenance.urgency}
                    </label>
                    <select id="maint-urgency"
                      aria-label={t.maintenance.urgency}
                      value={urgency}
                      onChange={(e) => setUrgency(e.target.value as any)}
                      className={`w-full px-3.5 py-2.5 text-xs rounded-xl border focus:outline-none cursor-pointer ${
                        isLight
                          ? 'bg-slate-50 border-slate-300 text-slate-900'
                          : 'bg-slate-900 border-slate-800 text-white'
                      }`}
                    >
                      <option value="Emergency (Within 4h)">{t.maintenance.urgency4h}</option>
                      <option value="Urgent (Same Day)">{t.maintenance.urgencySameDay}</option>
                      <option value="Standard (24-48h)">{t.maintenance.urgencyStandard}</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="maint-description" className={`block text-xs font-medium mb-1 ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>
                    {t.maintenance.description}
                  </label>
                  <textarea id="maint-description"
                    rows={3}
                    value={description}
                    maxLength={4000}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder={m.descriptionPlaceholder}
                    className={`w-full px-3.5 py-2.5 text-xs rounded-xl border focus:outline-none ${
                      isLight
                        ? 'bg-slate-50 border-slate-300 text-slate-900 focus:border-cyan-500'
                        : 'bg-slate-900 border-slate-800 text-white focus:border-cyan-400'
                    }`}
                  />
                </div>

                {/* Photo Upload Zone */}
                <div>
                  <label className={`block text-xs font-medium mb-1 ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>
                    {t.maintenance.photoUpload}
                  </label>
                  <div className={`p-4 border-2 border-dashed rounded-xl flex items-center justify-between gap-4 ${
                    isLight ? 'border-slate-300 bg-slate-50' : 'border-slate-800 bg-slate-900/50'
                  }`}>
                    <div className="flex items-center gap-3">
                      <ImageIcon className="w-6 h-6 text-slate-400" />
                      <div>
                        <div className={`text-xs font-semibold ${isLight ? 'text-slate-800' : 'text-slate-200'}`}>
                          {t.maintenance.choosePhoto}
                        </div>
                        <div className="text-[10px] text-slate-500">{m.fileHint}</div>
                      </div>
                    </div>
                    <label className="relative focus-within:ring-2 focus-within:ring-cyan-500 px-3.5 py-1.5 rounded-lg bg-slate-200 dark:bg-slate-800 hover:opacity-80 text-xs font-semibold cursor-pointer transition-opacity">
                      <span>{m.browse}</span>
                      <input
                        type="file"
                        ref={photoInputRef}
                        accept="image/jpeg,image/png,image/webp"
                        onChange={handleImageChange}
                        aria-label={t.maintenance.choosePhoto}
                        className="sr-only"
                      />
                    </label>
                  </div>

                  {imagePreview && (
                    <div className="mt-2 flex items-center gap-3">
                      <img src={imagePreview} alt={m.previewAlt} className="w-24 h-24 rounded-lg object-cover border border-slate-300 dark:border-slate-700" />
                      <button
                        type="button"
                        onClick={() => {
                          setImagePreview(null);
                          if (photoInputRef.current) {
                            photoInputRef.current.value = '';
                            photoInputRef.current.focus();
                          }
                        }}
                        className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold cursor-pointer"
                      >
                        {m.removePhoto}
                      </button>
                    </div>
                  )}
                </div>

                {/* Consent & Privacy Checkbox */}
                <div className="pt-2">
                  <label className={`flex items-start gap-2 text-xs cursor-pointer ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>
                    <input
                      type="checkbox"
                      required
                      className="mt-0.5 rounded border-slate-300 text-cyan-600 focus:ring-cyan-500 shrink-0"
                    />
                    <span>
                      {m.consent}
                    </span>
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 rounded-xl brand-gradient hover:opacity-95 text-slate-950 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-md transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
                >
                  <Send className="w-4 h-4" />
                  <span>{isSubmitting ? m.submitting : t.maintenance.submitBtn}</span>
                </button>
                {submitError && <p role="alert" className="text-sm text-rose-500">{submitError}</p>}
              </form>
            ) : (
              <div className="text-center py-8 space-y-4">
                <div className="w-12 h-12 bg-emerald-500/20 text-emerald-500 rounded-full flex items-center justify-center mx-auto">
                  <Check className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold font-display text-slate-900 dark:text-white">
                  {t.maintenance.trackingTitle}
                </h3>
                <div className="text-xs font-mono px-3 py-1 bg-cyan-500/20 text-cyan-600 dark:text-cyan-400 rounded-lg inline-block">
                  {fill(m.reference, { id: ticketId })}
                </div>
                <p className={`text-xs max-w-md mx-auto ${isLight ? 'text-slate-600' : 'text-slate-300'}`}>
                  {t.maintenance.trackingDesc}
                </p>
                <div className="pt-2">
                  <button
                    onClick={() => {
                      setTicketId(null);
                      setClientName('');
                      setDescription('');
                      setImagePreview(null);
                    }}
                    className="px-4 py-2 rounded-xl bg-slate-200 dark:bg-slate-800 text-xs font-semibold cursor-pointer"
                  >
                    {m.submitAnother}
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
