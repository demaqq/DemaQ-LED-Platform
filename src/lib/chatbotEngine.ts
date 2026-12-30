import { LED_PLAYERS, playerSummaryEnglish } from '../data/ledPlayers';
import { COMPANY_FACTS, WEBSITE_TOOLS, type PublishedContent } from '../data/siteKnowledge';
import { ledProducts } from '../data/mockData';
import { COLOUR_ENGLISH, LED_MODULES, defaultAvailability, exactPitchMm, isSignModule, moduleColour, pitchCode, recommendPitchClasses, viewingDistanceM } from '../data/ledModules';

export type ChatbotLanguage = 'en' | 'am' | 'om' | 'ti' | 'so';

export interface ChatbotSpecResult {
  width: number;
  height: number;
  area: number;
  pitchMm: number;
  resW: number;
  resH: number;
  totalPixels: number;
}

export interface ChatActionChip {
  label: string;
  actionType: 'prompt' | 'navigate' | 'external';
  target: string;
}

export interface ChatbotResponse {
  reply: string;
  chips: ChatActionChip[];
}

const COPY: Record<ChatbotLanguage, {
  calculation: string;
  dimensionUnits: string;
  pixelEstimate: string;
  manufacturing: string;
  procurement: string;
  installation: string;
  experience: string;
  business: string;
  lifecycle: string;
  power: string;
  pricing: string;
  repair: string;
  outdoor: string;
  camera: string;
  technology: string;
  controllers: string;
  playback: string;
  general: string;
  quoteChip: string;
  calculatorChip: string;
  maintenanceChip: string;
  whatsappChip: string;
  moduleIntro: string;
  viewingRule: string;
  distanceFit: string;
  distanceNone: string;
  tooFine: string;
  inStock: string;
  imported: string;
  guideChip: string;
  playerFit: string;
  signIntro: string;
  signCards: string;
  aboutIntro: string;
  productsIntro: string;
  servicesIntro: string;
  articlesReply: string;
  projectsReply: string;
  publishedArticles: string;
  publishedProjects: string;
  blogChip: string;
  projectsChip: string;
}> = {
  en: {
    calculation: 'Screen area estimate: {width} m × {height} m = {area} m².\n• This is area only. A pixel grid needs the exact pixel pitch, and the finished resolution must fit whole modules/cabinets and controller capacity.\n• Share the pitch or exact product model to estimate the theoretical grid. This is not a quotation or electrical/structural design.',
    dimensionUnits: 'I found dimensions but no unit. Please confirm metres or centimetres; convert other units first, then I can calculate area or resolution.',
    pixelEstimate: 'With the stated P{pitch} pitch, the theoretical grid is about {resW} × {resH} px ({pixels} pixels). The actual wall raster must match whole modules/cabinets and the controller; verify it against the selected model datasheet.',
    manufacturing: 'A typical LED display system combines LED emitters/packages and driver electronics on modules, modules in cabinets, power and receiving electronics, a processor/controller, and control software. Factory steps vary by design and supplier; they may include board assembly or die bonding, cabinet integration, visual/electrical tests, aging, calibration, and packing. To assess quality, request the exact model datasheets, bill of materials, lot traceability, calibration/acceptance records, defect criteria, and warranty terms. Do not assume DemaQ owns or operates a factory.',
    procurement: 'Buy against a written, model-specific scope. Verify exact module/cabinet model, controller compatibility, quantity, batch consistency, stock versus import status, lead time, shipping/tax, spare modules and power/receiving cards, warranty exclusions, and who provides installation and support. Compare equal scopes and total cost of ownership; I cannot verify live stock, pricing, or delivery here.',
    installation: 'Plan in handoffs: survey dimensions, mounting surface, structure/load path, wind exposure, access, ventilation, power and data routes; have qualified professionals approve structural and electrical designs. Then install, map modules/cabinets, configure the processor, calibrate brightness/color, test content and any camera workflow, record acceptance results, and train operators. Never open energized equipment.',
    experience: 'Good viewing experience depends on the audience’s distance, viewing angle and height, ambient light, content, pitch, color uniformity, and brightness. Use readable content and set brightness for the environment without unnecessary glare. Operator experience also matters: simple playback/control, documented presets, training, monitoring, and safe service access. For camera use, test the exact panel with the intended camera and settings; refresh rate alone is not a guarantee.',
    business: 'Start with the use case and how value is created: advertising inventory, venue experience, information, rental/event use, or internal communication. A sales channel may be brand/OEM → importer/distributor → integrator/reseller → buyer/operator, but firms can combine roles. Verify who owns model selection, installation, commissioning, training, warranty, and service. Build a business case from real utilization, audience/revenue assumptions, uptime, equipment/structure, freight/tax, installation, power, content/staff time, service, and spares. Payback is only an estimate when those inputs are supplied.',
    lifecycle: 'A sound project moves through: requirements and site survey → specification and budget → written quote/sales scope → supplier/manufacturing QA → shipping and receiving inspection → structure, power and data readiness → installation → commissioning/calibration → operator training and content handover → preventive maintenance, spares and warranty support → upgrade or responsible end-of-life. A sales channel may include brand/OEM, importer/distributor, integrator/reseller, and buyer/operator; roles can overlap. Keep a named owner, checklist, test record, and sign-off at each handoff.',
    power: 'LED power demand depends on the exact panel model, brightness setting, content, and operating conditions. Please use the manufacturer’s maximum and typical W/m² figures for the chosen product. Feeder, breaker, grounding, and generator sizing should be confirmed by a qualified electrician from the datasheet and site conditions.',
    pricing: 'A reliable quotation needs the screen dimensions, pixel pitch, indoor/outdoor use, processing, structure, delivery, installation, and applicable taxes. I can help prepare the specification, but I cannot verify a live price or promise a response time here. Use the quote form or contact DemaQ for a current offer.',
    repair: 'For safety, switch the display off at its isolator and do not open an energized cabinet or power supply. Internal electrical repairs should be handled by a qualified technician. Share the product model, a photo/video of the fault, and when it started to help with triage.',
    outdoor: 'Outdoor LED specifications depend on viewing distance, sunlight, weather exposure, local rules, structural wind loads, and service access. Confirm brightness, ingress protection, temperature range, and structural requirements from the product datasheet and a qualified site assessment; do not rely on a generic brightness or IP rating.',
    camera: 'Camera performance depends on the panel’s actual refresh/PWM behavior, scan configuration, shutter, frame rate, and brightness. There is no single refresh-rate value that guarantees flicker-free footage. Check the selected panel datasheet and test it with the intended camera and settings.',
    technology: 'SMD describes an LED package; COB and GOB describe different module construction/protection approaches, so they are not directly interchangeable ratings. Compare the specific product datasheets for pixel pitch, brightness, viewing angle, refresh behavior, protection, serviceability, warranty, and power.',
    controllers: 'Common LED control platforms include NovaStar, Colorlight, Huidu and Linsn. Synchronous video processors take live HDMI/DVI/SDI input from a computer, media server or camera; asynchronous players store content and play it on a schedule without a PC. Size the controller from the wall’s total pixel count and the per-port load capacity on its datasheet, keep spare capacity for future expansion, and confirm it is compatible with the receiving cards in the chosen cabinets.',
    playback: 'Content usually reaches an LED wall in one of three ways: a live source (laptop, media server or camera) connected by HDMI/DVI/SDI to a video processor; scheduled playback from an asynchronous player updated by USB, LAN, Wi-Fi or mobile data; or the controller vendor’s cloud/app management. Choose by whether content must be live, who updates it and how often, and what network is available on site. Confirm the exact player supports your file formats, resolution and scheduling needs.',
    general: 'I can guide the LED lifecycle: product and supplier evaluation, procurement/sales scope, site preparation, installation and commissioning, audience/operator experience, service, spares, and upgrades. Share your project stage and goal, venue, dimensions with units, viewing distance, environment, content/camera needs, budget, and timeline. I will separate planning estimates from verified product specifications.',
    quoteChip: 'Request a quote',
    calculatorChip: 'Open wall calculator',
    maintenanceChip: 'Open maintenance',
    whatsappChip: 'WhatsApp DemaQ',
    moduleIntro: 'Our {pitch} modules (typical values; the quoted datasheet is final):',
    viewingRule: 'Closest comfortable viewing ≈ {min} m; smooth from ≈ {comfortable} m.',
    distanceFit: 'For viewers from about {distance} m, these pitches fit: {pitches}. A finer pitch looks sharper but costs more.',
    distanceNone: 'No pitch in our P1.2 – P10 range is a natural fit for {distance} m. Share the venue details and we will advise.',
    tooFine: 'We supply P1.2 to P10. Pitches finer than P1.2 are not offered; P1.2 COB is our finest option.',
    inStock: 'usually in stock in Addis',
    imported: 'imported to order, 14–21 days',
    guideChip: 'Open the Module Guide',
    playerFit: 'Player sizing for {px} pixels: {summary}. We confirm the final port map.',
    signIntro: 'P10 sign modules (320 × 160 mm, 32 × 16 px, 1/4 scan; typical values):',
    signCards: 'Single/dual-colour signs run on a Huidu sign card ({mono}); full-colour signs and small screens on a compact card ({full}). Send the sign size and we size the card.',
    aboutIntro: 'DemaQ Digital Solution supplies, imports, configures, installs and services LED displays across Ethiopia, from Bole, Addis Ababa.\n• Phone/WhatsApp: {phone}\n• Email: {email}\n• Telegram: {telegram}',
    productsIntro: 'Our LED product series (typical values; live stock is in the Module Guide):',
    servicesIntro: 'What you can do on this website:',
    articlesReply: 'Reviewed technical guides are in the Blog section; verified project case studies appear under Case Studies once confirmed.',
    projectsReply: 'We publish case studies only after project details and photo permission are verified. Until then the site shows labelled design concepts only. Ask us on WhatsApp for references in your sector.',
    publishedArticles: 'Latest articles:',
    publishedProjects: 'Verified projects:',
    blogChip: 'Open the Blog',
    projectsChip: 'Case Studies'
  },
  am: {
    calculation: 'የስክሪኑ ስፋት ግምት፦ {width} ሜ × {height} ሜ = {area} ሜ²።\n• ይህ የስፋት ስሌት ብቻ ነው። የፒክስል ፍርግርግ ለማስላት ትክክለኛው ፒክስል ፒች ያስፈልጋል፤ የመጨረሻው ጥራትም ከሞጁል/ካቢኔት ብዛትና ከቆጣጠሪው ጋር መጣጣም አለበት።\n• የፒክስል ፒችን ወይም የምርት ሞዴሉን ያጋሩ። ይህ ግምት ነው፤ የዋጋ ጥቅስ ወይም የኤሌክትሪክ/መዋቅር ዲዛይን አይደለም።',
    dimensionUnits: 'መጠኑን አይቻለሁ፣ ግን አሃድ የለውም። ሜትር ወይም ሴንቲሜትር መሆኑን ያረጋግጡ፤ ሌላ አሃድ ከሆነ መጀመሪያ ይቀይሩት።',
    pixelEstimate: 'በተጠቀሰው P{pitch} ፒች የቲዎሪ ፍርግርጉ ወደ {resW} × {resH} px ({pixels} ፒክስሎች) ነው። ትክክለኛው የግድግዳ ጥራት ከሞጁል/ካቢኔት አቀማመጥና ከቆጣጠሪ አቅም ጋር ይረጋገጥ።',
    manufacturing: 'የ LED ስክሪን ስርዓት በአጠቃላይ የ LED ክፍሎችንና የድራይቨር ኤሌክትሮኒክስን በሞጁል፣ ሞጁሎችን በካቢኔት፣ የኃይል/መቀበያ ካርዶችን፣ ፕሮሰሰርንና የመቆጣጠሪያ ሶፍትዌርን ያካትታል። የፋብሪካ ሂደት እንደ ዲዛይኑና አቅራቢው ይለያያል። ለጥራት ማረጋገጫ ትክክለኛ የሞዴል ዳታሺት፣ BOM፣ የሎት መከታተያ፣ የፈተና/ካሊብሬሽን መዝገብ፣ የጉድለት መስፈርትና የዋስትና ውል ይጠይቁ። DemaQ ፋብሪካ እንዳለው አትገምቱ።',
    procurement: 'በጽሑፍ የተዘጋጀ የትክክለኛ ሞዴል ወሰን መሠረት ይግዙ። ሞዴል፣ የቆጣጠሪ ተስማሚነት፣ ብዛት፣ የሎት ተመሳሳይነት፣ በክምችት ወይም በማስመጣት መሆኑን፣ የማድረሻ ጊዜ፣ መጓጓዣ/ታክስ፣ ትርፍ ሞጁሎችና ካርዶች፣ ዋስትናና የአገልግሎት ኃላፊነት ያረጋግጡ። የአሁኑን ክምችት፣ ዋጋ ወይም ማድረሻ እዚህ ማረጋገጥ አልችልም።',
    installation: 'ተከላን በደረጃዎች ያቅዱ፦ የቦታ መጠን፣ መዋቅርና ጭነት፣ ንፋስ፣ የአገልግሎት መዳረሻ፣ አየር ዝውውር፣ የኃይልና ዳታ መንገዶች ይፈትሹ። የመዋቅርና ኤሌክትሪክ ዲዛይን በባለሙያ ይጽደቅ። ከዚያ ሞጁሎችን ያዋቅሩ፣ ፕሮሰሰሩን ያዘጋጁ፣ ቀለም/ብሩህነትን ካሊብሬት ያድርጉ፣ ይዘትን ይፈትኑ፣ ውጤቱን ይመዝግቡና ኦፕሬተሮችን ያስለጥኑ።',
    experience: 'የተመልካች ተሞክሮ በርቀት፣ በማየት አንግል/ቁመት፣ በዙሪያ ብርሃን፣ በይዘት፣ በፒክስል ፒች፣ በቀለም ተመሳሳይነትና በብሩህነት ይወሰናል። ለማንበብ ቀላል ይዘት ይጠቀሙና ከመጠን በላይ የሚያበራ ብርሃንን ያስወግዱ። ለካሜራ በትክክለኛው ፓነልና በታሰበው ካሜራ ይፈትኑ፤ refresh ቁጥር ብቻውን ውጤት አያረጋግጥም።',
    business: 'ከአጠቃቀሙና እሴት ከሚፈጥርበት መንገድ ይጀምሩ፦ ማስታወቂያ፣ የቦታ ተሞክሮ፣ መረጃ፣ ኪራይ/ዝግጅት ወይም የውስጥ ግንኙነት። የንግድ ግምት በእውነተኛ አጠቃቀም፣ ታዳሚ/ገቢ፣ የሥራ ጊዜ፣ መሣሪያና መዋቅር፣ ማጓጓዣ/ታክስ፣ ተከላ፣ ኃይል፣ ይዘት፣ ሰራተኛና ጥገና መረጃ ላይ ይመስረት። ROI የሚሆነው ከተጠቀሱ ግምቶች ብቻ ነው።',
    lifecycle: 'ፕሮጀክቱን በዚህ ቅደም ተከተል ያስኬዱ፦ ፍላጎትና የቦታ ግምገማ → ዝርዝርና በጀት → አቅራቢ/የፋብሪካ ጥራት ማረጋገጫ → መላኪያና መቀበያ ፍተሻ → መዋቅር፣ ኃይልና ዳታ → ተከላ → ማስነሳት/ካሊብሬሽን → ስልጠናና የይዘት ርክክብ → መከላከያዊ ጥገና፣ ትርፍ እቃና ዋስትና → ማሻሻያ ወይም መዝጋት። በእያንዳንዱ ርክክብ ኃላፊ፣ ዝርዝር ማረጋገጫና ፊርማ ይኑር።',
    power: 'የ LED ስክሪን የኤሌክትሪክ ፍጆታ በትክክለኛው የፓነል ሞዴል፣ ብሩህነት፣ ይዘትና የሥራ ሁኔታ ይለያያል። ለተመረጠው ምርት የአምራች ከፍተኛና መደበኛ W/m² መረጃ ይጠቀሙ። የኤሌክትሪክ መስመር፣ ብሬከር፣ መሬት ማገናኘትና ጀነሬተር መጠን በባለሙያ ኤሌክትሪሻን መረጋገጥ አለበት።',
    pricing: 'ትክክለኛ ዋጋ ለማዘጋጀት የስክሪን ስፋት፣ ፒክስል ፒች፣ የቤት ውስጥ/ውጭ አጠቃቀም፣ ፕሮሰሲንግ፣ መዋቅር፣ ማጓጓዣ፣ ተከላና ታክስ ያስፈልጋሉ። የዋጋ ጥቅስ ለማዘጋጀት መርዳት እችላለሁ፤ ነገር ግን የአሁኑን ዋጋ ወይም የምላሽ ጊዜ እዚህ ማረጋገጥ አልችልም። የዋጋ ጥያቄ ቅጹን ይጠቀሙ ወይም DemaQን ያግኙ።',
    repair: 'ለደህንነት ስክሪኑን ከዋናው መቆጣጠሪያ ያጥፉ፤ ኃይል ያለውን ካቢኔት ወይም ፓወር ሰፕላይ አይክፈቱ። የውስጥ ኤሌክትሪክ ጥገና ብቃት ባለው ቴክኒሻን መከናወን አለበት። ለመጀመሪያ ምርመራ የምርት ሞዴሉን፣ የችግሩን ፎቶ/ቪዲዮና መቼ እንደጀመረ ያጋሩ።',
    outdoor: 'የውጭ ስክሪን መስፈርቶች በእይታ ርቀት፣ በፀሐይ ብርሃን፣ በአየር ሁኔታ፣ በአካባቢው ደንብ፣ በንፋስ ጫናና በጥገና መዳረሻ ይወሰናሉ። ብሩህነት፣ የመግቢያ መከላከያ፣ የሙቀት ክልልና መዋቅሩ በምርት ሰነድና በባለሙያ የቦታ ግምገማ ይረጋገጡ።',
    camera: 'የካሜራ ውጤት በፓነሉ ትክክለኛ የሪፍሬሽ/PWM ባህሪ፣ የስካን አቀማመጥ፣ የካሜራ ሹተር፣ ፍሬም ሬትና ብሩህነት ይወሰናል። ቪዲዮ ሳይንበራበር እንዲቀረጽ የሚያረጋግጥ አንድ የሪፍሬሽ ቁጥር የለም። የምርቱን ሰነድ ይመልከቱና በታሰበው ካሜራ ይፈትኑ።',
    technology: 'SMD የ LED ፓኬጅ አይነትን ይገልጻል፤ COB እና GOB ደግሞ የሞጁል ግንባታ/ጥበቃ አቀራረቦች ናቸው፣ ስለዚህ በቀጥታ የሚነጻጸሩ ደረጃዎች አይደሉም። ትክክለኛ የምርት ሰነድ ላይ ፒች፣ ብሩህነት፣ የእይታ አንግል፣ ሪፍሬሽ፣ ጥበቃ፣ ጥገና ቀላልነት፣ ዋስትናና ኃይል ያነጻጽሩ።',
    controllers: 'የተለመዱ የ LED መቆጣጠሪያ ስርዓቶች NovaStar፣ Colorlight፣ Huidu እና Linsn ናቸው። ሲንክሮናስ ቪዲዮ ፕሮሰሰሮች ከኮምፒውተር፣ ሚዲያ ሰርቨር ወይም ካሜራ የቀጥታ HDMI/DVI/SDI ግብዓት ይቀበላሉ፤ አሲንክሮናስ ማጫወቻዎች ደግሞ ይዘትን አስቀምጠው ያለ ኮምፒውተር በፕሮግራም ያጫውታሉ። ቆጣጠሪውን በግድግዳው አጠቃላይ የፒክስል ብዛትና በዳታሺቱ ላይ ባለው የእያንዳንዱ ፖርት አቅም ይምረጡ፣ ለወደፊት ማስፋፊያ ትርፍ አቅም ይተዉ፣ እንዲሁም ከካቢኔቶቹ መቀበያ ካርዶች ጋር መስማማቱን ያረጋግጡ።',
    playback: 'ይዘት ወደ LED ስክሪን በአብዛኛው በሦስት መንገዶች ይደርሳል፦ የቀጥታ ምንጭ (ላፕቶፕ፣ ሚዲያ ሰርቨር ወይም ካሜራ) በ HDMI/DVI/SDI ወደ ቪዲዮ ፕሮሰሰር፤ በ USB፣ LAN፣ Wi-Fi ወይም የሞባይል ዳታ የሚዘመን አሲንክሮናስ ማጫወቻ በፕሮግራም፤ ወይም የቆጣጠሪው አምራች የክላውድ/አፕ አስተዳደር። ምርጫው ይዘቱ ቀጥታ መሆን አለበት ወይ፣ ማን እና በምን ያህል ጊዜ እንደሚያዘምነው እና በቦታው ያለው ኔትወርክ ላይ ይወሰናል። የተመረጠው ማጫወቻ የፋይል አይነቶችን፣ ጥራትንና የፕሮግራም ፍላጎትዎን እንደሚደግፍ ያረጋግጡ።',
    general: 'ከምርትና አቅራቢ ምርጫ እስከ ግዢ፣ የቦታ ዝግጅት፣ ተከላ/ማስነሳት፣ የተመልካችና ኦፕሬተር ተሞክሮ፣ ጥገናና ትርፍ እቃ መርዳት እችላለሁ። የፕሮጀክት ደረጃዎንና ግብዎን፣ ቦታ፣ መጠንና አሃድ፣ የእይታ ርቀት፣ ውስጥ/ውጭ አጠቃቀምና የካሜራ ፍላጎት ይንገሩ። ግምትን ከተረጋገጠ የምርት መረጃ እለያለሁ።',
    quoteChip: 'የዋጋ ጥያቄ ይላኩ',
    calculatorChip: 'የስክሪን ማስያ',
    maintenanceChip: 'የጥገና ገጽ',
    whatsappChip: 'DemaQ WhatsApp',
    moduleIntro: 'የእኛ {pitch} ሞጁሎች (የተለመዱ እሴቶች፤ የመጨረሻው በዋጋ ማቅረቢያው ዝርዝር ይረጋገጣል)፡',
    viewingRule: 'ምቹ የቅርብ እይታ ≈ {min} ሜ፤ ለስላሳ እይታ ከ ≈ {comfortable} ሜ።',
    distanceFit: 'ከ{distance} ሜ ገደማ ለሚመለከቱ የሚስማሙ ፒቾች፡ {pitches}። ትንሹ ፒች የበለጠ ጥርት ያለ ቢሆንም ዋጋው ከፍ ይላል።',
    distanceNone: 'በP1.2 – P10 ክልላችን ውስጥ ለ{distance} ሜ በቀጥታ የሚስማማ ፒች የለም። የቦታውን ዝርዝር ያጋሩን፤ እንመክራለን።',
    tooFine: 'የምናቀርበው ከP1.2 እስከ P10 ነው። ከP1.2 ያነሰ ፒች አናቀርብም፤ P1.2 COB በጣም ትንሹ አማራጫችን ነው።',
    inStock: 'ብዙ ጊዜ አዲስ አበባ በክምችት',
    imported: 'በትዕዛዝ የሚመጣ፣ 14–21 ቀናት',
    guideChip: 'የሞጁል መመሪያን ክፈት',
    playerFit: 'ለ{px} ፒክስሎች የማጫወቻ ምርጫ፡ {summary}። የመጨረሻውን የፖርት ካርታ እናረጋግጣለን።',
    signIntro: 'P10 የሰሌዳ ሞጁሎች (320 × 160 mm፣ 32 × 16 px፣ 1/4 scan፤ የተለመዱ እሴቶች)፡',
    signCards: 'ባለ አንድ/ሁለት ቀለም ሰሌዳዎች በHuidu የሰሌዳ ካርድ ({mono}) ይሠራሉ፤ ሙሉ ቀለም ሰሌዳዎች እና ትናንሽ ስክሪኖች በትንሽ ካርድ ({full})። የሰሌዳውን መጠን ይላኩልን፣ ካርዱን እንመርጣለን።',
    aboutIntro: 'DemaQ Digital Solution ከቦሌ፣ አዲስ አበባ በመላው ኢትዮጵያ የLED ማሳያዎችን ያቀርባል፣ ያስመጣል፣ ያዋቅራል፣ ይተክላል እና ይጠግናል።\n• ስልክ/WhatsApp፡ {phone}\n• ኢሜይል፡ {email}\n• Telegram፡ {telegram}',
    productsIntro: 'የLED ምርት ተከታታዮቻችን (የተለመዱ እሴቶች፤ ወቅታዊ ክምችት በሞጁል መመሪያው ላይ አለ)፡',
    servicesIntro: 'በዚህ ድረ-ገጽ ላይ የሚገኙ መሣሪያዎች፡',
    articlesReply: 'የተገመገሙ ቴክኒካዊ መመሪያዎች በብሎግ ክፍል ይገኛሉ፤ የተረጋገጡ የፕሮጀክት ጥናቶች ሲረጋገጡ በፕሮጀክት ጥናቶች ክፍል ይታያሉ።',
    projectsReply: 'የፕሮጀክት ጥናቶችን የምናትመው የፕሮጀክቱ ዝርዝርና የፎቶ ፈቃድ ከተረጋገጠ በኋላ ብቻ ነው። እስከዚያው ድረ-ገጹ ምልክት የተደረገባቸው የዲዛይን ሐሳቦችን ብቻ ያሳያል። ለዘርፍዎ ማጣቀሻ በWhatsApp ይጠይቁን።',
    publishedArticles: 'የቅርብ ጊዜ ጽሑፎች፡',
    publishedProjects: 'የተረጋገጡ ፕሮጀክቶች፡',
    blogChip: 'ብሎጉን ክፈት',
    projectsChip: 'የፕሮጀክት ጥናቶች'
  },
  om: {
    calculation: 'Tilmaama bal’ina iskiriinii: {width} m × {height} m = {area} m².\n• Kun bal’ina qofa. Grid pikselii shallaguuf pixel pitch sirrii barbaachisa; qulqullinni xumuraa baay’ina moojuulii/kaabineetii guutuu fi dandeettii controller waliin wal simuu qaba.\n• Pixel pitch ykn moodeela oomishaa ergaa. Kun tilmaama qofa; gatii ykn dizaayinii elektirikii/caasaa miti.',
    dimensionUnits: 'Safara argadheera, garuu unit hin jiru. Meetira ykn sentimeetira ta’uu isaa mirkaneessaa; unit biraa yoo ta’e dura jijjiiraa.',
    pixelEstimate: 'Pixel pitch P{pitch} kennameen grid tilmaamaa {resW} × {resH} px ({pixels} pixels) dha. Qulqullina dhugaa moojulii/kaabineetii guutuu fi controller irratti hundaa’a; datasheet moodeela filatameen mirkaneessaa.',
    manufacturing: 'Sirni LED yeroo baay’ee LED emitters fi electronics draayivaraa moojuulii irratti, moojuulota kaabineetii keessatti, power fi receiving cards, processor fi software to’annoo of keessatti qaba. Hojii warshaa akka dizaayinii fi dhiyeessaatti garaagara; assembly board, die bonding, qorannoo, aging, calibration fi packing dabalachuu danda’a. Oomisha mirkaneessuuf datasheet moodeela sirrii, BOM, lot traceability, galmee qorannoo/calibration, ulaagaalee hanqinaa fi haala wabii gaafadhaa. DemaQ warshaa qaba jettanii hin tilmaaminaa.',
    procurement: 'Waliigaltee barreeffamaa kan moodeela sirrii irratti hundaa’e fayyadamaa. Moodeela, walsimannaa controller, baay’ina, batch wal fakkaachuu, kuusaa ykn import, yeroo geejjibaa, gibira, spare modules/cards, wabii fi eenyutu installation/support kenna mirkaneessaa. Scope walqixa fi baasii waliigalaa walbira qabaa. Gatii, kuusaa ykn yeroo geejjibaa yeroo ammaa asitti mirkaneessuu hin danda’u.',
    installation: 'Installation dura safara bakka, caasaa fi load path, bubbee, tajaajilaaf qaqqabummaa, ventilation, power fi data routes sakatta’aa. Dizaayinii caasaa fi elektirikii ogeessota gahumsa qaban mirkaneessuu qabu. Sana booda moojuulota qindeessaa, processor setup godhaa, halluu/ifa calibration godhaa, content fi camera workflow qoradhaa, bu’aa galmeessaa, operator leenjisaa. Meeshaa elektirikii qabu hin banu.',
    experience: 'Muuxannoon daawwataa fageenya, viewing angle/height, ifa naannoo, content, pixel pitch, walqixxummaa halluu fi brightness irratti hundaa’a. Content dubbisuuf salphaa filadhaa; ifa garmalee nama jaamsu irraa fagaadhaa. Muuxannoon operatoris barbaachisa: control salphaa, presets galmaa’an, leenjii, monitoring fi tajaajilaaf qaqqabummaa nageenya qabu. Kaameraaf panel fi settings dhugaa yaadameen qoradhaa; refresh rate qofti hin mirkaneessu.',
    business: 'Faayidaa fi itti fayyadama irraa jalqabaa: beeksisa, muuxannoo bakka, odeeffannoo, rental/event ykn qunnamtii keessaa. Business case dhugaa irratti ijaaraa: utilization, audience/revenue, uptime, meeshaa fi caasaa, geejjiba/gibira, installation, humna, content, yeroo hojjetaa, suphaa fi spare parts. ROI shallaguuf assumptions dhugaa barbaachisa; yoo hin jirre tilmaama hin uumin.',
    lifecycle: 'Tartiiba hojii: requirements fi site survey → specification fi budget → supplier/factory QA → shipping fi receiving inspection → caasaa, power/data qopheessuu → installation → commissioning/calibration → leenjii fi content handover → preventive maintenance, spares fi warranty support → upgrade ykn end-of-life. Handoff hundaaf itti gaafatamaa, checklist, galmee test fi mallattoo fudhannaa qabaadhaa.',
    power: 'Fayyadamni humna LED moodeela paanaalii, ifa, qabiyyee fi haala hojii irratti hundaa’a. Oomisha filatameef lakkoofsa W/m² olaanaa fi idilee kan oomishtuu irraa fudhadhaa. Fidirii, breaker, grounding fi generator ogeessa elektirikii gahumsa qabuun datasheet fi haala bakkaatiin mirkanaa’uu qabu.',
    pricing: 'Gatii sirrii qopheessuuf safara iskiriinii, pixel pitch, itti fayyadama keessaa/alatti, processing, caasaa, geejjiba, dhaabuu fi gibira barbaachisa. Qophii ispeksii irratti nan gargaara; garuu gatii yeroo ammaa ykn yeroo deebii waadaa galuu hin danda’u. Unka quotation fayyadamaa ykn DemaQ qunnamaa.',
    repair: 'Nageenyaaf, iskiriinii isolator irraa dhaamsaa; kaabineetii ykn power supply humni keessa jiru hin baninaa. Suphaan elektirikii keessaa ogeessa gahumsa qabuun hojjetamuu qaba. Gargaarsa jalqabaaf moodeela oomishaa, suuraa/viidiyoo rakkoo fi yeroo itti jalqabe ergaa.',
    outdoor: 'Ispeksiin LED alaa fageenya ilaalchaa, aduu, haala qilleensaa, seera naannoo, dhiibbaa bubbee fi karaa suphaa irratti hundaa’a. Ifa, eegumsa bishaanii/biyyoo, daangaa ho’aa fi caasaa datasheet fi sakatta’a bakkaatiin mirkaneessaa.',
    camera: 'Bu’aan kaameraa amala refresh/PWM paanaalii, scan configuration, shutter, frame rate fi ifa irratti hundaa’a. Lakkoofsi refresh tokko viidiyoon flicker-free akka ta’u hin mirkaneessu. Datasheet oomishaa ilaalaa; kaameraa fi qindaa’ina yaadameen qoradhaa.',
    technology: 'SMD gosa LED package ibsa; COB fi GOB ammoo mala ijaarsa/eegumsa moojulii adda addaa ibsu, kanaaf sadarkaa wal bira qabaman miti. Datasheet oomishaa irratti pixel pitch, ifa, viewing angle, refresh, eegumsa, suphamuu, wabii fi humna wal bira qabaa.',
    controllers: 'Sirnoota to’annoo LED beekamoo keessaa NovaStar, Colorlight, Huidu fi Linsn ni argamu. Video processor synchronous ta’an galtee HDMI/DVI/SDI kallattii kompiitara, media server ykn kaameraa irraa fudhatu; player asynchronous ammoo qabiyyee kuusanii PC malee sagantaan taphachiisu. Controller lakkoofsa pikselii waliigalaa iskiriinii fi dandeettii port tokkoo datasheet irratti argamuun filadhaa, babal’ina gara fuulduraatiif dandeettii dabalataa dhiisaa, receiving cards kaabineetii filatame waliin walsimuu isaa mirkaneessaa.',
    playback: 'Qabiyyeen iskiriinii LED irra karaa sadiin ga’a: madda kallattii (laptop, media server ykn kaameraa) HDMI/DVI/SDI dhaan gara video processor; player asynchronous USB, LAN, Wi-Fi ykn data mobaayilaan haaromfamu sagantaan; ykn bulchiinsa cloud/app kan dhiyeessaa controller. Filannoon qabiyyeen kallattii ta’uu qabaa, eenyu fi hammam yeroo haaromsa, akkasumas networkii bakka sanatti jiru irratti hundaa’a. Player filatame gosa faayilii, qulqullina fi sagantaa barbaaddan akka deeggaru mirkaneessaa.',
    general: 'Filannoo oomishaa fi dhiyeessaa irraa kaasee hanga bittaa, qophii bakka, installation/commissioning, muuxannoo daawwataa fi operator, suphaa fi spare parts nan gargaara. Sadarkaa pirojektii fi kaayyoo, bakka, safara fi unit, fageenya ilaalchaa, keessaa/alatti fi fedhii kaameraa ibsaa. Tilmaama fi odeeffannoo oomishaa mirkanaa’e adda nan baasa.',
    quoteChip: 'Gatii gaafadhaa',
    calculatorChip: 'Shallaggii iskiriinii',
    maintenanceChip: 'Suphaa bani',
    whatsappChip: 'WhatsApp DemaQ',
    moduleIntro: 'Moojuulota {pitch} keenya (gatii idilee; ibsi gatii waliin kennamu isa dhumaati):',
    viewingRule: 'Daawwannaa dhiyoo mijataa ≈ m {min}; daawwannaa miidhagaa ≈ m {comfortable} irraa.',
    distanceFit: 'Daawwattoota m {distance} irraa ilaalaniif pitch armaan gadii ni ta’u: {pitches}. Pitch xiqqaan ifa caalaa qaba garuu gatiin isaa ol ka’a.',
    distanceNone: 'Daangaa keenya P1.2 – P10 keessatti pitch m {distance}f kallattiin ta’u hin jiru. Odeeffannoo bakkichaa nuuf qoodaa; ni gorsina.',
    tooFine: 'Nuti P1.2 hanga P10 dhiyeessina. Pitch P1.2 gadii hin dhiyeessinu; P1.2 COB filannoo keenya isa xiqqaadha.',
    inStock: 'yeroo baay’ee Finfinnee kuusaa keessa jira',
    imported: 'ajajaan gala, guyyoota 14–21',
    guideChip: 'Qajeelfama Moojuulii bani',
    playerFit: 'Filannoo taphachiisaa pixels {px}f: {summary}. Kaartaa poortii dhumaa ni mirkaneessina.',
    signIntro: 'Moojuulota beeksisaa P10 (320 × 160 mm, 32 × 16 px, 1/4 scan; gatii idilee):',
    signCards: 'Beeksisni halluu tokko/lama kaardii beeksisaa Huidu ({mono})n hojjeta; beeksisni halluu guutuu fi iskiriinonni xixiqqaan kaardii xiqqaa ({full})n. Hamma beeksisaa nuuf ergaa, kaardii ni filanna.',
    aboutIntro: 'DemaQ Digital Solution Boolee, Finfinnee irraa Itoophiyaa guutuutti agarsiistota LED ni dhiyeessa, ni galcha, ni qindeessa, ni dhaaba, ni suphas.\n• Bilbila/WhatsApp: {phone}\n• Imeelii: {email}\n• Telegram: {telegram}',
    productsIntro: 'Tarree oomishaalee LED keenyaa (gatii idilee; kuusaan yeroo ammaa Qajeelfama Moojuulii irratti argama):',
    servicesIntro: 'Meeshaalee marsariitii kana irratti argaman:',
    articlesReply: 'Qajeelfamni teknikaa gamaaggamame kutaa Bloogii keessa jira; qorannoon piroojektii mirkanaa’e yeroo mirkanaa’u kutaa Qorannoo Piroojektii keessatti mul’ata.',
    projectsReply: 'Qorannoo piroojektii kan maxxansinu erga bal’inni piroojektii fi hayyamni suuraa mirkanaa’ee booda qofa. Hamma sanaatti marsariitiin yaada dizaayinii mallattoo qabu qofa agarsiisa. Wabii damee keessaniif WhatsAppn nu gaafadhaa.',
    publishedArticles: 'Barreeffamoota haaraa:',
    publishedProjects: 'Piroojektoota mirkanaa’an:',
    blogChip: 'Bloogii bani',
    projectsChip: 'Qorannoo piroojektii'
  },
  ti: {
    calculation: 'ግምት ስፍሓት ስክሪን፦ {width} ሜ × {height} ሜ = {area} ሜ²።\n• እዚ ስፍሓት ጥራይ እዩ። ፒክስል ግሪድ ንምስላ ትኽክለኛ ፒክስል ፒች የድሊ፤ ናይ መወዳእታ ጥራይ ምስ ምሉእ ሞጁላት/ካቢኔታትን ዓቕሚ ኮንትሮለርን ክሰማማዕ ኣለዎ።\n• ፒች ወይ ሞዴል ፍርያት ስደዱ። እዚ ግምት እዩ፤ ዋጋ ወይ ኤሌክትሪካዊ/መዋቕራዊ ዲዛይን ኣይኮነን።',
    dimensionUnits: 'መጠን ሰዲድኩም፣ ግን ኣሃድ የለን። ሜትር ወይ ሰንቲሜትር ምዃኑ ኣረጋግጹ፤ ካልእ ኣሃድ እንተኾይኑ ቅድሚ ምስላ ቀይርዎ።',
    pixelEstimate: 'ብዝተገልጸ P{pitch} ፒች፣ ናይ ቲዎሪ ግሪድ {resW} × {resH} px ({pixels} ፒክስላት) እዩ። ናይ ሓቂ ጥራይ ምስ ሞጁላት/ካቢኔታትን ኮንትሮለርን ኣረጋግጹ።',
    manufacturing: 'ልሙድ ስርዓት LED ኣብ ሞጁል ዝተገጠሙ ኤሚተራትን ድራይቨር ኤሌክትሮኒክስን፣ ሞጁላት ኣብ ካቢኔት፣ ናይ ሓይሊን መቐበሊን ካርድታት፣ ፕሮሰሰርን ሶፍትዌር መቆጻጸሪን የጠቓልል። ሂደት ፋብሪካ ከከም ዲዛይንን ኣቕራቢን ይፈላለ። ንጥራይ ትኽክለኛ ዳታሺት፣ BOM፣ መከታተሊ ሎት፣ መዝገብ ፈተና/ካሊብሬሽን፣ መስፈርቲ ጉድለትን ውል ዋስትናን ሕተቱ። DemaQ ፋብሪካ ኣለዎ ኢልኩም ኣይትገምቱ።',
    procurement: 'ብጽሑፍ ዝተገልጸ ትኽክለኛ ሞዴል ውዕል ተጠቐሙ። ሞዴል፣ ምስ ኮንትሮለር ምስምማዕ፣ ብዝሒ፣ ሓደ ሎት ምዃኑ፣ ክምችት ወይ ምእታው፣ ግዜ መብጽሒ፣ መጓዓዝያ/ታክስ፣ ተወሳኺ ሞጁላት/ካርድታት፣ ዋስትናን ሓላፍነት ድጋፍን ኣረጋግጹ። ሕጂ ዘሎ ዋጋ ወይ ክምችት ኣይረጋግጽን።',
    installation: 'ቅድሚ ተኸላ ስፍሓት ቦታ፣ መዋቕርን ጽዕነትን፣ ንፋስ፣ መዳረሻ ጽገና፣ ኣየር ዝውውር፣ መስመር ሓይልን ዳታን መርምሩ። ዲዛይን መዋቕርን ኤሌክትሪክን ብብቑዕ ሰብ ክጸድቕ ኣለዎ። ድሕሪኡ ሞጁላት ኣዋድዱ፣ ፕሮሰሰር ኣዳልዉ፣ ቀለም/ብርሃን ካሊብሬት ግበሩ፣ ትሕዝቶ ፈትኑ፣ ውጽኢት መዝግቡን ኦፕሬተራት ኣሰልጥኑን።',
    experience: 'ተሞክሮ ተመልከቲ ብርሕቀት፣ ኩርናዕ/ቁመት ምርኣይ፣ ከባቢያዊ ብርሃን፣ ትሕዝቶ፣ ፒክስል ፒች፣ ምዕሩይነት ቀለምን ብርሃንን ይውሰን። ንምንባብ ቀሊል ትሕዝቶ ተጠቐሙ፤ ካብ ዘይድሊ ምድራቕ ብርሃን ተቖጠቡ። ኦፕሬተራት ቀሊል መቆጻጸሪ፣ ስልጠናን ውሑስ መዳረሻ ጽገናን የድልዮም። ንካሜራ እቲ ትኽክለኛ ፓነልን ቅጥዕታትን ፈትኑ፤ refresh ብዝሒ ጥራይ ኣየረጋግጽን።',
    business: 'ብኣጠቓቕማን ዝፈጥሮ እሴትን ጀምሩ፦ ማስታወቂያ፣ ተሞክሮ ቦታ፣ ሓበሬታ፣ ኪራይ/ኣጋጣሚ ወይ ውሽጣዊ ርክብ። ውጥን ንግዲ ብሓቀኛ ኣጠቓቕማ፣ ተመልከቲ/ኣታዊ፣ uptime፣ መሳርሒን መዋቕርን፣ መጓዓዝያ/ታክስ፣ ተኸላ፣ ሓይሊ፣ ትሕዝቶ፣ ሰራሕተኛን ጽገናን ሓበሬታ ይምርኮስ። ROI ብዝተዋህበ ግምት ጥራይ እዩ።',
    lifecycle: 'መስርሕ ፕሮጀክት፦ ድሌትን ገምጋም ቦታን → ዝርዝርን በጀትን → ኣቕራቢ/ጥራይ ፋብሪካ → ምልኣኽን ምቕባል ምርመራን → መዋቕር፣ ሓይሊን ዳታን → ተኸላ → ምእንታን ምስራሕ/ካሊብሬሽን → ስልጠናን ርክክብ ትሕዝቶን → ጽገና፣ ተወሳኺ ኣቑሑን ዋስትናን → ምምሕያሽ ወይ ምዝጋት። ኣብ ነፍሲ ወከፍ ርክክብ ሓላፊ፣ መርጋገጺ ዝርዝር፣ መዝገብ ፈተናን ምስክርነትን ኣቐምጡ።',
    power: 'ናይ LED ስክሪን ሓይሊ ኣብ ሞዴል ፓነል፣ ብርሃን፣ ትሕዝቶን ኩነታት ስራሕን ይምርኮስ። ናይ ኣፍራዪ ከፍተኛን ልሙድን W/m² ዳታ ተጠቐሙ። ናይ ኤሌክትሪክ መስመር፣ breaker፣ groundingን generatorን ብብቑዕ ኤሌክትሪሻን ክረጋገጹ ኣለዎም።',
    pricing: 'ትኽክለኛ ዋጋ ንምድላው ስፍሓት ስክሪን፣ pixel pitch፣ ናይ ውሽጢ/ደገ ኣጠቓቕማ፣ processing፣ መዋቕር፣ መጓዓዝያ፣ ተኸላን ግብርን የድሊ። ዳታ ፍርያት ኣብዚ ኣይረጋግጽን፤ ቅጥዒ ዋጋ ተጠቐሙ ወይ DemaQ ተወከሱ።',
    repair: 'ንድሕነት፣ ነቲ ስክሪን ካብ isolator ኣጥፍእዎ፤ ኤሌክትሪክ ዘለዎ ካቢኔት ወይ power supply ኣይትኽፈቱ። ናይ ውሽጢ ጽገና ብብቑዕ ቴክኒሻን ክግበር ኣለዎ። ንመጀመርታ ምርመራ ሞዴል ፍርያት፣ ስእሊ/ቪድዮ ጸገምን መዓስ ከም ዝጀመረን ስደዱ።',
    outdoor: 'ናይ ደገ LED መስፈርታት ኣብ ርሕቀት ምርኣይ፣ ጸሓይ፣ ኩነታት ኣየር፣ ሕጊ ከባቢ፣ ጸቕጢ ንፋስን መእተዊ ጽገናን ይምርኮሱ። ብርሃን፣ መከላኸሊ፣ ክልል ሙቐትን መዋቕርን ብሰነድ ፍርያትን ገምጋም ቦታን ኣረጋግጹ።',
    camera: 'ውጽኢት ካሜራ ኣብ refresh/PWM ባህሪ ፓነል፣ scan፣ shutter፣ frame rateን ብርሃንን ይምርኮስ። ንኹሉ ካሜራ ዘረጋግጽ ሓደ ቁጽሪ refresh የለን። ሰነድ ፍርያት ርኣዩ፣ ብዝተመርጸ ካሜራ ፈትኑ።',
    technology: 'SMD ናይ LED package ዓይነት ይገልጽ፤ COBን GOBን ዝተፈላለዩ ናይ ሞጁል ህንጸት/መከላኸሊ ኣገባባት እዮም፣ ብቐጥታ ዝነጻጸሩ ደረጃታት ኣይኮኑን። ፒች፣ ብርሃን፣ ርእይቶ፣ refresh፣ መከላኸሊ፣ ጽገና፣ ውሕስነትን ሓይልን ኣብ ሰነድ ፍርያት ኣነጻጽሩ።',
    controllers: 'ልሙዳት ስርዓታት መቆጻጸሪ LED NovaStar፣ Colorlight፣ Huidu ከምኡውን Linsn እዮም። ሲንክሮናዊ ቪድዮ ፕሮሰሰራት ካብ ኮምፒተር፣ ሚድያ ሰርቨር ወይ ካሜራ ቀጥታ HDMI/DVI/SDI ይቕበሉ፤ ኣሲንክሮናዊ ተጻወትቲ ድማ ትሕዝቶ ዓቂቦም ብዘይ ኮምፒተር ብመደብ የጻውቱ። መቆጻጸሪ ብጠቕላላ ብዝሒ ፒክስል ስክሪንን ብዓቕሚ ነፍሲ ወከፍ ፖርት ኣብ ዳታሺትን ምረጹ፣ ንመጻኢ ምስፍሕፋሕ ተወሳኺ ዓቕሚ ግደፉ፣ ምስ መቐበሊ ካርድታት ናይ ዝተመርጹ ካቢኔታት ምስምማዑ ኣረጋግጹ።',
    playback: 'ትሕዝቶ ናብ LED ስክሪን ብዙሕ ግዜ ብሰለስተ መንገዲ ይበጽሕ፦ ቀጥታ ምንጪ (ላፕቶፕ፣ ሚድያ ሰርቨር ወይ ካሜራ) ብ HDMI/DVI/SDI ናብ ቪድዮ ፕሮሰሰር፤ ብ USB፣ LAN፣ Wi-Fi ወይ ሞባይል ዳታ ዝሕደስ ኣሲንክሮናዊ ተጻዋቲ ብመደብ፤ ወይ ናይ ኣፍራዪ መቆጻጸሪ ክላውድ/ኣፕ ምሕደራ። ምርጫ ትሕዝቶ ቀጥታ ክኸውን ኣለዎ ድዩ፣ መን ከመይ ብዝሒ የሐድሶ፣ ኣብ ቦታ ዘሎ ኔትወርክን ይውስኖ። እቲ ዝተመርጸ ተጻዋቲ ዓይነት ፋይል፣ ጥራይን መደብን ከም ዝድግፍ ኣረጋግጹ።',
    general: 'ካብ ምርጫ ፍርያትን ኣቕራቢን ክሳብ ዕድጊ፣ ውጥን ቦታ፣ ተኸላ/ምጅማር፣ ተሞክሮ ተመልከቲን ኦፕሬተራትን፣ ጽገናን ተወሳኺ ኣቑሑን ክሕግዝ እኽእል። ደረጃን ዕላማን ፕሮጀክት፣ ቦታ፣ ስፍሓትን ኣሃድን፣ ርሕቀት ምርኣይ፣ ውሽጢ/ደገን ካሜራን ግለጹ። ግምትን ዝተረጋገጸ ዳታን እፈልዮም።',
    quoteChip: 'ዋጋ ሕተቱ',
    calculatorChip: 'ስሌት ስክሪን',
    maintenanceChip: 'ገጽ ጽገና',
    whatsappChip: 'DemaQ WhatsApp',
    moduleIntro: 'ናይና {pitch} ሞጁላት (ልሙዳት ዋጋታት፤ እቲ ምስ ዋጋ ዝቐርብ ዝርዝር መወዳእታ እዩ)፡',
    viewingRule: 'ምቹእ ቀረባ ትርኢት ≈ {min} ሜ፤ ልሙጽ ትርኢት ካብ ≈ {comfortable} ሜ።',
    distanceFit: 'ካብ {distance} ሜ ኣቢሉ ንዝርእዩ ዝሰማምዑ ፒቻት፡ {pitches}። ንኡስ ፒች ዝጸረየ እዩ ግን ዋጋኡ ይልዓል።',
    distanceNone: 'ኣብ ክልልና P1.2 – P10 ን{distance} ሜ ብቐጥታ ዝሰማማዕ ፒች የለን። ዝርዝር ቦታ ኣካፍሉና፤ ክንመኽር ኢና።',
    tooFine: 'ንሕና ካብ P1.2 ክሳብ P10 ነቕርብ። ካብ P1.2 ዝነኣሰ ፒች ኣይነቕርብን፤ P1.2 COB ዝነኣሰ ምርጫና እዩ።',
    inStock: 'መብዛሕትኡ ግዜ ኣብ ኣዲስ ኣበባ ኣብ ክምችት',
    imported: 'ብትእዛዝ ዝመጽእ፣ 14–21 መዓልታት',
    guideChip: 'መምርሒ ሞጁል ክፈት',
    playerFit: 'ምርጫ ተጻዋቲ ን{px} ፒክስላት፡ {summary}። ናይ መወዳእታ ካርታ ፖርት ነረጋግጽ።',
    signIntro: 'ሞጁላት ሰሌዳ P10 (320 × 160 mm፣ 32 × 16 px፣ 1/4 scan፤ ልሙዳት ዋጋታት)፡',
    signCards: 'ሰሌዳታት ሓደ/ክልተ ሕብሪ ብካርድ ሰሌዳ Huidu ({mono}) ይሰርሑ፤ ሰሌዳታት ምሉእ ሕብሪን ንኣሽቱ ስክሪናትን ብንእሽቶ ካርድ ({full})። ዓቐን ሰሌዳ ስደዱልና፣ ካርድ ንመርጽ።',
    aboutIntro: 'DemaQ Digital Solution ካብ ቦሌ፣ ኣዲስ ኣበባ ኣብ መላእ ኢትዮጵያ መርኣያታት LED የቕርብ፣ የእቱ፣ የዳሉ፣ ይተክልን ይጽግንን።\n• ተሌፎን/WhatsApp፡ {phone}\n• ኢመይል፡ {email}\n• Telegram፡ {telegram}',
    productsIntro: 'ተኸታታሊ ፍርያት LED ናትና (ልሙዳት ዋጋታት፤ ህሉው ክምችት ኣብ መምርሒ ሞጁል ኣሎ)፡',
    servicesIntro: 'ኣብዚ መርበብ ዘለዉ መሳርሒታት፡',
    articlesReply: 'ዝተገምገሙ ቴክኒካዊ መምርሒታት ኣብ ክፍሊ ብሎግ ኣለዉ፤ ዝተረጋገጹ ጽንዓታት ፕሮጀክት ምስ ተረጋገጹ ኣብ ክፍሊ ጽንዓታት ፕሮጀክት ይርኣዩ።',
    projectsReply: 'ጽንዓታት ፕሮጀክት ነሕትም ዝርዝር ፕሮጀክትን ፍቓድ ስእልን ምስ ተረጋገጸ ጥራይ እዩ። ክሳብ ሽዑ እቲ መርበብ ምልክት ዝተገብረሎም ሓሳባት ዲዛይን ጥራይ የርኢ። ንዘርፍኹም መወከሲ ብWhatsApp ሕተቱና።',
    publishedArticles: 'ሓደሽቲ ጽሑፋት፡',
    publishedProjects: 'ዝተረጋገጹ ፕሮጀክትታት፡',
    blogChip: 'ብሎግ ክፈት',
    projectsChip: 'ጽንዓታት ፕሮጀክት'
  },
  so: {
    calculation: 'Qiyaasta aagga shaashadda: {width} m × {height} m = {area} m².\n• Tani waa aagga oo keliya. Xisaabinta grid-ka pixels-ku waxay u baahan tahay pixel pitch-ka saxda ah; xallinta shaashadda dhammaatayna waa inay la jaanqaaddaa modules/kabinnada buuxa iyo awoodda controller-ka.\n• Soo sheeg pitch-ka ama model-ka badeecadda. Tani waa qiyaas; ma aha qiime ama naqshad koronto/qaab-dhismeed.',
    dimensionUnits: 'Waxaan helay cabbirro, balse unit lama sheegin. Xaqiiji inay yihiin mitir ama sentimitir; unit kale marka hore u beddel.',
    pixelEstimate: 'Pixel pitch P{pitch} ee la sheegay wuxuu bixinayaa grid aragtiyeed oo qiyaastii ah {resW} × {resH} px ({pixels} pixels). Xallinta dhabta ah ka xaqiiji habaynta modules/kabinnada iyo controller-ka datasheet-ka model-ka.',
    manufacturing: 'Nidaamka LED-ku badanaa wuxuu ka kooban yahay emitters-ka LED iyo electronics-ka driver-ka ee modules-ka, modules lagu rakibay kabinno, power iyo receiving cards, processor iyo software-ka xakamaynta. Habka warshaduhu wuu kala duwanaan karaa iyadoo ku xiran naqshadda iyo alaab-qeybiyaha. Tayada ku xaqiiji datasheet-ka model-ka saxda ah, BOM, raadraaca lot-ka, diiwaanka tijaabada/calibration-ka, shuruudaha cilladaha iyo dammaanadda. Ha u qaadan in DemaQ ay leedahay warshad.',
    procurement: 'Ku iibso scope qoraal ah oo model-ka saxda ah ku salaysan. Hubi model-ka, la jaanqaadka controller-ka, tirada, isku ekaanshaha batch-ka, stock ama import, waqtiga keenista, rarista/canshuurta, modules iyo kaarar spare ah, dammaanad iyo cidda rakibidda/taageerada bixinaysa. Isbarbar dhig scope isku mid ah iyo kharashka guud. Halkan kama xaqiijin karo stock, qiime ama keenis hadda jirta.',
    installation: 'Ka hor rakibidda, qiimee cabbirka goobta, qaab-dhismeedka iyo culayska, dabaysha, helitaanka dayactirka, hawo-wareegga, waddooyinka korontada iyo xogta. Khabiir aqoon leh ha ansixiyo naqshadda qaab-dhismeedka iyo korontada. Kadib rakib modules-ka, habeey processor-ka, kalibreeji midabka/iftiinka, tijaabi content-ka iyo kamaradda, diiwaangeli natiijada, tababarna hawl-wadeennada. Ha furin qalab koronto ku jira.',
    experience: 'Khibradda daawaduhu waxay ku xiran tahay masaafada, xagasha/joogga daawashada, iftiinka goobta, content-ka, pixel pitch, isku mid ahaanshaha midabka iyo iftiinka. Isticmaal qoraal si fudud loo akhriyo kana fogow iftiin indhaha dhibaya. Hawl-wadeennadu waxay u baahan yihiin xakamayn sahlan, tababar, presets iyo dayactir ammaan ah. Kamarad ku tijaabi panel-ka iyo dejimaha dhabta ah; refresh rate keliya dammaanad ma aha.',
    business: 'Ka bilow isticmaalka iyo qiimaha la abuurayo: xayeysiis, waayo-aragnimada goobta, xog, kirada/event ama isgaarsiin gudaha ah. Business case-ka ku dhis isticmaal dhab ah, audience/dakhli, uptime, qalabka iyo qaab-dhismeedka, rarista/canshuurta, rakibidda, korontada, content-ka, waqtiga shaqaalaha, dayactirka iyo spare parts. ROI waa qiyaas keliya marka xogta la bixiyo; ha samayn tirooyin mala-awaal ah.',
    lifecycle: 'Mashruucu ha maro: baahiyaha iyo qiimaynta goobta → specification iyo miisaaniyad → alaab-qeybiye/QA warshadeed → rarid iyo hubinta marka la helo → diyaarinta qaab-dhismeedka, korontada iyo xogta → rakibid → commissioning/calibration → tababarka iyo wareejinta content-ka → dayactir, spare parts iyo taageerada dammaanadda → upgrade ama dhammaadka isticmaalka. Tallaabo kasta ku qor qofka masuulka ah, checklist, natiijada tijaabada iyo saxiixa aqbalaadda.',
    power: 'Isticmaalka korontada LED-ku wuxuu ku xiran yahay nooca panel-ka, iftiinka, nuxurka iyo xaaladda shaqada. Adeegso xogta W/m² ee caadiga iyo tan ugu badan ee soo-saaraha badeecadda la doortay. Khabiir koronto oo aqoon leh ha xaqiijiyo feeder-ka, breaker-ka, grounding-ka iyo generator-ka iyadoo la eegayo datasheet-ka iyo goobta.',
    pricing: 'Qiime sax ah wuxuu u baahan yahay cabbirka shaashadda, pixel pitch, isticmaalka gudaha/dibadda, processing, qaab-dhismeed, gaarsiin, rakibid iyo canshuur. Waxaan kaa caawin karaa diyaarinta faahfaahinta, balse halkan kama xaqiijin karo qiime hadda jira ama waqtiga jawaabta. Isticmaal foomka qiimeynta ama la xiriir DemaQ.',
    repair: 'Badbaado awgeed, ka dami shaashadda isolator-keeda; ha furin kabin ama power supply koronto ku jirto. Dayactirka korontada gudaha ha sameeyo farsamayaqaan aqoon leh. Si baaritaan loo bilaabo, soo dir nooca badeecadda, sawir/fiidiyowga ciladda iyo goorta ay bilaabatay.',
    outdoor: 'Shuruudaha LED-ka dibaddu waxay ku xiran yihiin masaafada daawashada, qorraxda, cimilada, xeerarka deegaanka, dabaysha iyo helitaanka dayactirka. Iftiinka, ilaalinta biyaha/boodhka, heerkulka iyo qaab-dhismeedka ka xaqiiji datasheet-ka iyo qiimayn goobta ah.',
    camera: 'Natiijada kamaraddu waxay ku xiran tahay refresh/PWM-ka panel-ka, scan configuration, shutter, frame rate iyo iftiinka. Hal tiro refresh ah ma dammaanad qaaddo muuqaal aan flicker lahayn. Hubi datasheet-ka badeecadda kuna tijaabi kamaradda iyo dejimaha la adeegsanayo.',
    technology: 'SMD wuxuu tilmaamaa nooca LED package-ka; COB iyo GOB waxay tilmaamayaan habab kala duwan oo dhismaha/ilaalinta module-ka ah, mana aha qiimayn toos ah oo la is barbar dhigo. Datasheet-ka badeecadda ka barbar dhig pitch, iftiin, viewing angle, refresh, ilaalin, dayactir, dammaanad iyo koronto.',
    controllers: 'Nidaamyada xakamaynta LED ee caanka ah waxaa ka mid ah NovaStar, Colorlight, Huidu iyo Linsn. Video processor-yada synchronous-ka ah waxay si toos ah u qaataan HDMI/DVI/SDI kombiyuutar, media server ama kamarad; player-yada asynchronous-ka ah waxay kaydiyaan content-ka oo ku daaraan jadwal iyagoo aan PC u baahnayn. Controller-ka ku dooro tirada guud ee pixels-ka shaashadda iyo awoodda port kasta ee datasheet-ka, u reeb awood dheeraad ah balaadhinta mustaqbalka, xaqiijina inuu la jaanqaadayo receiving cards-ka kabinnada la doortay.',
    playback: 'Content-ku badanaa saddex siyaabood ayuu ku gaaraa shaashadda LED: il toos ah (laptop, media server ama kamarad) oo HDMI/DVI/SDI ugu xiran video processor; player asynchronous ah oo lagu cusboonaysiiyo USB, LAN, Wi-Fi ama xog mobile, una shaqeeya jadwal; ama maamulka cloud/app ee shirkadda controller-ka. Ku dooro haddii content-ku uu noqonayo toos, cidda cusboonaysiinaysa iyo inta jeer, iyo shabakadda goobta ka jirta. Xaqiiji in player-ka la doortay uu taageerayo noocyada faylasha, xallinta iyo jadwalka aad u baahan tahay.',
    general: 'Waxaan kaa caawin karaa qiimaynta badeecadda iyo alaab-qeybiyaha, iibka iyo scope-ka, diyaarinta goobta, rakibidda/commissioning-ka, khibradda daawadaha iyo hawl-wadeenka, dayactirka iyo spare parts. Sheeg marxaladda iyo ujeeddada mashruuca, goobta, cabbirka iyo unit-ka, masaafada daawashada, gudaha/dibadda iyo baahida kamaradda. Qiyaasta waan ka sooci doonaa xogta la xaqiijiyey.',
    quoteChip: 'Dalbo qiimeyn',
    calculatorChip: 'Xisaabiyaha shaashadda',
    maintenanceChip: 'Dayactirka fur',
    whatsappChip: 'WhatsApp DemaQ',
    moduleIntro: 'Moduulladayada {pitch} (qiyamyo caadi ah; xogta qiimaynta la socota ayaa ugu dambaysa):',
    viewingRule: 'Daawashada ugu dhow ee raaxada leh ≈ {min} m; daawasho siman laga bilaabo ≈ {comfortable} m.',
    distanceFit: 'Daawadayaasha qiyaastii {distance} m u jira, pitch-yadan ayaa ku habboon: {pitches}. Pitch yar ayaa ka fiiqan laakiin qiimihiisu waa sarreeyaa.',
    distanceNone: 'Xadkayaga P1.2 – P10 kuma jiro pitch si dabiici ah ugu habboon {distance} m. Noo soo dir faahfaahinta goobta, waan ku talin doonnaa.',
    tooFine: 'Waxaan bixinaa P1.2 ilaa P10. Pitch ka yar P1.2 lama bixiyo; P1.2 COB waa doorashadayada ugu yar.',
    inStock: 'badanaa wuu yaal Addis',
    imported: 'dalab ayaa lagu keenaa, 14–21 maalmood',
    guideChip: 'Fur Hagaha Moduulka',
    playerFit: 'Doorashada ciyaariyaha {px} pixels: {summary}. Khariidadda port-ka ugu dambaysa waan xaqiijinaa.',
    signIntro: 'Moduullada calaamadda P10 (320 × 160 mm, 32 × 16 px, 1/4 scan; qiyamyo caadi ah):',
    signCards: 'Calaamadaha hal/laba midab waxay ku shaqeeyaan kaarka calaamadda Huidu ({mono}); calaamadaha midabka buuxa iyo shaashadaha yaryar kaar yar ({full}). Noo soo dir cabbirka calaamadda, kaarka ayaan kuu doorannaa.',
    aboutIntro: 'DemaQ Digital Solution waxay ka shaqeysaa Bole, Addis Ababa, waxayna Itoobiya oo dhan u keentaa, soo dejisaa, habaysaa, rakibtaa oo dayactirtaa shaashadaha LED.\n• Telefoon/WhatsApp: {phone}\n• Iimayl: {email}\n• Telegram: {telegram}',
    productsIntro: 'Taxanaha alaabta LED ee aan bixinno (qiyamyo caadi ah; kaydka hadda wuxuu ku jiraa Hagaha Moduulka):',
    servicesIntro: 'Qalabka laga heli karo boggan:',
    articlesReply: 'Hagayaasha farsamada ee dib loo eegay waxay ku jiraan qaybta Blog-ga; daraasadaha mashruuca ee la xaqiijiyey waxay ka soo muuqdaan qaybta Daraasadaha Mashruuca marka la xaqiijiyo.',
    projectsReply: 'Daraasadaha mashruuca waxaan daabacnaa oo keliya marka la xaqiijiyo faahfaahinta mashruuca iyo oggolaanshaha sawirka. Ilaa markaas boggu wuxuu muujiyaa fikrado naqshadeyn oo calaamadaysan oo keliya. Tixraac qaybtaada nooga weydii WhatsApp.',
    publishedArticles: 'Maqaalada ugu dambeeyay:',
    publishedProjects: 'Mashaariicda la xaqiijiyey:',
    blogChip: 'Fur Blog-ga',
    projectsChip: 'Daraasadaha mashruuca'
  }
};

