import express from 'express';
import compression from 'compression';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';
import { initializeApp as initializeFirebaseAdminApp } from 'firebase-admin/app';
import { getAuth as getFirebaseAdminAuth } from 'firebase-admin/auth';
import { ADMIN_EMAILS } from './src/lib/adminAccess';
import { detectLanguage, getExtensiveChatbotReply } from './src/lib/chatbotEngine';
import { catalogFactSheet } from './src/data/ledModules';
import { createRateLimiter, jsonErrorHandler, securityHeaders } from './server/http';
import { cleanText, extractJsonObject, pickEnum, sanitizeHistory, toLanguage } from './server/validation';
import { buildRuleBasedProposal, normalizeModelProposal, parseArchitectInput } from './server/architect';
import { getContentImage } from './server/content';
import { generateWithFallback as generateWithModels } from './server/gemini';
import { ARCHITECT_OUTPUT_SHAPE, BLOG_SYSTEM_INSTRUCTION, buildChatSystemInstruction } from './server/prompts';
import { createPublishedContentCache, fetchPublishedContent } from './server/publishedContent';
import { caseNotesPrompt, normalizeCaseNotesDraft } from './server/caseNotes';
import { parseRoutePath } from './src/lib/seo';

dotenv.config({ quiet: true });

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const IS_PRODUCTION = process.env.NODE_ENV === 'production';
const GEMINI_MODEL = process.env.GEMINI_MODEL || 'gemini-3.8-flash';
// Lighter model tried when the primary model errors or is over quota. Set to "" to disable.
const GEMINI_FALLBACK_MODEL = process.env.GEMINI_FALLBACK_MODEL ?? 'gemini-3.1-flash-lite';
const generateWithFallback = (client: GoogleGenAI, params: Parameters<typeof generateWithModels>[1]) =>
  generateWithModels(client, params, [GEMINI_MODEL, GEMINI_FALLBACK_MODEL]);
const MINUTES_15 = 15 * 60 * 1000;

/** Finds a file next to the server, whether it runs from the repo root (tsx) or from the bundled dist-server/. */
function resolveFromRoot(...segments: string[]): string {
  const candidates = [path.join(__dirname, ...segments), path.join(__dirname, '..', ...segments)];
  return candidates.find(candidate => fs.existsSync(candidate)) ?? candidates[0];
}

const firebaseConfig = JSON.parse(fs.readFileSync(resolveFromRoot('firebase-applet-config.json'), 'utf8'));
const firebaseAdminAuth = getFirebaseAdminAuth(initializeFirebaseAdminApp({
  projectId: process.env.FIREBASE_PROJECT_ID || process.env.GOOGLE_CLOUD_PROJECT || firebaseConfig.projectId
}));

// Published blog posts and case studies, so the chat assistant knows what the admin has released.
// Skipped under test runs, or when PUBLISHED_CONTENT_FETCH=off.
const publishedContent = createPublishedContentCache(() =>
  process.env.VITEST || process.env.PUBLISHED_CONTENT_FETCH === 'off'
    ? Promise.resolve({ blogs: [], caseStudies: [] })
    : fetchPublishedContent(firebaseConfig.projectId, firebaseConfig.firestoreDatabaseId, (url, init) => fetch(url, init)));

let ai: GoogleGenAI | null = null;
const geminiKey = process.env.GEMINI_API_KEY?.trim();
if (geminiKey && !geminiKey.startsWith('MY_')) {
  try {
    ai = new GoogleGenAI({ apiKey: geminiKey, httpOptions: { timeout: 20_000 } });
  } catch (err) {
    console.warn('Failed to initialize GoogleGenAI:', err);
  }
}

const app = express();
const rateLimiter = createRateLimiter();

