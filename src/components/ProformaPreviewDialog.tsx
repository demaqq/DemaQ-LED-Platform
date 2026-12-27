import React, { useEffect, useRef, useState } from 'react';
import { Check, Copy, MessageSquare, Printer, Send, X } from 'lucide-react';
import { DemaqLogo } from './DemaqLogo';
import { fill, useSectionText } from '../i18n/sectionText';
import { proformaText } from '../i18n/sections/forms';
import { copyText } from '../lib/clipboard';
import {
  moduleName, proformaMessage, proformaReference, quotePrefill, screenBuild, telegramLink, whatsappLink,
  type ProformaRequest, type QuotePrefill
} from '../lib/proformaRequest';

interface Props {
  request: ProformaRequest;
  /** Lead time in the visitor's language; request.leadTime is the English one for the sales desk. */
  leadText: string;
  date: Date;
  onClose: () => void;
  onUseWebsiteForm?: (prefill: QuotePrefill) => void;
}

/** Prints only the request document (see the html.print-proforma rules in index.css). */
const printDocument = () => {
  const root = document.documentElement;
  root.classList.add('print-proforma');
  window.addEventListener('afterprint', () => root.classList.remove('print-proforma'), { once: true });
  window.print();
};

export const ProformaPreviewDialog: React.FC<Props> = ({ request, leadText, date, onClose, onUseWebsiteForm }) => {
  const p = useSectionText(proformaText);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [copyResult, setCopyResult] = useState<'copied' | 'failed' | null>(null);
  const [draftCopied, setDraftCopied] = useState(false);

  // A native modal dialog traps focus, closes on Escape and returns focus to the preview button.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
    const { overflow } = document.documentElement.style;
    document.documentElement.style.overflow = 'hidden';
    return () => { document.documentElement.style.overflow = overflow; };
  }, []);

  useEffect(() => {
    if (!copyResult) return;
    const timer = setTimeout(() => setCopyResult(null), 2500);
    return () => clearTimeout(timer);
  }, [copyResult]);

  const { spec } = request;
  const build = screenBuild(spec, request.widthM, request.heightM);
  const message = proformaMessage(request, date);

  // Older Telegram apps ignore the draft text in the link, so the request is on the clipboard as well.
  const copyDraft = () => { void copyText(message).then(ok => { if (ok) setDraftCopied(true); }); };

  const items = [
    { name: fill(p.panels, { pitch: moduleName(spec) }), detail: `${spec.ledPackage} · ${fill(build.isCabinet ? p.cabinets : p.modules, { w: build.across, h: build.down })} · ${build.areaM2.toFixed(2)} m²`, status: p.toQuote },
    { name: p.controller, detail: p.controllerDetail, status: p.toQuote },
    ...(request.structure ? [{ name: p.structure, detail: '', status: p.afterSurvey }] : []),
    ...(request.installation ? [{ name: p.install, detail: '', status: p.afterSurvey }] : []),
    { name: p.vatLine, detail: '', status: request.vat ? p.vatYes : p.vatNo }
  ];
  const muted = 'text-slate-600 dark:text-slate-400';
  const tool = 'px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs flex items-center gap-1.5 cursor-pointer transition-colors hover:bg-slate-100 dark:hover:bg-slate-800';
  const send = 'flex-1 px-5 py-3 rounded-xl text-white font-bold text-sm flex items-center justify-center gap-2 transition-colors';

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="proforma-preview-title"
      onClose={onClose}
      onClick={event => { if (event.target === dialogRef.current) dialogRef.current?.close(); }}
      className="m-auto w-[calc(100%-1.5rem)] max-w-2xl max-h-[calc(100dvh-1.5rem)] p-0 rounded-2xl border overflow-hidden shadow-2xl backdrop:bg-slate-950/70 bg-white border-slate-300 text-slate-900 dark:bg-slate-900 dark:border-slate-700 dark:text-slate-100"
    >
      <div className="flex flex-col max-h-[calc(100dvh-1.625rem)]">
        <div data-print-hide className="shrink-0 px-4 sm:px-6 py-3 border-b border-slate-200 dark:border-slate-800 flex items-center gap-2">
          <button type="button" className={tool} onClick={async () => setCopyResult((await copyText(message)) ? 'copied' : 'failed')}>
            {copyResult === 'copied' ? <Check className="w-3.5 h-3.5" aria-hidden="true" /> : <Copy className="w-3.5 h-3.5" aria-hidden="true" />}
            <span aria-live="polite">{copyResult === 'copied' ? p.copied : copyResult === 'failed' ? p.copyFailed : p.copy}</span>
          </button>
          <button type="button" className={tool} aria-label={p.printAria} onClick={printDocument}>
            <Printer className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{p.print}</span>
          </button>
          <button type="button" aria-label={p.close} onClick={() => dialogRef.current?.close()} className="ml-auto p-2 rounded-lg cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800">
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div id="proforma-document" tabIndex={0} aria-labelledby="proforma-preview-title" role="region" className="min-h-0 overflow-y-auto px-4 sm:px-6 py-5 space-y-5 text-sm">
          <div className="flex flex-wrap justify-between items-start gap-4">
            <div>
              <div className="print:hidden"><DemaqLogo /></div>
              <div className="hidden print:block"><DemaqLogo theme="light" /></div>
              <p className={`text-xs mt-2 ${muted}`}>{p.companyLine}<br />{p.addressLine}</p>
            </div>
            <div className="sm:text-right">
              <h3 id="proforma-preview-title" className="text-lg font-bold font-display">{p.docTitle}</h3>
              <div className="text-xs font-mono break-all">{proformaReference(request, date)}</div>
              <div className={`text-xs ${muted}`}>{fill(p.date, { date: date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) })}</div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 py-4 border-y border-slate-200 dark:border-slate-800">
            <div className="min-w-0 break-words">
              <div className={`text-xs ${muted}`}>{p.preparedFor}</div>
              <div className="font-bold">{request.clientName}</div>
              <div>{request.phone}</div>
              {request.company.trim() && <div>{request.company}</div>}
              {request.location.trim() && <div>{request.location}</div>}
            </div>
            <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 content-start tabular-nums">
              <dt className={muted}>{p.requested}</dt><dd className="text-right">{request.widthM} × {request.heightM} m</dd>
              <dt className={muted}>{p.buildSize}</dt><dd className="text-right font-bold">{build.size} m</dd>
              <dt className={muted}>{p.resolution}</dt><dd className="text-right">{build.pixelsW} × {build.pixelsH} px</dd>
              <dt className={muted}>{p.leadLabel}</dt><dd className="text-right">{leadText}</dd>
            </dl>
          </div>

          <table className="w-full text-left">
            <thead>
              <tr className={`text-xs border-b border-slate-200 dark:border-slate-800 ${muted}`}>
                <th className="pb-2 font-medium">{p.thItem}</th>
                <th className="pb-2 pl-4 font-medium text-right">{p.thStatus}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {items.map(item => (
                <tr key={item.name} className="align-top">
                  <td className="py-2.5">
                    <div className="font-semibold">{item.name}</div>
                    {item.detail && <div className={`text-xs mt-0.5 ${muted}`}>{item.detail}</div>}
                  </td>
                  <td className="py-2.5 pl-4 text-right">{item.status}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {request.notes.trim() && (
            <div className="break-words">
              <div className={`text-xs ${muted}`}>{p.notesLabel}</div>
              <p className="whitespace-pre-wrap">{request.notes.trim()}</p>
            </div>
          )}

          <div className={`text-xs leading-relaxed space-y-2 ${muted}`}>
            <p><strong>{p.policy}</strong> {p.policyText}</p>
            <p><strong>{p.warrantyLabel}</strong> {p.warrantyText}</p>
          </div>
        </div>

        <div data-print-hide className="shrink-0 px-4 sm:px-6 py-4 border-t border-slate-200 dark:border-slate-800 space-y-3">
          <div className="flex flex-col sm:flex-row gap-3">
            <a href={telegramLink(message)} target="_blank" rel="noopener noreferrer" onClick={copyDraft} className={`${send} bg-sky-700 hover:bg-sky-800`}>
              <Send className="w-4 h-4" aria-hidden="true" />
              <span>{p.sendTelegram}</span>
            </a>
            <a href={whatsappLink(proformaMessage(request, date, { bold: true }))} target="_blank" rel="noopener noreferrer" className={`${send} bg-emerald-700 hover:bg-emerald-800`}>
              <MessageSquare className="w-4 h-4" aria-hidden="true" />
              <span>{p.sendWhatsapp}</span>
            </a>
          </div>
          <div className={`text-xs flex flex-wrap items-center justify-between gap-x-4 gap-y-2 ${muted}`}>
            <span aria-live="polite">{draftCopied ? p.pasteHint : p.sendHint}</span>
            {onUseWebsiteForm && (
              <button type="button" onClick={() => onUseWebsiteForm(quotePrefill(request))} className="underline underline-offset-2 cursor-pointer hover:text-cyan-600 dark:hover:text-cyan-400">
                {p.viaWebsite}
              </button>
            )}
          </div>
        </div>
      </div>
    </dialog>
  );
};