const validLanguage = (language: string): language is ChatbotLanguage =>
  language in COPY;

export function detectLanguage(text: string, currentLang = 'en'): ChatbotLanguage {
  if (/[\u1200-\u137F]/.test(text)) {
    if (currentLang === 'ti' || /ከመይ|እንታይ|ዋጋኡ|ክንደይ|ስክሪንካ|ጸብጽብ|ናይ|ኣበይ|እዩ|ኣለኒ/.test(text)) return 'ti';
    return 'am';
  }
  if (/\b(sidee|maxaa|lacag(?:ta)?|shaashad(?:da)?|fadlan|dayactir|qiim(?:aha|e)|qiyaas|dibadda|koronto|kamarad)\b/i.test(text)) return 'so';
  if (/\b(akkam|maaloo|meeqa|gatii|iskiriin(?:ii)?|shallag(?:aa)?|humna|elektiriikii|suphaa|alatti|kaameraa)\b/i.test(text)) return 'om';
  return validLanguage(currentLang) ? currentLang : 'en';
}

export function computeLedSpecs(width: number, height: number, pitchMm: number): ChatbotSpecResult {
  if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0 || width > 100 || height > 100) {
    throw new RangeError('Screen dimensions must be greater than 0 and no larger than 100 meters.');
  }
  if (!Number.isFinite(pitchMm) || pitchMm < 0.1 || pitchMm > 100) {
    throw new RangeError('Pixel pitch must be between 0.1 mm and 100 mm.');
  }

  const resW = Math.round((width * 1000) / pitchMm);
  const resH = Math.round((height * 1000) / pitchMm);
  return {
    width,
    height,
    area: width * height,
    pitchMm,
    resW,
    resH,
    totalPixels: resW * resH
  };
}