app.disable('x-powered-by');
// Cloud Run / load balancers sit in front of the app: trust exactly one proxy hop for req.ip and
// req.secure. Set TRUST_PROXY_HOPS=0 when the server is exposed directly (otherwise clients could
// spoof X-Forwarded-For to dodge rate limits), or to the number of proxies in front of it.
const trustProxyHops = Number.parseInt(process.env.TRUST_PROXY_HOPS ?? '1', 10);
app.set('trust proxy', Number.isInteger(trustProxyHops) && trustProxyHops >= 0 ? trustProxyHops : 1);
app.use(securityHeaders(IS_PRODUCTION));
app.use(compression({
  filter: (req, res) => (req.headers['x-no-compression'] ? false : compression.filter(req, res)),
  threshold: 512
}));
app.use('/api', express.json({ limit: '64kb' }));
app.use('/api', (_req, res, next) => {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Robots-Tag', 'noindex');
  next();
});

const requireVerifiedAdmin: express.RequestHandler = (req, res, next) => {
  const token = (req.get('authorization') || '').match(/^Bearer (.+)$/i)?.[1];
  if (!token) {
    res.status(401).json({ error: 'Administrator authentication is required.' });
    return;
  }

  firebaseAdminAuth.verifyIdToken(token).then((decodedToken) => {
    const email = decodedToken.email?.trim().toLowerCase();
    if (decodedToken.email_verified !== true || !email || !ADMIN_EMAILS.includes(email)) {
      res.status(403).json({ error: 'Verified administrator access is required.' });
      return;
    }
    next();
  }).catch((error: unknown) => {
    console.warn('Administrator API token verification failed:', error instanceof Error ? error.message : error);
    res.status(401).json({ error: 'Administrator authentication could not be verified.' });
  });
};

function isQuotaError(error: unknown): boolean {
  const message = error instanceof Error ? error.message : String(error);
  return /quota|RESOURCE_EXHAUSTED|rate.limit|\b429\b/i.test(message);
}

interface GroundedLink { title: string; url: string; organization: string }

/** Collects unique HTTPS source links from a Gemini search-grounded response. */
function collectGroundingLinks(response: Awaited<ReturnType<GoogleGenAI['models']['generateContent']>>): GroundedLink[] {
  const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
  if (!Array.isArray(chunks)) return [];
  const seen = new Set<string>();
  const links: GroundedLink[] = [];
  for (const chunk of chunks) {
    const uri = chunk.web?.uri;
    if (typeof uri !== 'string' || !uri.startsWith('https://') || seen.has(uri)) continue;
    seen.add(uri);
    const title = typeof chunk.web?.title === 'string' && chunk.web.title.trim() ? chunk.web.title.trim() : 'Search-grounded reference';
    links.push({ title, url: uri, organization: 'Google Search grounding' });
  }
  return links;
}

function cleanTags(value: unknown): string[] {
  return Array.isArray(value)
    ? value.map(tag => cleanText(tag, 60)).filter(Boolean).slice(0, 8)
    : [];
}

const LANGUAGE_INSTRUCTIONS: Record<string, string> = {
  am: 'Generate the article content, title, excerpt, and bullet points in professional Amharic (አማርኛ), while keeping standard hardware model numbers (P2.5, GOB, COB, NovaStar VX1000, 220V, MeanWell) exact.',
  om: 'Generate the article content, title, excerpt, and bullet points in Afaan Oromoo, maintaining technical hardware terms accurately.',
  ti: 'Generate the article content, title, excerpt, and bullet points in Tigrinya (ትግርኛ), maintaining technical hardware terms accurately.',
  so: 'Generate the article content, title, excerpt, and bullet points in Somali (Soomaali), maintaining technical hardware terms accurately.',
  en: 'Generate the article in authoritative, publication-ready technical English.'
};

// ---------------------------------------------------------------------------
// Public AI endpoints (rate limited, always fall back to deterministic engines)
// ---------------------------------------------------------------------------

