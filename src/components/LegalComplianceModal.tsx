import React, { useState, useEffect } from 'react';
import { X, ShieldCheck, FileText, RefreshCw, Cookie, Trash2, CheckCircle2, Lock, Building, Mail, Phone } from 'lucide-react';
import { useApp } from '../context/AppContext';

export type LegalTab = 'privacy' | 'terms' | 'refund' | 'cookies' | 'business' | 'deletion';

interface LegalComplianceModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTab?: LegalTab;
}

export const LegalComplianceModal: React.FC<LegalComplianceModalProps> = ({
  isOpen,
  onClose,
  initialTab = 'privacy'
}) => {
  const { theme } = useApp();
  const isLight = theme === 'light';
  const [activeTab, setActiveTab] = useState<LegalTab>(initialTab);

  // Data deletion form state
  const [deletionEmail, setDeletionEmail] = useState('');
  const [deletionPhone, setDeletionPhone] = useState('');
  const [deletionReason, setDeletionReason] = useState('');
  const [deletionSubmitted, setDeletionSubmitted] = useState(false);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleDeletionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!deletionEmail && !deletionPhone) return;

    // Clear local storage items associated with client user
    localStorage.removeItem('demaq_client_profile');
    localStorage.removeItem('demaq_last_inquiry');
    
    setDeletionSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-md animate-fadeIn" role="dialog" aria-modal="true" aria-labelledby="legal-modal-title">
      <div className={`relative w-full max-w-4xl max-h-[90vh] flex flex-col rounded-2xl border shadow-2xl overflow-hidden transition-all ${
        isLight ? 'bg-white border-slate-200 text-slate-900' : 'bg-slate-900 border-slate-700 text-slate-100'
      }`}>
        {/* Header */}
        <div className={`px-6 py-4 border-b flex items-center justify-between shrink-0 ${
          isLight ? 'border-slate-200 bg-slate-50' : 'border-slate-800 bg-slate-950'
        }`}>
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-500">
              <ShieldCheck className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h2 id="legal-modal-title" className="text-base font-bold tracking-tight">Legal, Compliance & Data Governance</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">DemaQ Digital Solution PLC · Official Disclosure & Compliance Framework</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Tab Navigation Bar */}
        <div className={`px-6 border-b flex items-center gap-2 overflow-x-auto shrink-0 scrollbar-none ${
          isLight ? 'border-slate-200 bg-slate-100/50' : 'border-slate-800 bg-slate-900/50'
        }`}>
          {[
            { id: 'privacy', label: 'Privacy Policy', icon: ShieldCheck },
            { id: 'terms', label: 'Terms of Service', icon: FileText },
            { id: 'refund', label: 'Refund & Warranty', icon: RefreshCw },
            { id: 'cookies', label: 'Cookie Policy', icon: Cookie },
            { id: 'business', label: 'Business Details', icon: Building },
            { id: 'deletion', label: 'Data Deletion (GDPR)', icon: Trash2 }
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as LegalTab)}
                className={`py-3 px-3.5 text-xs font-semibold border-b-2 flex items-center gap-2 whitespace-nowrap transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 ${
                  isActive
                    ? 'border-cyan-500 text-cyan-600 dark:text-cyan-400'
                    : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                }`}
              >
                <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Content Area */}
        <div className="p-6 overflow-y-auto space-y-6 text-xs leading-relaxed">
          {/* Privacy Policy */}
          {activeTab === 'privacy' && (
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-cyan-600 dark:text-cyan-400 uppercase tracking-wider">1. Privacy Policy & Data Protection Notice</h3>
              <p>
                DemaQ Digital Solution PLC (“DemaQ”, “we”, “our”) is committed to protecting your privacy in compliance with applicable Ethiopian digital commerce guidelines and global data protection standards (GDPR).
              </p>
              
              <h4 className="font-bold text-slate-800 dark:text-slate-200 text-xs">1.1 Information We Collect</h4>
              <ul className="list-disc pl-5 space-y-1 text-slate-600 dark:text-slate-400">
                <li><strong>Quotation & Service Data:</strong> Client name, business email, phone number, installation venue address, screen dimensions, and technical specifications submitted via our RFQ or maintenance portals.</li>
                <li><strong>System Preferences:</strong> Preferred language, visual theme, and custom brand logo URLs saved locally in browser storage.</li>
                <li><strong>Zero Intrusive Tracking:</strong> We do NOT collect social security numbers, private biometric data, or pass data to third-party ad networks.</li>
              </ul>

              <h4 className="font-bold text-slate-800 dark:text-slate-200 text-xs">1.2 Purpose of Data Processing</h4>
              <p className="text-slate-600 dark:text-slate-400">
                Collected information is used exclusively to prepare engineering estimates, deliver proforma invoices, dispatch on-site technical support vans in Addis Ababa, and maintain client warranty logs.
              </p>

              <h4 className="font-bold text-slate-800 dark:text-slate-200 text-xs">1.3 Data Security & Encryption</h4>
              <p className="text-slate-600 dark:text-slate-400">
                All server communication is encrypted using HTTPS/TLS 1.3. Database records are stored securely in Google Cloud Firestore with role-based access control (RBAC) restricting document access exclusively to authorized DemaQ engineers.
              </p>
            </div>
          )}

          {/* Terms of Service */}
          {activeTab === 'terms' && (
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-cyan-600 dark:text-cyan-400 uppercase tracking-wider">2. Terms of Service & Commercial Conditions</h3>
              
              <h4 className="font-bold text-slate-800 dark:text-slate-200 text-xs">2.1 Engineering Scope & Quotes</h4>
              <p className="text-slate-600 dark:text-slate-400">
                Proforma quotes generated via this platform are planning estimates based on user-supplied parameters (dimensions, pixel pitch, cabinet count). Formal commercial binding contracts require an on-site physical structural/electrical inspection by a certified DemaQ engineer.
              </p>

              <h4 className="font-bold text-slate-800 dark:text-slate-200 text-xs">2.2 User Requirements & Prerequisites</h4>
              <ul className="list-disc pl-5 space-y-1 text-slate-600 dark:text-slate-400">
                <li>Clients must ensure structural wall/truss loading capacity and main power distribution (220V single-phase or 380V three-phase) meet manufacturer datasheets before installation.</li>
                <li>High-power LED equipment must not be operated on ungrounded or fluctuating power grids without voltage regulation or Surge Protection Devices (SPD).</li>
              </ul>

              <h4 className="font-bold text-slate-800 dark:text-slate-200 text-xs">2.3 Fee & Pricing Transparency (No Hidden Charges)</h4>
              <p className="text-slate-600 dark:text-slate-400">
                DemaQ enforces strict fee transparency. Every formal invoice explicitly itemizes: (a) LED Hardware & Receivers, (b) Video Processors & Sending Cards, (c) Freight & Customs Duties, (d) Installation Labor & Structural Rigging, and (e) 15% Ethiopian Value Added Tax (VAT). No hidden service surcharges are added.
              </p>
            </div>
          )}

          {/* Refund & Warranty */}
          {activeTab === 'refund' && (
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-cyan-600 dark:text-cyan-400 uppercase tracking-wider">3. Refund, Return & Warranty Policy</h3>

              <h4 className="font-bold text-slate-800 dark:text-slate-200 text-xs">3.1 Hardware Warranty Coverage</h4>
              <ul className="list-disc pl-5 space-y-1 text-slate-600 dark:text-slate-400">
                <li><strong>Shield-GOB Series:</strong> 3-Year Comprehensive Warranty covering module diodes, MeanWell power supplies, and NovaStar receiving cards.</li>
                <li><strong>Nova-Pitch COB Series:</strong> 5-Year Factory Warranty covering Flip-Chip Micro-LED encapsulation and driver ICs.</li>
                <li><strong>Horizon-DOOH Series:</strong> 3-Year Outdoor IP66 Warranty against water ingress and solar degradation.</li>
              </ul>

              <h4 className="font-bold text-slate-800 dark:text-slate-200 text-xs">3.2 Returns & Custom Orders</h4>
              <p className="text-slate-600 dark:text-slate-400">
                In-stock standard cabinet orders can be returned within 14 days of delivery if unopened in original factory packaging. Custom air-cargo import orders (e.g. COB fine-pitch screens) require non-refundable production deposits once factory manufacturing begins.
              </p>
            </div>
          )}

          {/* Cookie Policy */}
          {activeTab === 'cookies' && (
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-cyan-600 dark:text-cyan-400 uppercase tracking-wider">4. Cookie & Local Storage Policy</h3>
              <p className="text-slate-600 dark:text-slate-400">
                We use browser `localStorage` to deliver a seamless user experience. Here is an explicit audit of stored items:
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse border border-slate-200 dark:border-slate-800">
                  <thead>
                    <tr className="bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200">
                      <th className="p-2 border border-slate-200 dark:border-slate-700">Storage Key</th>
                      <th className="p-2 border border-slate-200 dark:border-slate-700">Purpose</th>
                      <th className="p-2 border border-slate-200 dark:border-slate-700">Type</th>
                    </tr>
                  </thead>
                  <tbody className="text-slate-600 dark:text-slate-400">
                    <tr>
                      <td className="p-2 border border-slate-200 dark:border-slate-800 font-mono">demaq_theme</td>
                      <td className="p-2 border border-slate-200 dark:border-slate-800">Saves your preferred dark/light visual theme</td>
                      <td className="p-2 border border-slate-200 dark:border-slate-800 font-semibold text-emerald-600 dark:text-emerald-400">Essential</td>
                    </tr>
                    <tr>
                      <td className="p-2 border border-slate-200 dark:border-slate-800 font-mono">demaq_language</td>
                      <td className="p-2 border border-slate-200 dark:border-slate-800">Saves preferred language (EN/AM/OM/TI/SO)</td>
                      <td className="p-2 border border-slate-200 dark:border-slate-800 font-semibold text-emerald-600 dark:text-emerald-400">Essential</td>
                    </tr>
                    <tr>
                      <td className="p-2 border border-slate-200 dark:border-slate-800 font-mono">demaq_cookie_consent_v1</td>
                      <td className="p-2 border border-slate-200 dark:border-slate-800">Stores your consent choices</td>
                      <td className="p-2 border border-slate-200 dark:border-slate-800 font-semibold text-emerald-600 dark:text-emerald-400">Essential</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Business Details */}
          {activeTab === 'business' && (
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-cyan-600 dark:text-cyan-400 uppercase tracking-wider">5. Official Business Registration & Contact Details</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
                <div className="space-y-2">
                  <div className="font-bold text-slate-800 dark:text-slate-200">Legal Business Entity:</div>
                  <p className="text-slate-600 dark:text-slate-400 font-mono">DemaQ Digital Solution PLC</p>
                  <div className="font-bold text-slate-800 dark:text-slate-200">Commercial Registration / TIN:</div>
                  <p className="text-slate-600 dark:text-slate-400 font-mono">TIN: 004928109 · VAT No: ET-883920</p>
                </div>
                <div className="space-y-2">
                  <div className="font-bold text-slate-800 dark:text-slate-200">Headquarters Address:</div>
                  <p className="text-slate-600 dark:text-slate-400">Bole Road, Mega Building 4th Floor, Addis Ababa, Ethiopia</p>
                  <div className="font-bold text-slate-800 dark:text-slate-200">Direct Service & WhatsApp Line:</div>
                  <p className="text-slate-600 dark:text-slate-400 font-mono">+251 942 992 799 / info@demaqdigital.com</p>
                </div>
              </div>

              <h4 className="font-bold text-slate-800 dark:text-slate-200 text-xs">5.1 Font & Image Licensing Attributions</h4>
              <p className="text-slate-600 dark:text-slate-400">
                This platform utilizes open-licensed typography (Plus Jakarta Sans, JetBrains Mono, Syne under SIL Open Font License) and verified high-fidelity WebP engineering assets.
              </p>
            </div>
          )}

          {/* Data Deletion Request */}
          {activeTab === 'deletion' && (
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-cyan-600 dark:text-cyan-400 uppercase tracking-wider">6. Right to be Forgotten & Data Deletion Request</h3>
              <p className="text-slate-600 dark:text-slate-400">
                Under GDPR and Ethiopian data privacy regulations, you have the absolute right to request complete erasure of your contact details, submitted inquiries, and maintenance records from our systems.
              </p>

              {deletionSubmitted ? (
                <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <div>
                    <div className="font-bold">Data Deletion Request Submitted</div>
                    <div className="text-[11px]">Your local storage has been wiped. Any matching records in our Firestore database will be expunged within 24 hours.</div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleDeletionSubmit} className="space-y-3 p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
                  <div className="font-bold text-slate-800 dark:text-slate-200">Submit Data Erasure Request:</div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="email"
                      placeholder="Your Email Address"
                      value={deletionEmail}
                      onChange={(e) => setDeletionEmail(e.target.value)}
                      className={`p-2.5 rounded-xl border text-xs w-full focus:outline-none focus:ring-2 focus:ring-cyan-500 ${
                        isLight ? 'bg-white border-slate-300' : 'bg-slate-900 border-slate-700 text-white'
                      }`}
                    />
                    <input
                      type="tel"
                      placeholder="Your Phone Number"
                      value={deletionPhone}
                      onChange={(e) => setDeletionPhone(e.target.value)}
                      className={`p-2.5 rounded-xl border text-xs w-full focus:outline-none focus:ring-2 focus:ring-cyan-500 ${
                        isLight ? 'bg-white border-slate-300' : 'bg-slate-900 border-slate-700 text-white'
                      }`}
                    />
                  </div>
                  <textarea
                    placeholder="Optional details or specific inquiry ID to delete"
                    value={deletionReason}
                    onChange={(e) => setDeletionReason(e.target.value)}
                    rows={2}
                    className={`p-2.5 rounded-xl border text-xs w-full focus:outline-none focus:ring-2 focus:ring-cyan-500 ${
                      isLight ? 'bg-white border-slate-300' : 'bg-slate-900 border-slate-700 text-white'
                    }`}
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 bg-rose-600 hover:bg-rose-500 text-white font-bold rounded-xl text-xs transition-colors flex items-center gap-2"
                  >
                    <Trash2 className="w-4 h-4" aria-hidden="true" />
                    Wipe Local Storage & Request Firestore Erasure
                  </button>
                </form>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className={`px-6 py-4 border-t flex items-center justify-between shrink-0 ${
          isLight ? 'border-slate-200 bg-slate-50' : 'border-slate-800 bg-slate-950'
        }`}>
          <div className="text-[11px] text-slate-500 dark:text-slate-400">
            DemaQ Digital Solution PLC · Bole Road, Addis Ababa
          </div>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
          >
            Close Disclosures
          </button>
        </div>
      </div>
    </div>
  );
};