function extractPitch(text: string): number | undefined {
  const match = text.match(/(?:\bp\s*(?:=|:)?\s*|\b(?:pixel\s*)?pitch\s*(?:of|is|=)?\s*)([0-9]+(?:\.[0-9]+)?)/i)
    ?? text.match(/\b([0-9]+(?:\.[0-9]+)?)\s*mm\s*(?:pixel\s*)?pitch\b/i);
  if (!match) return undefined;
  const pitch = Number(match[1]);
  return Number.isFinite(pitch) && pitch >= 0.1 && pitch <= 100 ? pitch : undefined;
}


const fillCopy = (template: string, values: Record<string, string | number>) =>
  template.replace(/\{(\w+)\}/g, (placeholder, key: string) => (key in values ? String(values[key]) : placeholder));

const DIMENSIONS = /(\d+(?:\.\d+)?)\s*(cm|centimeters?|centimetres?|m|meters?|metres?|ሜትር|mitira|mitir)?\s*(?:x|×|\*|by|በ|fi|iyo)\s*(\d+(?:\.\d+)?)\s*(cm|centimeters?|centimetres?|m|meters?|metres?|ሜትር|mitira|mitir)?/i;

/** Answers "tell me about P2.5" and "viewers 6 m away" from the module catalog; undefined when the query is neither. */
const SIGN_QUERY = /single[- ]?colou?r|one[- ]colou?r|monochrome|dual[- ]colou?r|two[- ]colou?r|bi-?colou?r|red\s*(?:\+|and|&)?\s*green|scrolling|text sign|moving message|ባለ ?አንድ ቀለም|ባለ ?ሁለት ቀለም|halluu (?:tokko|lama)|ሓደ ሕብሪ|ክልተ ሕብሪ|hal midab|laba midab/i;