app.post('/api/chat', rateLimiter.limit('chat', 20, MINUTES_15), async (req, res) => {
  const message = cleanText(req.body?.message, 2000);
  if (!message) {
    res.status(400).json({ error: 'Message is required' });
    return;
  }
  const language = toLanguage(req.body?.language, detectLanguage(message, 'en'));
  const published = await publishedContent.get();
  const trained = getExtensiveChatbotReply(message, language, published);

  // Dimension questions ("4 x 3") are answered by the verified calculation engine, never the model.
  const isDimensionQuestion = /(\d+(?:\.\d+)?)\s*(?:x|×|\*|by|በ|fi|iyo)\s*(\d+(?:\.\d+)?)/i.test(message);
  if (!ai || isDimensionQuestion) {
    res.json({ reply: trained.reply, chips: trained.chips, source: 'demaq_verified_engine' });
    return;
  }

  try {
    const contents = sanitizeHistory(req.body?.conversationHistory).map(item => ({
      role: item.sender === 'user' ? 'user' : 'model',
      parts: [{ text: item.text }]
    }));
    contents.push({
      role: 'user',
      parts: [{ text: `[Requested language: ${language}]\nUser question: "${message}"\nAnswer the actual question in ${language}. Use short, structured bullets when helpful. For broad lifecycle questions, summarize the steps in order and state the main handoffs. Do not invent or promise fixed prices.` }]
    });

    const { response, model } = await generateWithFallback(ai, {
      contents,
      config: {
        systemInstruction: `${buildChatSystemInstruction(published)}\nAlways respond concisely and precisely in the requested language (${language}).`,
        temperature: 0.3,
        maxOutputTokens: 600
      }
    });
    const reply = response.text?.trim() || '';
    if (reply.length > 20) {
      res.json({ reply, chips: trained.chips, source: model });
      return;
    }
  } catch (err) {
    console.warn('Chat model call failed; using verified engine:', err instanceof Error ? err.message : err);
  }
  res.json({ reply: trained.reply, chips: trained.chips, source: 'demaq_verified_engine' });
});

app.post('/api/ai-architect', rateLimiter.limit('architect', 8, MINUTES_15), async (req, res) => {
  const input = parseArchitectInput(req.body ?? {});
  const language = toLanguage(req.body?.language);

  if (ai) {
    try {
      const prompt = `You are the Principal LED Hardware Systems Engineer at DemaQ Digital Solution in Addis Ababa, Ethiopia.
Analyze this venue requirements:
- Venue Type: ${input.venueType}
- Room Dimensions: ${input.roomWidth}m wide × ${input.roomHeight}m ceiling height
- Closest Audience Distance: ${input.closestAudienceDist} meters
- Ambient Light Condition: ${input.ambientLight}
- Preferred Response Language: ${language}

Choose a module from this catalog and use its figures and lead time; do not claim specifications it does not list:
${catalogFactSheet()}

${ARCHITECT_OUTPUT_SHAPE}`;
      const { response, model } = await generateWithFallback(ai, {
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        config: { temperature: 0.3, responseMimeType: 'application/json' }
      });
      const proposal = normalizeModelProposal(extractJsonObject(response.text || ''));
      if (proposal) {
        res.json({ proposal, source: model });
        return;
      }
      console.warn('AI architect returned an incomplete proposal; using engineering rules.');
    } catch (err) {
      console.warn('AI architect model call failed; using engineering rules:', err instanceof Error ? err.message : err);
    }
  }

  res.json({ proposal: buildRuleBasedProposal(input), source: 'demaq_engineering_rules' });
});

const FALLBACK_DIAGNOSIS = `Diagnostic notes for the reported issue (general guidance, not a confirmed diagnosis):
1. Likely causes to check: a loose or oxidised ribbon (data) cable between the receiving card and the module, a failing 5V power supply or loose power lead, a faulty module, a receiving-card fault, or a wrong mapping/configuration file in the controller software.
2. Safe first steps: isolate mains power before opening any cabinet. Then reseat the data and power cables on the affected modules, swap a suspect module with a known-good one, and check whether the fault moves with it. Live voltage checks on the 5V side should only be done by a qualified technician; never work on the mains side of a power supply.
3. DemaQ service: send photos or a short video of the fault through the repair request form, or call/WhatsApp +251 942 992 799, and our service team will advise on next steps and arrange a visit if needed.`;

