export type ChatbotLanguage = 'en' | 'am' | 'om' | 'ti' | 'so' | 'ar';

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
  power: string;
  pricing: string;
  repair: string;
  outdoor: string;
  camera: string;
  technology: string;
  general: string;
  quoteChip: string;
  calculatorChip: string;
  maintenanceChip: string;
  whatsappChip: string;
}> = {
  en: {
    calculation: 'Screen planning estimate: {width} m × {height} m = {area} m².\n• Assumed pixel pitch: P{pitch} (change this to match the selected product).\n• Theoretical pixel grid: approximately {resW} × {resH} px ({pixels} pixels). Actual resolution depends on module and cabinet layout.\n• This is a geometry estimate, not a quotation or electrical design. Cabinet count, power, protection, and structure require the selected product datasheet and a site assessment.',
    power: 'LED power demand depends on the exact panel model, brightness setting, content, and operating conditions. Please use the manufacturer’s maximum and typical W/m² figures for the chosen product. Feeder, breaker, grounding, and generator sizing should be confirmed by a qualified electrician from the datasheet and site conditions.',
    pricing: 'A reliable quotation needs the screen dimensions, pixel pitch, indoor/outdoor use, processing, structure, delivery, installation, and applicable taxes. I can help prepare the specification, but I cannot verify a live price or promise a response time here. Use the quote form or contact DemaQ for a current offer.',
    repair: 'For safety, switch the display off at its isolator and do not open an energized cabinet or power supply. Internal electrical repairs should be handled by a qualified technician. Share the product model, a photo/video of the fault, and when it started to help with triage.',
    outdoor: 'Outdoor LED specifications depend on viewing distance, sunlight, weather exposure, local rules, structural wind loads, and service access. Confirm brightness, ingress protection, temperature range, and structural requirements from the product datasheet and a qualified site assessment; do not rely on a generic brightness or IP rating.',
    camera: 'Camera performance depends on the panel’s actual refresh/PWM behavior, scan configuration, shutter, frame rate, and brightness. There is no single refresh-rate value that guarantees flicker-free footage. Check the selected panel datasheet and test it with the intended camera and settings.',
    technology: 'SMD describes an LED package; COB and GOB describe different module construction/protection approaches, so they are not directly interchangeable ratings. Compare the specific product datasheets for pixel pitch, brightness, viewing angle, refresh behavior, protection, serviceability, warranty, and power.',
    general: 'I can help with screen sizing, product comparisons, installation planning, fault triage, and quote preparation. Share the venue, width × height, closest viewing distance, indoor/outdoor use, and camera needs. I will distinguish planning estimates from verified product specifications.',
    quoteChip: 'Request a quote',
    calculatorChip: 'Open wall calculator',
    maintenanceChip: 'Open maintenance',
    whatsappChip: 'WhatsApp DemaQ'
  },
  am: {
    calculation: 'የስክሪን የመጀመሪያ ስሌት፦ {width} ሜ × {height} ሜ = {area} ሜ²።\n• የተገመተው የፒክስል ፒች፦ P{pitch} (ከተመረጠው ምርት ጋር እንዲጣጣም ያረጋግጡ)።\n• በሂሳብ የተገመተ የፒክስል ፍርግርግ፦ ወደ {resW} × {resH} px ({pixels} ፒክስሎች)። ትክክለኛው ጥራት በሞጁልና በካቢኔት አቀማመጥ ይወሰናል።\n• ይህ የስፋት ግምት ብቻ ነው፤ የዋጋ ጥቅስ ወይም የኤሌክትሪክ ዲዛይን አይደለም። የካቢኔት ብዛት፣ ኃይል፣ መከላከያና መዋቅር በምርቱ የቴክኒክ ሰነድና በቦታ ግምገማ መረጋገጥ አለባቸው።',
    power: 'የ LED ስክሪን የኤሌክትሪክ ፍጆታ በትክክለኛው የፓነል ሞዴል፣ ብሩህነት፣ ይዘትና የሥራ ሁኔታ ይለያያል። ለተመረጠው ምርት የአምራች ከፍተኛና መደበኛ W/m² መረጃ ይጠቀሙ። የኤሌክትሪክ መስመር፣ ብሬከር፣ መሬት ማገናኘትና ጀነሬተር መጠን በባለሙያ ኤሌክትሪሻን መረጋገጥ አለበት።',
    pricing: 'ትክክለኛ ዋጋ ለማዘጋጀት የስክሪን ስፋት፣ ፒክስል ፒች፣ የቤት ውስጥ/ውጭ አጠቃቀም፣ ፕሮሰሲንግ፣ መዋቅር፣ ማጓጓዣ፣ ተከላና ታክስ ያስፈልጋሉ። የዋጋ ጥቅስ ለማዘጋጀት መርዳት እችላለሁ፤ ነገር ግን የአሁኑን ዋጋ ወይም የምላሽ ጊዜ እዚህ ማረጋገጥ አልችልም። የዋጋ ጥያቄ ቅጹን ይጠቀሙ ወይም DemaQን ያግኙ።',
    repair: 'ለደህንነት ስክሪኑን ከዋናው መቆጣጠሪያ ያጥፉ፤ ኃይል ያለውን ካቢኔት ወይም ፓወር ሰፕላይ አይክፈቱ። የውስጥ ኤሌክትሪክ ጥገና ብቃት ባለው ቴክኒሻን መከናወን አለበት። ለመጀመሪያ ምርመራ የምርት ሞዴሉን፣ የችግሩን ፎቶ/ቪዲዮና መቼ እንደጀመረ ያጋሩ።',
    outdoor: 'የውጭ ስክሪን መስፈርቶች በእይታ ርቀት፣ በፀሐይ ብርሃን፣ በአየር ሁኔታ፣ በአካባቢው ደንብ፣ በንፋስ ጫናና በጥገና መዳረሻ ይወሰናሉ። ብሩህነት፣ የመግቢያ መከላከያ፣ የሙቀት ክልልና መዋቅሩ በምርት ሰነድና በባለሙያ የቦታ ግምገማ ይረጋገጡ።',
    camera: 'የካሜራ ውጤት በፓነሉ ትክክለኛ የሪፍሬሽ/PWM ባህሪ፣ የስካን አቀማመጥ፣ የካሜራ ሹተር፣ ፍሬም ሬትና ብሩህነት ይወሰናል። ቪዲዮ ሳይንበራበር እንዲቀረጽ የሚያረጋግጥ አንድ የሪፍሬሽ ቁጥር የለም። የምርቱን ሰነድ ይመልከቱና በታሰበው ካሜራ ይፈትኑ።',
    technology: 'SMD የ LED ፓኬጅ አይነትን ይገልጻል፤ COB እና GOB ደግሞ የሞጁል ግንባታ/ጥበቃ አቀራረቦች ናቸው፣ ስለዚህ በቀጥታ የሚነጻጸሩ ደረጃዎች አይደሉም። ትክክለኛ የምርት ሰነድ ላይ ፒች፣ ብሩህነት፣ የእይታ አንግል፣ ሪፍሬሽ፣ ጥበቃ፣ ጥገና ቀላልነት፣ ዋስትናና ኃይል ያነጻጽሩ።',
    general: 'ስለ ስክሪን ስፋት፣ የምርት ንጽጽር፣ ተከላ ዝግጅት፣ የችግር መለየትና የዋጋ ጥያቄ ማዘጋጀት መርዳት እችላለሁ። የሚገኝበትን ቦታ፣ ስፋት፣ ቅርብ የእይታ ርቀት፣ የቤት ውስጥ/ውጭ አጠቃቀምና የካሜራ ፍላጎት ይግለጹ። ግምትን ከተረጋገጠ የምርት መረጃ ለይቼ እገልጻለሁ።',
    quoteChip: 'የዋጋ ጥያቄ ይላኩ',
    calculatorChip: 'የስክሪን ማስያ',
    maintenanceChip: 'የጥገና ገጽ',
    whatsappChip: 'DemaQ WhatsApp'
  },
  om: {
    calculation: 'Tilmaama bal’ina iskiriinii: {width} m × {height} m = {area} m².\n• Pixel pitch tilmaamame: P{pitch} (oomisha filatame waliin mirkaneessaa).\n• Grid pikselii tilmaamame: gara {resW} × {resH} px ({pixels} pikselii). Qulqullinni dhugaa moojulii fi kaabineetii irratti hundaa’a.\n• Kun shallaggii bal’inaa qofa; gatii ykn dizaayinii elektirikii miti. Baay’inni kaabineetii, humni, eegumsi fi caasaan datasheet oomishaa fi sakatta’a bakkaatiin mirkanaa’uu qabu.',
    power: 'Fayyadamni humna LED moodeela paanaalii, ifa, qabiyyee fi haala hojii irratti hundaa’a. Oomisha filatameef lakkoofsa W/m² olaanaa fi idilee kan oomishtuu irraa fudhadhaa. Fidirii, breaker, grounding fi generator ogeessa elektirikii gahumsa qabuun datasheet fi haala bakkaatiin mirkanaa’uu qabu.',
    pricing: 'Gatii sirrii qopheessuuf safara iskiriinii, pixel pitch, itti fayyadama keessaa/alatti, processing, caasaa, geejjiba, dhaabuu fi gibira barbaachisa. Qophii ispeksii irratti nan gargaara; garuu gatii yeroo ammaa ykn yeroo deebii waadaa galuu hin danda’u. Unka quotation fayyadamaa ykn DemaQ qunnamaa.',
    repair: 'Nageenyaaf, iskiriinii isolator irraa dhaamsaa; kaabineetii ykn power supply humni keessa jiru hin baninaa. Suphaan elektirikii keessaa ogeessa gahumsa qabuun hojjetamuu qaba. Gargaarsa jalqabaaf moodeela oomishaa, suuraa/viidiyoo rakkoo fi yeroo itti jalqabe ergaa.',
    outdoor: 'Ispeksiin LED alaa fageenya ilaalchaa, aduu, haala qilleensaa, seera naannoo, dhiibbaa bubbee fi karaa suphaa irratti hundaa’a. Ifa, eegumsa bishaanii/biyyoo, daangaa ho’aa fi caasaa datasheet fi sakatta’a bakkaatiin mirkaneessaa.',
    camera: 'Bu’aan kaameraa amala refresh/PWM paanaalii, scan configuration, shutter, frame rate fi ifa irratti hundaa’a. Lakkoofsi refresh tokko viidiyoon flicker-free akka ta’u hin mirkaneessu. Datasheet oomishaa ilaalaa; kaameraa fi qindaa’ina yaadameen qoradhaa.',
    technology: 'SMD gosa LED package ibsa; COB fi GOB ammoo mala ijaarsa/eegumsa moojulii adda addaa ibsu, kanaaf sadarkaa wal bira qabaman miti. Datasheet oomishaa irratti pixel pitch, ifa, viewing angle, refresh, eegumsa, suphamuu, wabii fi humna wal bira qabaa.',
    general: 'Safara iskiriinii, walbira qabuu oomishaa, karoora dhaabbii, qorannoo rakkoo fi qophii quotation irratti nan gargaara. Bakka, bal’ina, fageenya ilaalchaa, itti fayyadama keessaa/alatti fi fedhii kaameraa ibsaa. Tilmaama fi odeeffannoo oomishaa mirkanaa’e adda nan baasa.',
    quoteChip: 'Gatii gaafadhaa',
    calculatorChip: 'Shallaggii iskiriinii',
    maintenanceChip: 'Suphaa bani',
    whatsappChip: 'WhatsApp DemaQ'
  },
  ti: {
    calculation: 'ናይ ስክሪን ቀዳማይ ግምት፦ {width} ሜ × {height} ሜ = {area} ሜ²።\n• ዝተገመተ ፒክስል ፒች፦ P{pitch} (ምስቲ ዝተመርጸ ፍርያት ኣረጋግጹ)።\n• ብስሌት ዝተገመተ ፒክስል ግሪድ፦ ኣስታት {resW} × {resH} px ({pixels} ፒክስላት)። ትኽክለኛ ጥራይ ኣብ ሞጁልን ካቢኔትን ይምርኮስ።\n• እዚ ናይ ስፍሓት ግምት ጥራይ እዩ፤ ዋጋ ወይ ናይ ኤሌክትሪክ ዲዛይን ኣይኮነን። ብዝሒ ካቢኔት፣ ሓይሊ፣ መከላኸሊን መዋቕርን ብሰነድ ፍርያትን ገምጋም ቦታን ክረጋገጽ ኣለዎ።',
    power: 'ናይ LED ስክሪን ሓይሊ ኣብ ሞዴል ፓነል፣ ብርሃን፣ ትሕዝቶን ኩነታት ስራሕን ይምርኮስ። ናይ ኣፍራዪ ከፍተኛን ልሙድን W/m² ዳታ ተጠቐሙ። ናይ ኤሌክትሪክ መስመር፣ breaker፣ groundingን generatorን ብብቑዕ ኤሌክትሪሻን ክረጋገጹ ኣለዎም።',
    pricing: 'ትኽክለኛ ዋጋ ንምድላው ስፍሓት ስክሪን፣ pixel pitch፣ ናይ ውሽጢ/ደገ ኣጠቓቕማ፣ processing፣ መዋቕር፣ መጓዓዝያ፣ ተኸላን ግብርን የድሊ። ዳታ ፍርያት ኣብዚ ኣይረጋግጽን፤ ቅጥዒ ዋጋ ተጠቐሙ ወይ DemaQ ተወከሱ።',
    repair: 'ንድሕነት፣ ነቲ ስክሪን ካብ isolator ኣጥፍእዎ፤ ኤሌክትሪክ ዘለዎ ካቢኔት ወይ power supply ኣይትኽፈቱ። ናይ ውሽጢ ጽገና ብብቑዕ ቴክኒሻን ክግበር ኣለዎ። ንመጀመርታ ምርመራ ሞዴል ፍርያት፣ ስእሊ/ቪድዮ ጸገምን መዓስ ከም ዝጀመረን ስደዱ።',
    outdoor: 'ናይ ደገ LED መስፈርታት ኣብ ርሕቀት ምርኣይ፣ ጸሓይ፣ ኩነታት ኣየር፣ ሕጊ ከባቢ፣ ጸቕጢ ንፋስን መእተዊ ጽገናን ይምርኮሱ። ብርሃን፣ መከላኸሊ፣ ክልል ሙቐትን መዋቕርን ብሰነድ ፍርያትን ገምጋም ቦታን ኣረጋግጹ።',
    camera: 'ውጽኢት ካሜራ ኣብ refresh/PWM ባህሪ ፓነል፣ scan፣ shutter፣ frame rateን ብርሃንን ይምርኮስ። ንኹሉ ካሜራ ዘረጋግጽ ሓደ ቁጽሪ refresh የለን። ሰነድ ፍርያት ርኣዩ፣ ብዝተመርጸ ካሜራ ፈትኑ።',
    technology: 'SMD ናይ LED package ዓይነት ይገልጽ፤ COBን GOBን ዝተፈላለዩ ናይ ሞጁል ህንጸት/መከላኸሊ ኣገባባት እዮም፣ ብቐጥታ ዝነጻጸሩ ደረጃታት ኣይኮኑን። ፒች፣ ብርሃን፣ ርእይቶ፣ refresh፣ መከላኸሊ፣ ጽገና፣ ውሕስነትን ሓይልን ኣብ ሰነድ ፍርያት ኣነጻጽሩ።',
    general: 'ብዛዕባ ስፍሓት ስክሪን፣ ንጽጽር ፍርያት፣ ውጥን ተኸላ፣ መርመራ ጸገምን ዋጋ ምድላውን ክሕግዝ እኽእል። ቦታ፣ ስፍሓት፣ ርሕቀት ምርኣይ፣ ናይ ውሽጢ/ደገ ኣጠቓቕማን ካሜራን ግለጹ። ግምትን ዝተረጋገጸ ዳታ ፍርያትን እፈልዮም።',
    quoteChip: 'ዋጋ ሕተቱ',
    calculatorChip: 'ስሌት ስክሪን',
    maintenanceChip: 'ገጽ ጽገና',
    whatsappChip: 'DemaQ WhatsApp'
  },
  so: {
    calculation: 'Qiyaasta qorshaynta shaashadda: {width} m × {height} m = {area} m².\n• Pixel pitch la qiyaasay: P{pitch} (ku xaqiiji badeecadda la doortay).\n• Shabakadda pixels-ka ee xisaabta: qiyaastii {resW} × {resH} px ({pixels} pixels). Xallinta dhabta ahi waxay ku xiran tahay modules-ka iyo habaynta kabinnada.\n• Tani waa qiyaas cabbir oo keliya, ma aha qiime ama naqshad koronto. Tirada kabinnada, awoodda, ilaalinta iyo qaab-dhismeedka waa in lagu xaqiijiyaa datasheet-ka iyo qiimayn goobta ah.',
    power: 'Isticmaalka korontada LED-ku wuxuu ku xiran yahay nooca panel-ka, iftiinka, nuxurka iyo xaaladda shaqada. Adeegso xogta W/m² ee caadiga iyo tan ugu badan ee soo-saaraha badeecadda la doortay. Khabiir koronto oo aqoon leh ha xaqiijiyo feeder-ka, breaker-ka, grounding-ka iyo generator-ka iyadoo la eegayo datasheet-ka iyo goobta.',
    pricing: 'Qiime sax ah wuxuu u baahan yahay cabbirka shaashadda, pixel pitch, isticmaalka gudaha/dibadda, processing, qaab-dhismeed, gaarsiin, rakibid iyo canshuur. Waxaan kaa caawin karaa diyaarinta faahfaahinta, balse halkan kama xaqiijin karo qiime hadda jira ama waqtiga jawaabta. Isticmaal foomka qiimeynta ama la xiriir DemaQ.',
    repair: 'Badbaado awgeed, ka dami shaashadda isolator-keeda; ha furin kabin ama power supply koronto ku jirto. Dayactirka korontada gudaha ha sameeyo farsamayaqaan aqoon leh. Si baaritaan loo bilaabo, soo dir nooca badeecadda, sawir/fiidiyowga ciladda iyo goorta ay bilaabatay.',
    outdoor: 'Shuruudaha LED-ka dibaddu waxay ku xiran yihiin masaafada daawashada, qorraxda, cimilada, xeerarka deegaanka, dabaysha iyo helitaanka dayactirka. Iftiinka, ilaalinta biyaha/boodhka, heerkulka iyo qaab-dhismeedka ka xaqiiji datasheet-ka iyo qiimayn goobta ah.',
    camera: 'Natiijada kamaraddu waxay ku xiran tahay refresh/PWM-ka panel-ka, scan configuration, shutter, frame rate iyo iftiinka. Hal tiro refresh ah ma dammaanad qaaddo muuqaal aan flicker lahayn. Hubi datasheet-ka badeecadda kuna tijaabi kamaradda iyo dejimaha la adeegsanayo.',
    technology: 'SMD wuxuu tilmaamaa nooca LED package-ka; COB iyo GOB waxay tilmaamayaan habab kala duwan oo dhismaha/ilaalinta module-ka ah, mana aha qiimayn toos ah oo la is barbar dhigo. Datasheet-ka badeecadda ka barbar dhig pitch, iftiin, viewing angle, refresh, ilaalin, dayactir, dammaanad iyo koronto.',
    general: 'Waxaan kaa caawin karaa cabbirka shaashadda, isbarbardhigga badeecadaha, qorshaha rakibidda, baaritaanka ciladda iyo diyaarinta qiimeynta. Sheeg goobta, ballaca × dhererka, masaafada daawashada, isticmaalka gudaha/dibadda iyo baahida kamaradda. Qiyaasta ayaan ka sooci doonaa xogta badeecadda ee la xaqiijiyey.',
    quoteChip: 'Dalbo qiimeyn',
    calculatorChip: 'Xisaabiyaha shaashadda',
    maintenanceChip: 'Dayactirka fur',
    whatsappChip: 'WhatsApp DemaQ'
  },
  ar: {
    calculation: 'تقدير أولي لأبعاد الشاشة: {width} م × {height} م = {area} م².\n• كثافة البكسل المفترضة: P{pitch} (يرجى مطابقتها مع المنتج المختار).\n• شبكة البكسل النظرية: نحو {resW} × {resH} بكسل ({pixels} بكسل). تعتمد الدقة الفعلية على تخطيط الوحدات والخزائن.\n• هذا تقدير هندسي للأبعاد فقط، وليس عرض سعر أو تصميمًا كهربائيًا. يجب تحديد عدد الخزائن والطاقة والحماية والهيكل من ورقة بيانات المنتج وتقييم الموقع.',
    power: 'يعتمد استهلاك شاشة LED على طراز اللوحة ومستوى السطوع والمحتوى وظروف التشغيل. استخدم قيم W/m² القصوى والنموذجية من ورقة بيانات المنتج المحدد. يجب أن يراجع كهربائي مؤهل التغذية والقاطع والتأريض والمولد وفقًا للبيانات وظروف الموقع.',
    pricing: 'يتطلب عرض السعر الموثوق أبعاد الشاشة وكثافة البكسل والاستخدام الداخلي أو الخارجي والمعالجة والهيكل والتوصيل والتركيب والضرائب. يمكنني المساعدة في إعداد المواصفات، لكن لا يمكنني تأكيد سعر حالي أو موعد للرد هنا. استخدم نموذج طلب السعر أو تواصل مع DemaQ.',
    repair: 'للسلامة، افصل الشاشة من مفتاح العزل ولا تفتح خزانة أو مزود طاقة موصولًا بالكهرباء. يجب أن ينفذ فني مؤهل الإصلاحات الكهربائية الداخلية. أرسل طراز المنتج وصورة/مقطعًا للعطل ووقت بدايته للمساعدة في التشخيص الأولي.',
    outdoor: 'تعتمد مواصفات شاشة LED الخارجية على مسافة المشاهدة وأشعة الشمس والطقس واللوائح المحلية وأحمال الرياح وإمكانية الصيانة. تحقق من السطوع والحماية من العوامل البيئية ونطاق الحرارة والهيكل في ورقة بيانات المنتج ومن خلال تقييم موقع مؤهل.',
    camera: 'يعتمد أداء التصوير على سلوك refresh/PWM الفعلي للوحة وإعداد المسح والغالق ومعدل الإطارات والسطوع. لا توجد قيمة refresh واحدة تضمن تصويرًا خاليًا من الوميض. راجع ورقة بيانات المنتج واختبره بالكاميرا والإعدادات المطلوبة.',
    technology: 'يشير SMD إلى نوع حزمة LED؛ أما COB وGOB فيصفان طريقتين مختلفتين لبناء الوحدة أو حمايتها، وليستا تصنيفين قابلين للمقارنة مباشرة. قارن ورقات بيانات المنتجات من حيث كثافة البكسل والسطوع وزاوية الرؤية والتحديث والحماية والصيانة والضمان والطاقة.',
    general: 'يمكنني المساعدة في تحديد أبعاد الشاشة ومقارنة المنتجات والتخطيط للتركيب وتشخيص الأعطال وإعداد طلب عرض سعر. اذكر الموقع والعرض × الارتفاع وأقرب مسافة مشاهدة والاستخدام الداخلي/الخارجي واحتياجات الكاميرا. سأميز بين التقدير والمواصفات المؤكدة للمنتج.',
    quoteChip: 'اطلب عرض سعر',
    calculatorChip: 'حاسبة الشاشة',
    maintenanceChip: 'صفحة الصيانة',
    whatsappChip: 'واتساب DemaQ'
  }
};