const modelsOf = (filter: (p: typeof LED_PLAYERS[number]) => boolean) =>
  LED_PLAYERS.filter(filter).map(p => `${p.brand} ${p.model}`).join(', ');

/** P10 single, dual and full-colour sign modules with the small cards that drive them. */
function signReply(copy: typeof COPY[ChatbotLanguage]) {
  const lines = LED_MODULES.filter(isSignModule).map(spec => {
    const [lo, hi] = spec.brightnessNits;
    const stock = defaultAvailability(spec) === 'in_stock' ? copy.inStock : copy.imported;
    return `• ${pitchCode(spec)} ${COLOUR_ENGLISH[moduleColour(spec)]} · ${spec.hub} · ${spec.ledPackage} · ${lo.toLocaleString('en-US')}–${hi.toLocaleString('en-US')} nits · ${spec.ipRating} · ${stock}`;
  });
  const sign = modelsOf(p => p.role === 'sign');
  const small = modelsOf(p => p.role === 'media' && p.capacityPx <= 650_000 && /TB1$|C08L|C16L|C16H|^C1$/.test(p.model));
  return [copy.signIntro, ...lines, fillCopy(copy.signCards, { mono: sign, full: small })].join('\n');
}

const ABOUT_QUERY = /\b(contact|phone|call you|email|address|office|located|where are you|who are you|about (?:you|demaq|the company)|telegram|whatsapp number|visit you)\b|አድራሻ|ስልክ|ቢሮ|ማን ናችሁ|bilbila|teessoo|eessa jirtu|ዓድራሻ|ተሌፎን|cinwaan|telefoon|xafiis/i;
const SERVICES_QUERY = /\b(services?|tools?|what can (?:you|this site|the website) do|website features|how (?:do i|to) (?:buy|order))\b|አገልግሎት|tajaajila|ኣገልግሎት|adeeg/i;
const ARTICLES_QUERY = /\b(blog|articles?|posts?|news)\b|ብሎግ|ጽሑፍ|barreeffam|ጽሑፋት|maqaal/i;
const PROJECTS_QUERY = /\b(portfolio|case stud(?:y|ies)|references?|past (?:projects?|work)|previous (?:projects?|work)|your (?:projects|clients|installations))\b|የሰራችሁት|ፕሮጀክቶቻችሁ|piroojektoota keessan|ፕሮጀክትታትኩም|mashaariicdiinna/i;
const RENTAL_QUERY = /\b(rental|rent|hire|touring|tour)\b|ኪራይ|ክራይ|kiraa|kiro/i;
// \b only knows Latin letters, so Ethiopic words in these patterns stay outside the \b(...)\b group.
const PRICE_QUERY = /\b(price|pricing|prices|cost|costs|how much|quote|quotation|proforma)\b|ዋጋ|gatii|qiime|lacag/i;
const PRODUCTS_QUERY = /\b(products?|series|what do you (?:sell|offer|supply)|catalog(?:ue)?)\b|ምርት|meeshaalee|ፍርያት|alaab/i;