app.post('/api/ai-diagnose', rateLimiter.limit('diagnose', 8, MINUTES_15), async (req, res) => {
  const issueText = cleanText(req.body?.issueText, 2000);
  if (!issueText) {
    res.status(400).json({ error: 'Issue text is required' });
    return;
  }
  const language = toLanguage(req.body?.language);

  if (ai) {
    try {
      const { response, model } = await generateWithFallback(ai, {
        contents: [{
          role: 'user',
          parts: [{
            text: `You are the Lead Display Repair Field Engineer at DemaQ Digital Solution in Addis Ababa, Ethiopia.
Diagnose this LED screen glitch described by a client:
"${issueText}"
Preferred Language: ${language}

Provide a structured 3-part diagnostic response:
1. Likely Causes (do not invent percentages; consider: flat ribbon cable, MeanWell 5V power drop, HUB75 signal, driver IC cold solder, or NovaLCT mapping)
2. Immediate Field Action Steps (Multimeter readings, re-seating cable, module swap). Never instruct anyone to work on energized equipment; power must be isolated first.
3. DemaQ Service Contact (give the hotline +251 942 992 799 and the repair request form; do not promise response times, prices or stock)`
          }]
        }],
        config: { temperature: 0.4, maxOutputTokens: 900 }
      });
      const diagnosis = response.text?.trim();
      if (diagnosis) {
        res.json({ diagnosis, source: model });
        return;
      }
    } catch (err) {
      console.warn('Gemini diagnosis failed; using diagnostic engine:', err instanceof Error ? err.message : err);
    }
  }
  res.json({ diagnosis: FALLBACK_DIAGNOSIS, source: 'demaq_diagnostic_engine' });
});

// ---------------------------------------------------------------------------
// Administrator endpoints (Firebase ID token with a verified allow-listed email)
// ---------------------------------------------------------------------------

const BLOG_CATEGORIES = ['Technical', 'Industry News', 'Projects', 'Buyer Guide'] as const;

app.post('/api/generate-realtime-blog', rateLimiter.limit('admin-blog', 30, MINUTES_15), requireVerifiedAdmin, async (req, res) => {
  const topic = cleanText(req.body?.topic, 241);
  const category = pickEnum(req.body?.category, BLOG_CATEGORIES, 'Technical');
  const language = toLanguage(req.body?.language);

  if (!ai) {
    res.status(503).json({ error: 'Grounded article generation is unavailable because the AI search service is not configured.' });
    return;
  }
  if (!topic || topic.length > 240) {
    res.status(400).json({ error: 'Provide an article topic no longer than 240 characters.' });
    return;
  }

  try {
    const { response } = await generateWithFallback(ai, {
      contents: [{
        role: 'user',
        parts: [{
          text: `Write a useful, evidence-based article draft about: "${topic}".
Category: ${category}
Language: ${language}
${LANGUAGE_INSTRUCTIONS[language]}

Requirements:
- Ground every factual claim in retrieved sources and cite them inline as markdown links.
- Be precise and technical; avoid unverified claims, prices, stock, or delivery promises.
- Output ONLY a single raw valid JSON object. Do not include markdown code block formatting (no \`\`\`json or \`\`\`), and do not include any commentary before or after the JSON.`
        }]
      }],
      config: { systemInstruction: BLOG_SYSTEM_INSTRUCTION, tools: [{ googleSearch: {} }], temperature: 0.3 }
    });

    const parsed = extractJsonObject(response.text || '') as Record<string, unknown>;
    const title = cleanText(parsed?.title, 300);
    const excerpt = cleanText(parsed?.excerpt, 1000);
    const content = typeof parsed?.content === 'string' ? parsed.content.trim() : '';
    if (!title || !excerpt || !content) {
      throw new Error('The generated article did not include required text fields.');
    }
    const links = collectGroundingLinks(response);
    if (links.length === 0) {
      throw new Error('Search grounding returned no source URLs. The draft was not created.');
    }

    res.json({
      post: {
        id: `blog-live-${Date.now()}`,
        title,
        category,
        readTime: cleanText(parsed.readTime, 40) || '5 min read',
        date: new Date().toLocaleDateString(language === 'am' ? 'am-ET' : 'en-US', { month: 'long', year: 'numeric' }),
        excerpt,
        content,
        image: getContentImage(typeof parsed.imageCategory === 'string' ? parsed.imageCategory : undefined, `${topic} ${title} ${excerpt}`),
        tags: cleanTags(parsed.tags),
        automated: true,
        published: false,
        grounded: true,
        author: 'AI research draft — review required',
        directLinks: links,
        sources: links.map(link => `${link.title} (${link.url})`)
      },
      grounded: true,
      source: 'gemini-with-search'
    });
  } catch (error) {
    console.error('Grounded blog generation failed:', error);
    if (isQuotaError(error)) {
      res.status(429).json({ error: 'Gemini API quota exceeded. Wait for the quota to reset or check your plan at https://ai.dev/rate-limit, then retry.' });
      return;
    }
    res.status(502).json({ error: error instanceof Error ? error.message : 'Grounded blog generation failed.' });
  }
});

