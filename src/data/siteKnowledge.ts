import { initialSiteConfig, ledProducts, ledSolutions } from './mockData';
import { DEFAULT_LEAD_DAYS } from './ledModules';

/**
 * Plain-English facts about DemaQ and this website, for the AI assistant and the offline engine.
 *
 * Only structured, low-risk fields are used here (names, pitches, stock status, contact details,
 * what each website tool does). Marketing claims, warranties, certifications and prices are left
 * out on purpose: the assistant must not quote them unless a written quotation confirms them.
 */

export interface PublishedPostSummary {
  title: string;
  excerpt?: string;
  category?: string;
  date?: string;
}

export interface PublishedCaseStudySummary {
  projectName: string;
  client?: string;
  location?: string;
  pitch?: string;
  screenDimensions?: string;
  summary?: string;
}

export interface PublishedContent {
  blogs: PublishedPostSummary[];
  caseStudies: PublishedCaseStudySummary[];
}

const site = initialSiteConfig;

export const COMPANY_FACTS = {
  name: site.brandName,
  location: site.location,
  phone: site.phone,
  whatsapp: site.whatsappUrl,
  email: site.contactEmail,
  telegram: site.telegramUrl,
  social: [site.facebookUrl, site.instagramUrl, site.tiktokUrl].filter(Boolean) as string[]
};

/** Website sections a visitor can open, with what each one does (ids match the page anchors). */
export const WEBSITE_TOOLS: ReadonlyArray<{ id: string; name: string; does: string }> = [
  { id: 'ai-architect', name: 'AI Venue Architect', does: 'describe a venue and get a first LED wall proposal (pitch, size, resolution, power, controller)' },
  { id: 'comparison-matrix', name: 'Compare Models', does: 'compare DemaQ series and the NovaStar, Huidu, Colorlight and Linsn control systems side by side' },
  { id: 'calculator', name: 'Wall Calculator', does: 'size a wall in cabinets or 32 × 16 cm modules: resolution, weight, power, parts list and the player/controller that fits' },
  { id: 'technology-guide', name: 'Technology Guide', does: 'explains SMD, GOB, COB and other LED technologies' },
  { id: 'module-guide', name: 'Module Guide', does: 'every module from P1.2 to P10 (including P10 single, dual and full-colour sign modules) with datasheet values, live stock and which player fits' },
  { id: 'products', name: 'Products', does: 'the DemaQ product series with pitches, cabinets and stock status' },
  { id: 'controllers', name: 'Controllers', does: 'the control systems DemaQ configures: NovaStar, Huidu, Colorlight, Linsn and Brompton' },
  { id: 'solutions', name: 'Screens by industry', does: 'recommended set-ups for retail and worship, control rooms, outdoor billboards and XR studios' },
  { id: 'sector-journeys', name: 'Sector Journeys', does: 'step-by-step buying journeys per sector' },
  { id: 'pixel-pitch-visualizer', name: 'Viewing Distance / Pixel Pitch Visualizer', does: 'shows how different pitches look from a chosen distance' },
  { id: 'ar-visualizer', name: 'AR Wall Visualizer', does: 'previews an LED wall in a sample room or the visitor’s own photo' },
  { id: 'venue-visualizer', name: 'Before / After Visualizer', does: 'compares projector or vinyl set-ups with an LED wall' },
  { id: 'maintenance', name: 'Maintenance Portal', does: 'report a fault or book service; urgent issues can go to WhatsApp' },
  { id: 'case-studies', name: 'Case Studies', does: 'verified completed projects (only published after project details and photo permission are confirmed)' },
  { id: 'blog', name: 'Blog', does: 'reviewed technical guides and articles' },
  { id: 'proforma-matrix', name: 'Proforma Generator', does: 'enter a screen and contact details, preview the proforma request, and send it on Telegram or WhatsApp' },
  { id: 'rfq', name: 'Request a Quote', does: 'send project details to the sales desk for a written quotation' }
];

export const BUYING_STEPS = [
  'Share the brief: venue, size, viewing distance, indoor/outdoor, content and timeline (quote form, WhatsApp, or the website tools).',
  'DemaQ confirms the module datasheet, wall layout and controller, then issues a written quotation / proforma.',
  `Delivery: in-stock modules ship from Addis in about ${DEFAULT_LEAD_DAYS.in_stock.join('–')} days; imported items take about ${DEFAULT_LEAD_DAYS.import_by_order.join('–')} days.`,
  'Installation, commissioning and calibration, then operator training.',
  'After-sales service and spare parts through the Maintenance Portal or WhatsApp.'
];

const productLines = () => ledProducts.map(p =>
  `- ${p.seriesName}: ${p.packagingTech}; pitches ${p.pixelPitches.join(', ')}; cabinet ${p.cabinetSize}; service access ${p.maintenance}; ${p.availability === 'in_stock' ? 'held in stock' : 'imported to order'} (${p.deliveryLeadTime}).`);

const solutionLines = () => ledSolutions.map(s => `- ${s.title}: ${s.recommendedPitch} (${s.availabilityNote}).`);

/** Full plain-English knowledge sheet; pass live published posts/case studies when available. */
export const siteKnowledgeSheet = (published: PublishedContent = { blogs: [], caseStudies: [] }) => [
  'DemaQ company and website facts (verified website data; quote these as given):',
  `- ${COMPANY_FACTS.name}, ${COMPANY_FACTS.location}. Supplies, imports, configures, installs and services LED display systems across Ethiopia.`,
  `- Contact: phone and WhatsApp ${COMPANY_FACTS.phone} (${COMPANY_FACTS.whatsapp}), email ${COMPANY_FACTS.email}, Telegram ${COMPANY_FACTS.telegram}. Social: ${COMPANY_FACTS.social.join(', ')}.`,
  '- Website languages: English, Amharic, Afaan Oromoo, Tigrinya and Somali. Messages to the sales desk (quotes, WhatsApp, spec sheets) are in English.',
  '- Prices, warranty terms and certifications are confirmed only in a written quotation; never state figures for them.',
  'How buying works:',
  ...BUYING_STEPS.map((step, i) => `${i + 1}. ${step}`),
  'Product series:',
  ...productLines(),
  'Industry solutions:',
  ...solutionLines(),
  'Website tools (send the visitor to the right one):',
  ...WEBSITE_TOOLS.map(tool => `- ${tool.name} (#${tool.id}): ${tool.does}.`),
  published.blogs.length
    ? 'Published blog articles (you may summarise and point to the Blog):'
    : 'No blog articles are published yet; say that reviewed guides will appear in the Blog section.',
  ...published.blogs.slice(0, 25).map(b => `- "${b.title}"${b.category ? ` [${b.category}]` : ''}${b.excerpt ? `: ${b.excerpt}` : ''}`),
  published.caseStudies.length
    ? 'Published, verified case studies (the only completed projects you may mention):'
    : 'No verified case studies are published yet. Never describe a completed DemaQ project, client or installation; the site only shows labelled design concepts.',
  ...published.caseStudies.slice(0, 25).map(c => `- ${c.projectName}${c.client ? ` for ${c.client}` : ''}${c.location ? `, ${c.location}` : ''}${c.pitch ? `, ${c.pitch}` : ''}${c.screenDimensions ? `, ${c.screenDimensions}` : ''}${c.summary ? `: ${c.summary}` : ''}`)
].join('\n');