/** Company, website and published-content questions answered from the knowledge sheet. */
function companyReply(userQuery: string, copy: typeof COPY[ChatbotLanguage], lang: ChatbotLanguage, published?: PublishedContent) {
  const chip = (label: string, target: string): ChatActionChip => ({ label, actionType: 'navigate', target });
  if (PROJECTS_QUERY.test(userQuery)) {
    const list = published?.caseStudies ?? [];
    const reply = list.length
      ? [copy.publishedProjects, ...list.slice(0, 6).map(c => `• ${c.projectName}${c.location ? ` · ${c.location}` : ''}${c.pitch ? ` · ${c.pitch}` : ''}`)].join('\n')
      : copy.projectsReply;
    return { reply, chips: [chip(copy.projectsChip, 'case-studies')] };
  }
  if (ARTICLES_QUERY.test(userQuery)) {
    const list = published?.blogs ?? [];
    const reply = [copy.articlesReply, ...(list.length ? [copy.publishedArticles, ...list.slice(0, 6).map(b => `• ${b.title}`)] : [])].join('\n');
    return { reply, chips: [chip(copy.blogChip, 'blog')] };
  }
  if (ABOUT_QUERY.test(userQuery)) {
    return { reply: fillCopy(copy.aboutIntro, { phone: COMPANY_FACTS.phone, email: COMPANY_FACTS.email, telegram: COMPANY_FACTS.telegram }), chips: [] };
  }
  if (SERVICES_QUERY.test(userQuery)) {
    const tools = WEBSITE_TOOLS.map(tool => (lang === 'en' ? `• ${tool.name}: ${tool.does}` : `• ${tool.name}`));
    return { reply: [copy.servicesIntro, ...tools].join('\n'), chips: [] };
  }
  return undefined;
}