app.post('/api/generate-realtime-case-study', rateLimiter.limit('admin-case', 30, MINUTES_15), requireVerifiedAdmin, (req, res) => {
  const body = req.body ?? {};
  if (body.preset !== 'custom') {
    res.status(422).json({ error: 'Preset case studies are illustrative only. Select Custom and enter documented project facts and source links.' });
    return;
  }

  const projectName = cleanText(body.customProject, 200);
  const client = cleanText(body.customClient, 200);
  const location = cleanText(body.customLocation, 200);
  const pitch = cleanText(body.customPitch, 80);
  const category = cleanText(body.customCategory, 80);
  const dimensions = cleanText(body.customDimensions, 80);
  const challenge = cleanText(body.customChallenge, 4000);
  const solution = cleanText(body.customSolution, 4000);
  const sourceValues = typeof body.customSources === 'string'
    ? body.customSources.split(',').map((value: string) => value.trim()).filter(Boolean).slice(0, 10)
    : [];
  const metricValues = [body.customMetric1, body.customMetric2]
    .filter((value): value is string => typeof value === 'string')
    .map(value => cleanText(value, 200));

  if (!projectName || !client || !location || !pitch || !category || !dimensions || !challenge || !solution || metricValues.length !== 2 || sourceValues.length === 0) {
    res.status(400).json({ error: 'Enter the actual project name, client, location, product, dimensions, challenge, completed work, two measured metrics, and at least one source URL.' });
    return;
  }

  const dimensionMatch = dimensions.match(/(\d+(?:\.\d+)?)\s*(?:m|meters?)?\s*[x×*]\s*(\d+(?:\.\d+)?)\s*(?:m|meters?)?/i);
  const pitchMatch = pitch.match(/\bP\s*(\d+(?:\.\d+)?)/i);
  const width = dimensionMatch ? Number(dimensionMatch[1]) : 0;
  const height = dimensionMatch ? Number(dimensionMatch[2]) : 0;
  const pitchMm = pitchMatch ? Number(pitchMatch[1]) : 0;
  if (!dimensionMatch || width <= 0 || height <= 0 || width > 100 || height > 100 || !Number.isFinite(pitchMm) || pitchMm < 0.5 || pitchMm > 20) {
    res.status(400).json({ error: 'Enter dimensions such as “6.4 m × 3.6 m” and a valid pixel pitch such as “P2.5”.' });
    return;
  }

  const metrics: Array<{ label: string; value: string }> = [];
  for (const value of metricValues) {
    const separator = value.indexOf(':');
    const label = separator > 0 ? value.slice(0, separator).trim() : '';
    const metricValue = separator > 0 ? value.slice(separator + 1).trim() : '';
    if (!label || !metricValue) {
      res.status(400).json({ error: 'Enter each measured metric in “Label: value” format.' });
      return;
    }
    metrics.push({ label, value: metricValue });
  }

  const directLinks: GroundedLink[] = [];
  for (const [index, value] of sourceValues.entries()) {
    let parsedUrl: URL;
    try {
      parsedUrl = new URL(value);
    } catch {
      parsedUrl = new URL('invalid:');
    }
    if (parsedUrl.protocol !== 'https:') {
      res.status(400).json({ error: 'All project evidence links must be valid HTTPS URLs.' });
      return;
    }
    directLinks.push({ title: `Project evidence source ${index + 1}`, url: parsedUrl.toString(), organization: 'Administrator-provided source' });
  }

  const area = width * height;
  const resW = Math.round((width * 1000) / pitchMm);
  const resH = Math.round((height * 1000) / pitchMm);

  res.json({
    caseStudy: {
      id: `case-draft-${Date.now()}`,
      client,
      projectName,
      location,
      category,
      pitch,
      packaging: pitch,
      screenDimensions: dimensions,
      totalArea: `${area.toFixed(2)} m² (calculated from supplied dimensions)`,
      resolution: `Approx. ${resW.toLocaleString()} × ${resH.toLocaleString()} px at ${pitch}`,
      challenge,
      solution,
      metrics,
      technologies: [],
      directLinks,
      image: getContentImage(category, `${projectName} ${challenge} ${solution}`),
      automated: true,
      published: false,
      grounded: false
    },
    grounded: false,
    source: 'administrator-provided-project-record'
  });
});