const validLanguage = (language: string): language is ChatbotLanguage =>
  language in COPY;

export function detectLanguage(text: string, currentLang = 'en'): ChatbotLanguage {
  if (/[\u0600-\u06FF]/.test(text)) return 'ar';
  if (/[\u1200-\u137F]/.test(text)) {
    if (currentLang === 'ti' || /ከመይ|እንታይ|ዋጋኡ|ክንደይ|ስክሪንካ|ጸብጽብ/.test(text)) return 'ti';
    return 'am';
  }
  if (/\b(sidee|maxaa|lacagta|shaashadda|fadlan|dayactir|qiimaha|qiyaas)\b/i.test(text)) return 'so';
  if (/\b(akkam|maaloo|meeqa|gatii|iskiriinii|shallagaa|humna|elektiriikii)\b/i.test(text)) return 'om';
  return validLanguage(currentLang) ? currentLang : 'en';
}

export function computeLedSpecs(width: number, height: number, pitchMm = 2.5): ChatbotSpecResult {
  if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0 || width > 100 || height > 100) {
    throw new RangeError('Screen dimensions must be greater than 0 and no larger than 100 meters.');
  }
  if (!Number.isFinite(pitchMm) || pitchMm < 0.5 || pitchMm > 20) {
    throw new RangeError('Pixel pitch must be between 0.5 mm and 20 mm.');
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

function extractPitch(text: string): number {
  const match = text.match(/\bp\s*([0-9]+(?:\.[0-9]+)?)\b/i);
  if (!match) return /\b(outdoor|billboard|dooh)\b/i.test(text) ? 3.9 : 2.5;
  const pitch = Number(match[1]);
  return Number.isFinite(pitch) && pitch >= 0.5 && pitch <= 20 ? pitch : 2.5;
}

export function getExtensiveChatbotReply(userQuery: string, currentLang = 'en'): ChatbotResponse {
  const lang = detectLanguage(userQuery, currentLang);
  const copy = COPY[lang];
  const query = userQuery.toLowerCase();
  const chips: ChatActionChip[] = [
    { label: copy.quoteChip, actionType: 'navigate', target: 'rfq' },
    { label: copy.calculatorChip, actionType: 'navigate', target: 'calculator' },
    { label: copy.maintenanceChip, actionType: 'navigate', target: 'maintenance' },
    { label: copy.whatsappChip, actionType: 'external', target: 'https://wa.me/251942992799' }
  ];

  if (/\b(price|pricing|cost|quote|quotation|proforma|ዋጋ|ግዢ|gatii|qiime|lacag|سعر|السعر)\b/i.test(query)) {
    return { reply: copy.pricing, chips };
  }
  if (/\b(repair|fix|broken|fault|dark module|dead pixel|maintenance|ጥገና|ብልሽት|suphaa|rakkoo|dayactir|cilad|إصلاح|عطل)\b/i.test(query)) {
    return { reply: copy.repair, chips };
  }
  if (/\b(power|electric|watt|kva|amp|voltage|breaker|generator|humna|koronto|ኤሌክትሪክ|ጀነሬተር|ኃይል|korontada|koronto|طاقة|كهرباء)\b/i.test(query)) {
    return { reply: copy.power, chips };
  }
  if (/\b(outdoor|outside|billboard|dooh|weatherproof|የውጭ|ውጭ|alatti|dibad|dibadda|خارجي|الطقس)\b/i.test(query)) {
    return { reply: copy.outdoor, chips };
  }
  if (/\b(camera|flicker|flickering|refresh|refresh rate|scanline|livestream|ካሜራ|ቪዲዮ|ሪፍሬሽ|kaamera|duub|kamarad|fiidiyow|كاميرا|وميض)\b/i.test(query)) {
    return { reply: copy.camera, chips };
  }
  if (/\b(smd|cob|gob|compare|difference|technology|packaging|ንጽጽር|ልዩነት|teknoolojii|garaagarummaa|farqiga|teknoolajiyada|مقارنة|الفرق)\b/i.test(query)) {
    return { reply: copy.technology, chips };
  }

  const dimensions = userQuery.match(/(\d+(?:\.\d+)?)\s*(?:x|×|\*|by|በ|fi|iyo)\s*(\d+(?:\.\d+)?)(?:\s*(?:m|meter|meters|ሜትር|mitira|mitir))?/i);
  if (dimensions) {
    const width = Number(dimensions[1]);
    const height = Number(dimensions[2]);
    if (width <= 0 || height <= 0 || width > 100 || height > 100) {
      return { reply: copy.general, chips };
    }

    const pitchMm = extractPitch(userQuery);
    const spec = computeLedSpecs(width, height, pitchMm);
    const values: Record<string, string> = {
      width: String(width),
      height: String(height),
      area: spec.area.toFixed(2),
      pitch: String(pitchMm),
      resW: spec.resW.toLocaleString(),
      resH: spec.resH.toLocaleString(),
      pixels: spec.totalPixels.toLocaleString()
    };
    const reply = copy.calculation.replace(/\{(\w+)\}/g, (placeholder, key: string) => values[key] ?? placeholder);
    return { reply, chips };
  }

  return { reply: copy.general, chips };
}