function catalogReply(userQuery: string, copy: typeof COPY[ChatbotLanguage]): string | undefined {
  if (SIGN_QUERY.test(userQuery)) return signReply(copy);
  const outdoor = /\b(outdoor|outside|billboard|dooh|facade)\b|የውጭ|ደጋዊ|alaa|dibadda/i.test(userQuery);
  const pitchMatch = userQuery.match(/\bp\s?(\d{1,2}(?:\.\d{1,3})?)\b/i);
  if (pitchMatch) {
    const mm = Number(pitchMatch[1]);
    if (mm < 1.15) return copy.tooFine;
    const near = LED_MODULES
      .filter(spec => Math.abs(exactPitchMm(spec) - mm) / mm < 0.08 && (!outdoor || spec.environment === 'outdoor'))
      .sort((a, b) => Math.abs(exactPitchMm(a) - mm) - Math.abs(exactPitchMm(b) - mm));
    // "rental" narrows to rental-cabinet modules when there are any at this pitch.
    const wantsRental = RENTAL_QUERY.test(userQuery);
    const rentalOnly = near.filter(spec => spec.cabinets.some(id => id.startsWith('rental')));
    const specs = wantsRental && rentalOnly.length ? rentalOnly : near;
    if (!specs.length) return undefined;
    const lines = specs.map(spec => {
      const [lo, hi] = spec.brightnessNits;
      const rental = spec.cabinets.some(id => id.startsWith('rental')) ? ' rental' : '';
      const stock = defaultAvailability(spec) === 'in_stock' ? copy.inStock : copy.imported;
      const sign = isSignModule(spec) ? ` · ${COLOUR_ENGLISH[moduleColour(spec)]} sign (${spec.hub})` : '';
      return `• ${pitchCode(spec)} ${spec.technology} ${spec.environment}${rental}${sign} · ${spec.ledPackage} · ${lo.toLocaleString('en-US')}–${hi.toLocaleString('en-US')} nits · ${spec.ipRating} · ${stock}`;
    });
    const viewing = viewingDistanceM(exactPitchMm(specs[0]));
    const codes = [...new Set(specs.map(spec => pitchCode(spec)))].join(' / ');
    return [fillCopy(copy.moduleIntro, { pitch: codes }), ...lines, fillCopy(copy.viewingRule, viewing)].join('\n');
  }
  const distanceMatch = /\b(distance|away|viewers?|audience|seats?|back row|front row)\b|ርቀት|ርሕቀት|fageenya|masaafad/i.test(userQuery)
    ? userQuery.match(/(\d+(?:\.\d+)?)\s*(?:m|meters?|metres?|ሜትር|ሜ|meetira|mitir)(?=\s|$|[.,?!።])/i)
    : null;
  if (distanceMatch) {
    const distance = Number(distanceMatch[1]);
    if (!Number.isFinite(distance) || distance <= 0 || distance > 300) return undefined;
    const pitches = recommendPitchClasses(distance, outdoor ? 'outdoor' : 'indoor');
    return pitches.length
      ? fillCopy(copy.distanceFit, { distance, pitches: pitches.join(' · ') })
      : fillCopy(copy.distanceNone, { distance });
  }
  return undefined;
}