// Admin command bar: "case study: <notes>" → editor fields drawn only from the notes.
app.post('/api/draft-case-study-from-notes', rateLimiter.limit('admin-case-notes', 30, MINUTES_15), requireVerifiedAdmin, async (req, res) => {
  const notes = cleanText(req.body?.notes, 6001);
  if (notes.length < 15 || notes.length > 6000) {
    res.status(400).json({ error: 'Provide project notes between 15 and 6,000 characters.' });
    return;
  }
  if (!ai) {
    res.status(503).json({ error: 'AI drafting is unavailable because the AI service is not configured. Use “new case study” and fill the form by hand.' });
    return;
  }
  try {
    const { response } = await generateWithFallback(ai, {
      contents: [{ role: 'user', parts: [{ text: caseNotesPrompt(notes) }] }],
      config: { temperature: 0.1, responseMimeType: 'application/json' }
    });
    res.json({ draft: normalizeCaseNotesDraft(extractJsonObject(response.text || ''), notes) });
  } catch (error) {
    console.error('Case-study notes drafting failed:', error);
    if (isQuotaError(error)) {
      res.status(429).json({ error: 'Gemini API quota exceeded. Wait for the quota to reset, then retry.' });
      return;
    }
    res.status(502).json({ error: 'Could not structure these notes. Try again or fill the form by hand.' });
  }
});

// Lets the chat assistant pick up newly published posts and case studies straight away.
app.post('/api/admin/refresh-published', rateLimiter.limit('admin-refresh', 30, MINUTES_15), requireVerifiedAdmin, (_req, res) => {
  publishedContent.invalidate();
  res.json({ ok: true });
});

app.post('/api/sync-realtime-feed', rateLimiter.limit('admin-sync', 10, MINUTES_15), requireVerifiedAdmin, async (req, res) => {
  const language = toLanguage(req.body?.language);
  if (!ai) {
    res.status(503).json({ error: 'Grounded market research is unavailable because the AI search service is not configured.' });
    return;
  }

  try {
    const { response } = await generateWithFallback(ai, {
      contents: [{
        role: 'user',
        parts: [{
          text: `Research current LED display industry topics relevant to customers in Ethiopia. Prepare up to two short, useful draft articles in ${language}. Do not assume Ethiopian law or local market facts unless a source directly confirms them. Only state facts directly supported by retrieved sources and cite every factual claim inline as a markdown link using a retrieved source URL. Do not invent prices, measurements, certifications, company deployments, or product availability. Return only JSON: {"blogs":[{"title":"string","category":"Technical or Industry News or Buyer Guide","readTime":"string","excerpt":"string","content":"Markdown string","tags":["string"],"imageCategory":"worship or outdoor or boardroom or concert or xr or retail or control_room"}]}.`
        }]
      }],
      config: { tools: [{ googleSearch: {} }], temperature: 0.2 }
    });

    const parsed = extractJsonObject(response.text || '') as { blogs?: unknown };
    const references = collectGroundingLinks(response);
    if (!references.length) throw new Error('Search grounding returned no source URLs.');
    if (!Array.isArray(parsed?.blogs) || parsed.blogs.length === 0) {
      throw new Error('The research response did not contain any article drafts.');
    }

    const timestamp = Date.now();
    const date = new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    const blogs = parsed.blogs.slice(0, 2).map((raw: unknown, index: number) => {
      const article = (raw ?? {}) as Record<string, unknown>;
      const title = cleanText(article.title, 300);
      const excerpt = cleanText(article.excerpt, 1000);
      const content = typeof article.content === 'string' ? article.content.trim() : '';
      if (!title || !excerpt || !content) {
        throw new Error('The research response contained an incomplete article draft.');
      }
      return {
        id: `blog-research-draft-${timestamp}-${index}`,
        title,
        category: pickEnum(article.category, ['Technical', 'Industry News', 'Buyer Guide'] as const, 'Technical'),
        readTime: cleanText(article.readTime, 40) || '5 min read',
        date,
        excerpt,
        content,
        image: getContentImage(typeof article.imageCategory === 'string' ? article.imageCategory : undefined, `${title} ${excerpt}`),
        tags: cleanTags(article.tags),
        automated: true,
        published: false,
        grounded: true,
        author: 'AI research draft — review required',
        directLinks: references,
        sources: references.map(link => `${link.title} (${link.url})`)
      };
    });

    res.json({
      success: true,
      timestamp: new Date().toISOString(),
      source: 'gemini-google-search-grounding',
      blogs,
      caseStudies: [],
      message: `Saved ${blogs.length} grounded article draft(s). No case studies were generated without actual project records.`
    });
  } catch (error) {
    console.error('Grounded market research synchronization failed:', error);
    if (isQuotaError(error)) {
      res.status(429).json({ error: 'Gemini API quota exceeded. Wait for the quota to reset, then retry.' });
      return;
    }
    res.status(502).json({ error: error instanceof Error ? error.message : 'Grounded market research failed.' });
  }
});

// ---------------------------------------------------------------------------
// Operational endpoints
// ---------------------------------------------------------------------------

app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    brand: 'DemaQ Digital Solution',
    geminiEnabled: !!ai,
    uptimeSeconds: Math.round(process.uptime())
  });
});

app.all(['/api', '/api/*'], (_req, res) => {
  res.status(404).json({ error: 'API route not found.' });
});