export function getExtensiveChatbotReply(userQuery: string, currentLang = 'en', published?: PublishedContent): ChatbotResponse {
  const lang = detectLanguage(userQuery, currentLang);
  const copy = COPY[lang];
  const query = userQuery.toLowerCase();
  const chips: ChatActionChip[] = [
    { label: copy.quoteChip, actionType: 'navigate', target: 'rfq' },
    { label: copy.calculatorChip, actionType: 'navigate', target: 'calculator' },
    { label: copy.maintenanceChip, actionType: 'navigate', target: 'maintenance' },
    { label: copy.whatsappChip, actionType: 'external', target: 'https://wa.me/251942992799' }
  ];

  if (/\b(end[- ]to[- ]end|life ?cycle|supply chain|from factory to|from manufacturing to|factory to customer|factory to handover|full project process|after[- ]sales process|project stages)\b|የፕሮጀክት ደረጃ|የአቅርቦት ሰንሰለት|marxaladaha mashruuca|tartiiba hojii|adeemsa guutuu|መስርሕ ፕሮጀክት/i.test(query)) {
    return { reply: copy.lifecycle, chips };
  }
  if (/\b(manufactur(?:e|er|ers|ing)|factory|factories|made|making|assembly|production line|assembly line|smt|pcb assembly|die bonding|aging test|binning|factory acceptance|bom)\b|ማምረት|ፋብሪካ|ማምረቻ|warshad|wax[- ]soo[- ]saar|oomishaa|oomisha/i.test(query)) {
    return { reply: copy.manufacturing, chips };
  }
  if (/\b(procure(?:ment)?|supplier|vendor|dealer|distributor|import(?:er|ing)?|stock availability|lead time|spare parts|spares|shipping|freight|logistics|purchase order)\b|ግዢ|አቅራቢ|ኣቕራቢ|ማስመጣት|alaab[- ]qeybiye|soo[- ]dejinta|dhiyeessaa|bittaa/i.test(query)) {
    return { reply: copy.procurement, chips };
  }
  if (/\b(install(?:ation)?|commission(?:ing)?|site survey|site readiness|mounting|rigging|structure|receiver card mapping|calibrat(?:e|ion)|handover)\b|ተከላ|ተኸላ|ማስነሳት|መዋቅር|rakibid|dejinta goobta|dhaabuu|qindeessuu/i.test(query)) {
    return { reply: copy.installation, chips };
  }
  if (!DIMENSIONS.test(userQuery)) {
    const company = companyReply(userQuery, copy, lang, published);
    if (company) return { reply: company.reply, chips: [...company.chips, ...chips] };
  }
  if (!DIMENSIONS.test(userQuery)) {
    const fromCatalog = catalogReply(userQuery, copy);
    if (fromCatalog) {
      // A price question about a pitch gets the spec plus how pricing works, never a figure.
      const reply = PRICE_QUERY.test(userQuery) ? `${fromCatalog}\n\n${copy.pricing}` : fromCatalog;
      return { reply, chips: [{ label: copy.guideChip, actionType: 'navigate', target: 'module-guide' }, ...chips] };
    }
  }
  if (!DIMENSIONS.test(userQuery) && PRODUCTS_QUERY.test(userQuery)) {
    const lines = ledProducts.map(p => `• ${p.seriesName}: ${p.pixelPitches.join(', ')} · ${p.packagingTech} · ${p.availability === 'in_stock' ? copy.inStock : copy.imported}`);
    return { reply: [copy.productsIntro, ...lines].join('\n'), chips: [{ label: copy.guideChip, actionType: 'navigate', target: 'module-guide' }, ...chips] };
  }
  if (/\b(user experience|customer experience|viewer experience|audience|viewing angle|viewing distance|readability|readable content|operator workflow|glare|visual comfort|content design)\b|የተመልካች ተሞክሮ|ተመልካች|ተመልከቲ|khibradda daawad|muuxannoo daawataa|ኦፕሬተር/i.test(query)) {
    return { reply: copy.experience, chips };
  }
  if (/\b(led business|business case|business model|sell(?:ing)?|sale|sales|resell(?:er|ing)?|profit|margin|payback|roi|return on investment|advertising revenue|rental business|customer journey|after[- ]sales)\b|ንግድ|ንግዲ|ሽያጭ|የንግድ ሞዴል|ganacsi\w*|iibin\w*|faayidaa daldalaa|daldala\w*/i.test(query)) {
    return { reply: copy.business, chips };
  }
  if (PRICE_QUERY.test(query) || query.includes('ግዢ')) {
    return { reply: copy.pricing, chips };
  }
  if (/\b(repair|fix|broken|fault|dark module|dead pixel|maintenance|suphaa|rakkoo|dayactir|cilad)\b|ጥገና|ብልሽት/i.test(query)) {
    return { reply: copy.repair, chips };
  }
  if (/\b(power|electric|watt|kva|amp|voltage|breaker|generator|humna|koronto|korontada)\b|ኤሌክትሪክ|ጀነሬተር|ኃይል/i.test(query)) {
    return { reply: copy.power, chips };
  }
  if (/\b(outdoor|outside|billboard|dooh|weatherproof|alatti|dibad|dibadda)\b|የውጭ|ውጭ/i.test(query)) {
    return { reply: copy.outdoor, chips };
  }
  if (/\b(camera|flicker|flickering|refresh|refresh rate|scanline|livestream|kaamera|duub|kamarad|fiidiyow)\b|ካሜራ|ሪፍሬሽ/i.test(query)) {
    return { reply: copy.camera, chips };
  }
  if (/\b(usb|flash drive|wi-?fi|hdmi|dvi|sdi|playback|play (?:videos?|content)|upload (?:videos?|content)|content schedul\w*|media player|4g)\b|ፍላሽ|ማጫወ|ተጻዋቲ|taphachiis|daar(?:o|aan)/i.test(query)) {
    return { reply: copy.playback, chips };
  }
  if (/\b(controllers?|processors?|novastar|colorlight|huidu|linsn|brompton|sender cards?|receiving cards?|vx\d+\w*|taurus|nova ?lct)\b|ኮንትሮለር|ቆጣጠሪ|መቆጻጸሪ|koontarool|to’annoo/i.test(query)) {
    return { reply: copy.controllers, chips };
  }
  if (/\b(smd|cob|gob|compare|difference|technology|packaging|teknoolojii|garaagarummaa|farqiga|teknoolajiyada)\b|ንጽጽር|ልዩነት/i.test(query)) {
    return { reply: copy.technology, chips: [{ label: copy.guideChip, actionType: 'navigate', target: 'module-guide' }, ...chips] };
  }

  const dimensions = userQuery.match(DIMENSIONS);
  if (dimensions) {
    const firstUnit = dimensions[2];
    const secondUnit = dimensions[4];
    const sharedUnit = firstUnit || secondUnit;
    if (!sharedUnit) {
      return { reply: copy.dimensionUnits, chips };
    }
    const sharedIsCm = /cm|centimeter|centimetre/i.test(sharedUnit);
    const firstFactor = firstUnit ? (/cm|centimeter|centimetre/i.test(firstUnit) ? 0.01 : 1) : (sharedIsCm ? 0.01 : 1);
    const secondFactor = secondUnit ? (/cm|centimeter|centimetre/i.test(secondUnit) ? 0.01 : 1) : (sharedIsCm ? 0.01 : 1);
    const width = Number(dimensions[1]) * firstFactor;
    const height = Number(dimensions[3]) * secondFactor;
    if (width <= 0 || height <= 0 || width > 100 || height > 100) {
      return { reply: copy.general, chips };
    }

    const pitchMm = extractPitch(userQuery);
    const area = width * height;
    const values: Record<string, string> = {
      width: String(width),
      height: String(height),
      area: area.toFixed(2)
    };
    let reply = copy.calculation.replace(/\{(\w+)\}/g, (placeholder, key: string) => values[key] ?? placeholder);
    if (pitchMm !== undefined) {
      const spec = computeLedSpecs(width, height, pitchMm);
      const pixelValues: Record<string, string> = {
        pitch: String(pitchMm),
        resW: spec.resW.toLocaleString(),
        resH: spec.resH.toLocaleString(),
        pixels: spec.totalPixels.toLocaleString()
      };
      reply += `\n• ${copy.pixelEstimate.replace(/\{(\w+)\}/g, (placeholder, key: string) => pixelValues[key] ?? placeholder)}`;
      reply += `\n• ${fillCopy(copy.playerFit, { px: spec.totalPixels.toLocaleString('en-US'), summary: playerSummaryEnglish(spec.resW, spec.resH) })}`;
    }
    return { reply, chips };
  }

  return { reply: copy.general, chips };
}