async function mountFrontend() {
  const serveBuiltFrontend = (distPath: string) => {
    // Fingerprinted bundles can be cached forever; everything else is revalidated.
    app.use('/assets', express.static(path.join(distPath, 'assets'), {
      immutable: true,
      maxAge: '1y',
      fallthrough: false,
      index: false
    }));
    app.use(express.static(distPath, {
      index: false,
      // Folders such as /am/products hold a search page; the route handler below sends it.
      redirect: false,
      setHeaders: (res, filePath) => {
        res.setHeader('Cache-Control', filePath.endsWith('.html') ? 'no-cache' : 'public, max-age=3600');
      }
    }));
    app.get('*', (req, res) => {
      // A missing file (e.g. /logo.png) is a real 404, not the SPA shell.
      if (path.extname(req.path) || req.path.split('/').some(part => part.startsWith('.'))) {
        res.status(404).type('text/plain').send('Not found');
        return;
      }
      // The portal and admin open over the page from ?portal=true / ?admin=true: keep those out of search.
      if ('admin' in req.query || 'portal' in req.query) res.setHeader('X-Robots-Tag', 'noindex, nofollow');
      res.setHeader('Cache-Control', 'no-cache');
      const route = parseRoutePath(req.path);
      if (route && route.canonicalPath !== req.path) {
        // /products/ and /en/products are the same page as /products.
        const query = req.originalUrl.indexOf('?');
        res.redirect(301, route.canonicalPath + (query === -1 ? '' : req.originalUrl.slice(query)));
        return;
      }
      if (route) {
        // Each search page (/products, /am/products, ...) has its own built HTML with its title and language.
        const file = route.canonicalPath === '/' ? 'index.html' : path.join(route.canonicalPath.slice(1), 'index.html');
        res.sendFile(path.join(distPath, file));
        return;
      }
      // Any other address shows the page but tells search engines it does not exist.
      res.status(404).setHeader('X-Robots-Tag', 'noindex');
      res.sendFile(path.join(distPath, 'index.html'));
    });
  };

  if (IS_PRODUCTION) {
    const distPath = resolveFromRoot('dist');
    if (!fs.existsSync(path.join(distPath, 'index.html'))) {
      throw new Error(`Production frontend was not found at ${path.join(distPath, 'index.html')}. Run the production build before starting the server.`);
    }
    serveBuiltFrontend(distPath);
    return;
  }

  const { createServer } = await import('vite');
  const vite = await createServer({ server: { middlewareMode: true, hmr: false }, appType: 'spa' });
  app.use(vite.middlewares);
}

function resolvePort(): number {
  const portArgIndex = process.argv.indexOf('--port');
  const candidates = [
    portArgIndex !== -1 ? process.argv[portArgIndex + 1] : undefined,
    process.env.PORT,
    process.env.DEFAULT_APP_PORT
  ];
  for (const value of candidates) {
    const port = value ? Number.parseInt(value, 10) : Number.NaN;
    if (Number.isInteger(port) && port > 0 && port < 65536) return port;
  }
  return 8080;
}

async function startServer() {
  await mountFrontend();
  app.use(jsonErrorHandler);

  const port = resolvePort();
  const server = app.listen(port, '0.0.0.0', () => {
    console.log(`DemaQ LED server listening on http://0.0.0.0:${port} (${IS_PRODUCTION ? 'production' : 'development'}, Gemini ${ai ? `enabled: ${GEMINI_MODEL}${GEMINI_FALLBACK_MODEL ? ` → ${GEMINI_FALLBACK_MODEL}` : ''}` : 'disabled'})`);
  });
  // Keep-alive must outlive the load balancer's idle timeout to avoid sporadic 502s.
  server.keepAliveTimeout = 65_000;
  server.headersTimeout = 66_000;

  server.on('error', (err: NodeJS.ErrnoException) => {
    console.error(err.code === 'EADDRINUSE' ? `Port ${port} is in use.` : 'Server error:', err);
    process.exit(1);
  });

  // Cloud Run sends SIGTERM and allows ~10s for in-flight requests to finish.
  const shutdown = (signal: string) => {
    console.log(`${signal} received; draining connections.`);
    rateLimiter.stop();
    server.close(() => process.exit(0));
    setTimeout(() => process.exit(0), 9_000).unref();
  };
  process.once('SIGTERM', () => shutdown('SIGTERM'));
  process.once('SIGINT', () => shutdown('SIGINT'));
}

startServer().catch((error: unknown) => {
  console.error('Failed to start DemaQ LED server:', error);
  process.exit(1);
});
