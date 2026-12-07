import { defineSectionText } from '../sectionText';

/** Sector content is keyed by SECTOR_JOURNEYS id; technical spec values (pitch, packaging, controller, refresh) stay in English. */
export const sectorsText = defineSectionText({
  en: {
    tag: 'By sector',
    badge: 'Pick your sector',
    title: 'What we recommend for your sector',
    intro: 'Each kind of venue has different needs. Pick your sector to see the modules, controller and site notes we usually recommend. Prices are quoted on request by message or phone.',
    whatsapp: 'Message on WhatsApp',
    call: 'Call +251 942 992 799',
    clientFocus: 'Client focus: {role}',
    painPoint: 'The problem:',
    blueprint: 'What we recommend:',
    specsTitle: 'Recommended hardware specification',
    labels: {
      pitch: 'Optimal pitch',
      packaging: 'Packaging',
      refresh: 'Refresh rate',
      controller: 'Controller stack',
      environmental: 'Environmental',
      availability: 'Turnkey availability'
    },
    inStock48h: '48h in stock',
    import1421: '14–21 day import',
    localTitle: 'Ethiopian local operating realities addressed by DemaQ:',
    quotationTitle: 'Turnkey project quotation ({dims}):',
    quoteStatus: 'Quoted after an official request / direct WhatsApp message or call',
    quoteNote: 'Itemised proforma including 15% VAT, sent once the size and site are confirmed.',
    customize: 'Customize in calculator',
    request: 'Request {name} quote',
    sectors: {
      worship: {
        name: 'House of Worship', shortTitle: 'Churches & sanctuaries', targetRole: 'Pastors, media directors & church councils',
        headline: 'Stage backdrops with GOB surface protection',
        coreChallenge: 'Choir movement, handheld microphones, altar flowers and cleaning wipes damage diodes on standard SMD screens. Stage spotlights wash out weaker displays and spoil Sunday live streams.',
        solutionBlueprint: 'Glue-on-board (GOB) resin coat against knocks, 160° wide horizontal viewing for side aisles, and 7,680Hz refresh for broadcast camera shutters.',
        weatherRating: 'GOB coat against knocks and dust', leadTime: 'In stock in the Addis warehouse: 24–48 hours',
        factors: ['MeanWell 5V 60A surge suppression protects against Sunday-morning grid surges', 'A dual optical loop keeps the live sermon running even if one cable is cut', '3% free spare modules and a DemaQ technician on site for the first service'],
        warrantyNote: 'Includes NovaStar VX1000, steel frame, Addis delivery, 15% VAT; warranty terms in the written quote'
      },
      banking: {
        name: 'Banking & Corporate', shortTitle: 'Boardrooms & SOC', targetRole: 'CIOs, IT directors, bank executives & SOC managers',
        headline: 'Fine-pitch flip-chip COB screens for boardrooms and control rooms',
        coreChallenge: 'Executives sit within 1.5 m of boardroom walls, where visible pixel grids and fan noise cause fatigue. Command centers cannot tolerate even a second of downtime.',
        solutionBlueprint: 'Sub-millimeter flip-chip COB (chip-on-board) with no wire bonding, 10,000:1 contrast, cooler running and fanless, silent operation.',
        weatherRating: 'Fanless, silent & sealed', leadTime: '14–21 days custom air import',
        factors: ['Heat dissipation planned for Addis Ababa’s altitude (2,355 m)', 'Encrypted video processing compatible with multi-source video matrixing', 'Service agreement with a local technician; terms in the quote'],
        warrantyNote: 'Includes NovaPro UHD processor, gold-plated connectors, fanless power supplies & service agreement'
      },
      dooh: {
        name: 'Outdoor Commercial DOOH', shortTitle: 'Digital billboards & facades', targetRole: 'Media agency owners, real-estate developers & malls',
        headline: 'Outdoor screens readable in sunlight, with automatic dimming',
        coreChallenge: 'Direct equatorial sunlight makes standard screens unreadable, heavy rainy seasons corrode cheap modules, and night-time brightness has to be dimmed.',
        solutionBlueprint: 'High-brightness common-cathode outdoor modules that use less power, IP65 waterproof cabinets front and rear, a built-in light sensor, and Huidu 4G multi-screen cloud management.',
        weatherRating: 'IP65 weather- & dust-sealed', leadTime: 'P4.81 in stock (48h) or 21-day air import',
        factors: ['Steel structure designed for the site’s wind load', 'Light sensor lowers brightness automatically at night', 'Cloud scheduling lets you sell ad slots to many brands at once'],
        warrantyNote: 'Includes structural pylon calculations, 4G cluster gateway, IP65 cabinets & brightness calibration'
      },
      staging: {
        name: 'Concert & Event Staging', shortTitle: 'Rentals & concerts', targetRole: 'Event production companies, stage crews & touring teams',
        headline: 'Lightweight die-cast magnesium fast-lock touring cabinets',
        coreChallenge: 'Rigging and teardown are limited to a few hours, broadcast cameras need clean images without scan lines, and transport over rough roads damages cheap cabinets.',
        solutionBlueprint: 'Apex-Rental touring series with fast locks, -10° to +10° convex/concave curve locks, shock-absorbing flight cases and dual NovaStar VX-series controllers.',
        weatherRating: 'Drop-resistant & rain-shielded for touring', leadTime: 'In stock in the Addis warehouse: 24–48 hours',
        factors: ['Includes steel hanging beams, a ground-support stacking base and flight cases', 'Light cabinets a small crew can rig without cranes', 'Spare cabinets in Addis Ababa for emergency event backup'],
        warrantyNote: 'Includes fast-rig hanging bars, flight cases, dual backup controller racks & rigging training'
      },
      retail: {
        name: 'Luxury Retail & Hospitality', shortTitle: 'Hotels & showrooms', targetRole: 'Hotel managers, boutique owners & mall architects',
        headline: 'Slim magnetic front-service displays for curves and pillars',
        coreChallenge: 'Luxury interiors have no room for rear service corridors or visible cables. Screens must blend into columns, curved atriums and shop windows.',
        solutionBlueprint: 'Flexible silicone and magnetic front-service modules under 45 mm deep, good colour rendering and low-power common-cathode drivers.',
        weatherRating: 'Anti-glare indoor architectural', leadTime: 'P2.5 in stock in Addis or 18-day import',
        factors: ['Modules swap from the front with a vacuum tool, no rear access needed', 'A common-cathode power rail lowers operating costs on Ethiopian tariffs', 'Custom fitting around curved pillars in luxury properties'],
        warrantyNote: 'Includes magnetic front-service tool, architectural brackets, 15% VAT; warranty terms in the written quote'
      }
    }
  },
  am: {
    tag: 'ለደንበኛ ዘርፎች የተዘጋጁ ንድፎች',
    badge: 'በሚና ላይ የተመሰረተ መግቢያ',
    title: 'ለዘርፍዎ ፍላጎት የተቀረጸ',
    intro: 'እያንዳንዱ ተከላ የራሱ ቅድሚያዎች አሉት። ዘርፍዎን ይምረጡ እና የተዘጋጁ የሃርድዌር ንድፎችን፣ የኢትዮጵያ የቦታ ሁኔታዎችን እና የተሟሉ መፍትሄዎችን ይመልከቱ፤ ዋጋ በቀጥታ መልዕክት ወይም በስልክ ይሰጣል።',
    whatsapp: 'በWhatsApp ቀጥታ መልዕክት',
    call: 'ይደውሉ (+251 942 992 799)',
    clientFocus: 'የደንበኛ ትኩረት: {role}',
    painPoint: 'የዘርፉ ችግር:',
    blueprint: 'የDemaQ ሙሉ መፍትሄ:',
    specsTitle: 'የሚመከር የሃርድዌር ዝርዝር',
    labels: {
      pitch: 'ተስማሚ ፒች',
      packaging: 'የገጽ ጥበቃ',
      refresh: 'ሪፍሬሽ ሬት',
      controller: 'ቆጣጠሪ',
      environmental: 'የአካባቢ ጥበቃ',
      availability: 'የመገኘት ሁኔታ'
    },
    inStock48h: 'በክምችት 48 ሰዓት',
    import1421: 'በ14–21 ቀን የሚመጣ',
    localTitle: 'DemaQ የሚፈታቸው የኢትዮጵያ የሥራ ሁኔታዎች:',
    quotationTitle: 'የሙሉ ፕሮጀክት ዋጋ ({dims}):',
    quoteStatus: 'ዋጋ በኦፊሴላዊ ጥያቄ / በቀጥታ WhatsApp መልዕክት ወይም ጥሪ ይሰጣል',
    quoteNote: 'መጠኑና ቦታው ከተረጋገጠ በኋላ 15% ተ.እ.ታ ያካተተ ዝርዝር ፕሮፎርማ ይላካል።',
    customize: 'በማስያው ያስተካክሉ',
    request: 'የ{name} ዋጋ ይጠይቁ',
    sectors: {
      worship: {
        name: 'የአምልኮ ስፍራ', shortTitle: 'አብያተ ክርስቲያናት እና መቅደሶች', targetRole: 'ፓስተሮች፣ የሚዲያ ኃላፊዎች እና የቤተክርስቲያን ጉባኤዎች',
        headline: 'በGOB የገጽ ጥበቃ የተጠናከሩ የመድረክ ስክሪኖች',
        coreChallenge: 'የዘማሪዎች እንቅስቃሴ፣ ማይክሮፎኖች፣ የመሠዊያ አበቦች እና የጽዳት ጨርቆች በመደበኛ SMD ስክሪኖች ላይ ዳዮዶችን ያበላሻሉ። የመድረክ መብራቶች ደካማ ማሳያዎችን ያደበዝዛሉ፣ የእሁድ የቀጥታ ስርጭትንም ያበላሻሉ።',
        solutionBlueprint: 'የDemaQ Glue-On-Board (GOB) የኢፖክሲ ጥበቃ ከግጭት ይከላከላል፣ ለጎን ወንበሮች 160° ሰፊ የእይታ አንግል፣ እና ለብሮድካስት ካሜራዎች 7,680Hz ሪፍሬሽ።',
        weatherRating: 'ከግጭትና ከአቧራ የሚከላከል የGOB ሽፋን', leadTime: 'አዲስ አበባ መጋዘን በክምችት: 24–48 ሰዓት',
        factors: ['MeanWell 5V 60A የኃይል መከላከያ ከእሁድ ጠዋት የኃይል መዋዠቅ ይጠብቃል', 'ባለሁለት የፋይበር ዑደት አንድ ገመድ ቢቆረጥም የቀጥታ ስብከቱ እንዳይቋረጥ ያደርጋል', '3% ነፃ ተጨማሪ ሞጁሎች እና ለመጀመሪያው አገልግሎት የDemaQ ቴክኒሻን በቦታው'],
        warrantyNote: 'NovaStar VX1000፣ የብረት ፍሬም፣ አዲስ አበባ ውስጥ ማድረስ እና 15% ተ.እ.ታ ያካትታል፤ የዋስትና ውሉ በጽሑፍ ዋጋ ላይ ይገለጻል'
      },
      banking: {
        name: 'ባንክ እና ድርጅቶች', shortTitle: 'የስብሰባ ክፍሎች እና SOC', targetRole: 'የIT ኃላፊዎች፣ የባንክ ሥራ አስፈጻሚዎች እና የSOC ሥራ አስኪያጆች',
        headline: 'ለስብሰባ አዳራሾችና ለመቆጣጠሪያ ክፍሎች ጥቃቅን ፒች ያላቸው ፍሊፕ-ቺፕ COB ስክሪኖች',
        coreChallenge: 'ሥራ አስፈጻሚዎች ከስክሪኑ በ1.5 ሜትር ውስጥ ይቀመጣሉ፤ የሚታዩ ፒክስሎች እና የማቀዝቀዣ ድምፅ ድካም ያስከትላሉ። የማዘዣ ማዕከላት አንድ ሰከንድ መቋረጥ እንኳን መታገስ አይችሉም።',
        solutionBlueprint: 'ከሚሊሜትር በታች ፍሊፕ-ቺፕ COB (chip-on-board) ያለ ሽቦ ትስስር፣ 10,000:1 ንፅፅር፣ ቀዝቀዝ ያለ አሰራር እና ያለ ማቀዝቀዣ ጸጥ ያለ ሥራ።',
        weatherRating: 'ያለ ማቀዝቀዣ፣ ጸጥ ያለ እና የታሸገ', leadTime: 'በ14–21 ቀን በአየር በትዕዛዝ የሚመጣ',
        factors: ['በአዲስ አበባ ከፍታ (2,355 ሜ) ለሙቀት ማስወገድ የተቀረጸ', 'ከብዙ ምንጭ የቪዲዮ ማትሪክስ ጋር የሚሠራ የተመሰጠረ የቪዲዮ ፕሮሰሲንግ', 'ከአካባቢው ቴክኒሻን ጋር የአገልግሎት ስምምነት፤ ውሉ በዋጋ ማቅረቢያው ላይ'],
        warrantyNote: 'NovaPro UHD ፕሮሰሰር፣ በወርቅ የተለበጡ ማገናኛዎች፣ ያለ ማቀዝቀዣ የኃይል አቅራቢዎች እና የአገልግሎት ስምምነት ያካትታል'
      },
      dooh: {
        name: 'የውጭ የንግድ ማስታወቂያ (DOOH)', shortTitle: 'ዲጂታል ቢልቦርዶች እና የሕንፃ ገጽታዎች', targetRole: 'የሚዲያ ኤጀንሲ ባለቤቶች፣ የሪል እስቴት አልሚዎች እና የገበያ ማዕከላት',
        headline: 'በፀሐይ ብርሃን የሚነበቡ የውጪ ስክሪኖች ከራስ-ሰር ማደብዘዝ ጋር',
        coreChallenge: 'ቀጥተኛ የፀሐይ ብርሃን መደበኛ ስክሪኖችን የማይነበቡ ያደርጋል፣ ከባድ ዝናብ ርካሽ ሞጁሎችን ያበላሻል፣ በምሽትም ብሩህነት መቀነስ አለበት።',
        solutionBlueprint: 'አነስተኛ ኃይል የሚጠቀሙ ከፍተኛ ብሩህነት ያላቸው common-cathode የውጭ ሞጁሎች፣ ከፊትና ከኋላ IP65 ውሃ የማያስገቡ ካቢኔቶች፣ አብሮ የተሰራ የብርሃን ዳሳሽ እና የHuidu 4G ክላውድ አስተዳደር።',
        weatherRating: 'IP65 ከአየር ሁኔታ እና ከአቧራ የተጠበቀ', leadTime: 'P4.81 በክምችት (48 ሰዓት) ወይም በ21 ቀን በአየር የሚመጣ',
        factors: ['ለቦታው የንፋስ ጫና የተነደፈ የብረት መዋቅር', 'የብርሃን ሴንሰር በምሽት ብሩህነትን በራስ-ሰር ይቀንሳል', 'የክላውድ መርሐግብር የማስታወቂያ ቦታዎችን ለብዙ ብራንዶች በአንድ ጊዜ መሸጥ ያስችላል'],
        warrantyNote: 'የመዋቅር ስሌቶች፣ 4G መቆጣጠሪያ፣ IP65 ካቢኔቶች እና የብሩህነት ማስተካከያ ያካትታል'
      },
      staging: {
        name: 'ኮንሰርት እና የዝግጅት መድረክ', shortTitle: 'ኪራይ እና ኮንሰርቶች', targetRole: 'የዝግጅት አዘጋጆች፣ የመድረክ ሠራተኞች እና የጉብኝት ቡድኖች',
        headline: 'ቀላል ክብደት ያላቸው በፍጥነት የሚቆለፉ የማግኒዚየም የጉብኝት ካቢኔቶች',
        coreChallenge: 'ተከላ እና ማፍረስ በጥቂት ሰዓታት ውስጥ መጠናቀቅ አለበት፣ የብሮድካስት ካሜራዎች ያለ መስመር ንጹህ ምስል ይፈልጋሉ፣ መጥፎ መንገዶች ላይ ማጓጓዝም ርካሽ ካቢኔቶችን ያበላሻል።',
        solutionBlueprint: 'የApex-Rental የጉብኝት ተከታታይ በፍጥነት የሚቆለፍ፣ ከ-10° እስከ +10° የሚታጠፍ፣ ድንጋጤ የሚቋቋሙ ሳጥኖች እና ሁለት NovaStar VX ቆጣጠሪዎች ያለው።',
        weatherRating: 'ለጉዞ ከመውደቅ እና ከዝናብ የተጠበቀ', leadTime: 'አዲስ አበባ መጋዘን በክምችት: 24–48 ሰዓት',
        factors: ['የብረት ማንጠልጠያ ምሰሶዎችን፣ የመሬት መደርደሪያ እና የመጓጓዣ ሳጥኖችን ያካትታል', 'ቀላል ካቢኔቶች ጥቂት ሰዎች ያለ ክሬን እንዲገጥሙ ያስችላሉ', 'ለአደጋ ጊዜ ተጨማሪ ካቢኔቶች አዲስ አበባ ውስጥ ይገኛሉ'],
        warrantyNote: 'የማንጠልጠያ ብረቶች፣ የመጓጓዣ ሳጥኖች፣ ተጠባባቂ ቆጣጠሪዎች እና የተከላ ስልጠና ያካትታል'
      },
      retail: {
        name: 'የቅንጦት ሱቆች እና መስተንግዶ', shortTitle: 'ሆቴሎች እና ማሳያ ክፍሎች', targetRole: 'የሆቴል ሥራ አስኪያጆች፣ የሱቅ ባለቤቶች እና የገበያ ማዕከል አርክቴክቶች',
        headline: 'ለኩርባዎች እና ምሰሶዎች ቀጭን በማግኔት ከፊት የሚጠገኑ ማሳያዎች',
        coreChallenge: 'የቅንጦት ቦታዎች ለኋላ የጥገና መተላለፊያ ወይም ለሚታዩ ገመዶች ቦታ የላቸውም። ስክሪኖች ከምሰሶዎች፣ ከተጠማዘዙ አዳራሾች እና ከሱቅ መስኮቶች ጋር መዋሐድ አለባቸው።',
        solutionBlueprint: 'ከ45 ሚ.ሜ ያነሰ ውፍረት ያላቸው ተለዋዋጭ የሲሊኮን እና በማግኔት ከፊት የሚጠገኑ ሞጁሎች፣ ከፍተኛ የቀለም ትክክለኛነት እና አነስተኛ ኃይል የሚጠቀሙ common-cathode ድራይቨሮች።',
        weatherRating: 'ነጸብራቅ የሚከላከል የቤት ውስጥ ማሳያ', leadTime: 'P2.5 አዲስ አበባ በክምችት ወይም በ18 ቀን የሚመጣ',
        factors: ['በቫኪዩም መሣሪያ ሞጁሎች ከፊት ይቀየራሉ፤ ከኋላ መድረስ አያስፈልግም', 'common-cathode የኃይል መስመር በኢትዮጵያ ታሪፍ የሥራ ወጪን ይቀንሳል', 'በቅንጦት ሕንፃዎች ውስጥ በተጠማዘዙ ምሰሶዎች ዙሪያ ብጁ ተከላ'],
        warrantyNote: 'የማግኔት የፊት ጥገና መሣሪያ፣ የሕንፃ መያዣዎች እና 15% ተ.እ.ታ ያካትታል፤ የዋስትና ውሉ በጽሑፍ ዋጋ ላይ ይገለጻል'
      }
    }
  },
  om: {
    tag: 'Saganteessa damee maamilaa addaa',
    badge: 'Seensa gahee irratti hundaa’e',
    title: 'Fedhii industirii keessaniif kan qophaa’e',
    intro: 'Dhaabbiin hundi dursa mataa isaa qaba. Saganteessa meeshaa, haala dirree Itoophiyaa fi furmaata guutuu ilaaluuf damee keessan filadhaa; gatiin ergaa kallattii ykn bilbilaan kennama.',
    whatsapp: 'Ergaa WhatsApp kallattii',
    call: 'Bilbilaa (+251 942 992 799)',
    clientFocus: 'Xiyyeeffannaa maamilaa: {role}',
    painPoint: 'Rakkoo industirii:',
    blueprint: 'Furmaata guutuu DemaQ:',
    specsTitle: 'Ibsa meeshaa gorfamu',
    labels: {
      pitch: 'Pitch mijataa',
      packaging: 'Eegumsa gubbaa',
      refresh: 'Refresh rate',
      controller: 'Controller',
      environmental: 'Eegumsa naannoo',
      availability: 'Argamuu'
    },
    inStock48h: 'Kuusaa keessa sa’aatii 48',
    import1421: 'Guyyaa 14–21 keessatti galfama',
    localTitle: 'Haala hojii Itoophiyaa DemaQ furu:',
    quotationTitle: 'Gatii pirojektii guutuu ({dims}):',
    quoteStatus: 'Gaaffii seera qabeessaan / ergaa WhatsApp kallattii ykn bilbilaan kennama',
    quoteNote: 'Erga hammi fi bakki mirkanaa’ee booda proformaan bal’inaan ibsame VAT 15% dabalatee ni ergama.',
    customize: 'Shallagdutti sirreessi',
    request: 'Gatii {name} gaafadhu',
    sectors: {
      worship: {
        name: 'Mana Waaqeffannaa', shortTitle: 'Mana kiristaanaa fi iddoo qulqulluu', targetRole: 'Paastaroota, hoggantoota miidiyaa fi koree waldaa',
        headline: 'Iskiriinii waltajjii eegumsa gubbaa GOB qabu',
        coreChallenge: 'Sochiin faarfattootaa, maayikiroofoonii, abaaboon fi huccuun qulqulleessaa daayoodii iskiriinii SMD idilee ni miidhu. Ifni waltajjii agarsiisa laafaa ni dhoksa, tamsaasa kallattii Dilbataa ni balleessa.',
        solutionBlueprint: 'Eegumsa epoxy Glue-On-Board (GOB) DemaQ rukuttaa irraa ittisu, mul’ata bal’aa 160° teessoo cinaaf, fi refresh 7,680Hz kaameraa tamsaasaatiif.',
        weatherRating: 'Uffisa GOB rukuttaa fi awwaara ittisu', leadTime: 'Kuusaa Finfinnee keessa: sa’aatii 24–48',
        factors: ['Ittisni humnaa MeanWell 5V 60A jijjiirama humnaa ganama Dilbataa irraa eega', 'Marsaan faayibarii lama yoo kebliin tokko cite illee lallaba kallattii hin addaan kutu', 'Moojulii dabalataa 3% bilisaa fi teeknishaanii DemaQ tajaajila jalqabaatiif bakka irratti'],
        warrantyNote: 'NovaStar VX1000, gaaddisa sibiilaa, geejjiba Finfinnee fi VAT 15% of keessatti qaba; haalli wabii gatii barreeffamaa irratti ibsama'
      },
      banking: {
        name: 'Baankii fi Dhaabbilee', shortTitle: 'Kutaa walgahii fi SOC', targetRole: 'Hoggantoota IT, hoji-gaggeessitoota baankii fi bulchitoota SOC',
        headline: 'Iskiriinii COB flip-chip pitch xixiqqaa kutaa walgahii fi to’annootiif',
        coreChallenge: 'Hoji-gaggeessitoonni iskiriinii irraa meetira 1.5 keessa taa’u; pikseliin mul’atuu fi sagaleen qorraa dadhabbii fida. Wiirtuun ajajaa sekondii tokkoof illee dhaabbachuu hin danda’u.',
        solutionBlueprint: 'COB flip-chip millimeetira gadii walitti hidhiinsa shiboo malee, walfaallaa 10,000:1, hojii qabbanaawaa fi qorraa malee callisaan hojjetu.',
        weatherRating: 'Qorraa malee, callisaa fi cufamaa', leadTime: 'Guyyaa 14–21 keessatti xiyyaaraan ajajaan galfama',
        factors: ['Ol’aanaa Finfinnee (meetira 2,355) irratti ho’a baasuuf kan qophaa’e', 'Video processing iccitiin eegame matrix viidiyoo madda hedduu waliin hojjetu', 'Waliigaltee tajaajilaa teeknishaanii naannoo waliin; haalli gatii irratti'],
        warrantyNote: 'Processor NovaPro UHD, walqabsiistota warqee, madda humnaa qorraa malee fi waliigaltee tajaajilaa of keessatti qaba'
      },
      dooh: {
        name: 'Beeksisa Daldalaa Alaa (DOOH)', shortTitle: 'Billboordii dijitaalaa fi fuula gamoo', targetRole: 'Abbootii ejansii miidiyaa, misoomsitoota qabeenyaa fi gabaa daldalaa',
        headline: 'Iskiriinii alaa aduu keessatti dubbifamu, of-danda’ee dimmisu',
        coreChallenge: 'Aduun kallattii iskiriinii idilee dubbisuu dadhabsiisa, roobni cimaan moojulii gatii gadii ni balleessa, halkan immoo ifni hir’isuu qaba.',
        solutionBlueprint: 'Moojulii alaa common-cathode ifa olaanaa humna xiqqaa fayyadaman, kaabineetii IP65 bishaan hin seensifne fuulaa fi duubaan, sensarii ifaa ijaarame fi bulchiinsa cloud Huidu 4G.',
        weatherRating: 'IP65 qilleensaa fi awwaara irraa eegame', leadTime: 'P4.81 kuusaa keessa (sa’aatii 48) ykn guyyaa 21 xiyyaaraan',
        factors: ['Caasaa sibiilaa dhiibbaa bubbee bakka sanaatiif qophaa’e', 'Sensarri ifaa halkan ifa of-danda’ee gadi buusa', 'Sagantaan cloud bakka beeksisaa maqaalee hedduuf yeroo tokkotti gurguruu dandeessisa'],
        warrantyNote: 'Shallaggii caasaa, karra 4G, kaabineetii IP65 fi sirreeffama ifaa of keessatti qaba'
      },
      staging: {
        name: 'Konsartii fi Waltajjii Sagantaa', shortTitle: 'Kiraa fi konsartii', targetRole: 'Dhaabbilee qopheessitoota sagantaa, hojjettoota waltajjii fi garee imalaa',
        headline: 'Kaabineetii imalaa magniiziyeemii salphaa dafee cufamu',
        coreChallenge: 'Dhaabuu fi buqqisuun sa’aatii muraasa keessatti xumuramuu qaba, kaameraan tamsaasaa suuraa sarara malee barbaada, karaan hamaan immoo kaabineetii gatii gadii ni miidha.',
        solutionBlueprint: 'Tartiiba imalaa Apex-Rental cufaa saffisaa, goommii -10° hanga +10°, saanduqa rukuttaa dandamatu fi controller NovaStar VX lama qabu.',
        weatherRating: 'Imalaaf kufaatii fi rooba irraa eegame', leadTime: 'Kuusaa Finfinnee keessa: sa’aatii 24–48',
        factors: ['Utubaa fannisaa sibiilaa, bu’uura lafaa fi saanduqa geejjibaa of keessatti qaba', 'Kaabineetiin salphaan namoota muraasaaf kireenii malee dhaabuu dandeessisa', 'Kaabineetiin dabalataa haala ariifachiisaaf Finfinnee keessa jira'],
        warrantyNote: 'Sibiila fannisaa, saanduqa geejjibaa, controller duubaa fi leenjii dhaabbii of keessatti qaba'
      },
      retail: {
        name: 'Suuqii Qananii fi Keessummeessa', shortTitle: 'Hoteelota fi bakka agarsiisaa', targetRole: 'Bulchitoota hoteelaa, abbootii suuqii fi arkitektoota gabaa daldalaa',
        headline: 'Agarsiisa qal’aa maagneetiin fuula duraan suphamu goommii fi utubaaf',
        coreChallenge: 'Bakkeewwan qananii karaa suphaa duubaa ykn kebila mul’atuuf iddoo hin qaban. Iskiriiniin utubaa, galma goommaa fi foddaa suuqii waliin walsimuu qaba.',
        solutionBlueprint: 'Moojulii silikoonii jiidhaa fi maagneetiin fuula duraan suphaman furdinni isaanii mm 45 gadi, sirrummaa halluu olaanaa fi draayivara common-cathode humna xiqqaa.',
        weatherRating: 'Agarsiisa keessaa calaqqee ittisu', leadTime: 'P2.5 Finfinnee kuusaa keessa ykn guyyaa 18 keessatti galfama',
        factors: ['Meeshaa vaakuumiitiin moojuliin fuula duraan jijjiiramu; duubaan dhaquun hin barbaachisu', 'Sararri humnaa common-cathode baasii hojii taarifa Itoophiyaa irratti hir’isa', 'Utubaalee goommaa gamoowwan qananii keessatti dhaabbii addaa'],
        warrantyNote: 'Meeshaa suphaa fuula duraa maagneetii, qabduu gamoo fi VAT 15% of keessatti qaba; haalli wabii gatii barreeffamaa irratti ibsama'
      }
    }
  },
  ti: {
    tag: 'ንዘርፍታት ዓማዊል ዝተዳለዉ ንድፍታት',
    badge: 'ብዕዮ ዝተመስረተ መእተዊ',
    title: 'ንድሌት ዘርፍኹም ዝተቐረጸ',
    intro: 'ነፍሲ ወከፍ ተኸላ ናቱ ቀዳምነታት ኣለዎ። ዝተዳለዉ ንድፍታት ሃርድዌር፣ ኩነታት ቦታ ኢትዮጵያን ምሉኣት ፍታሓትን ንምርኣይ ዘርፍኹም ምረጹ፤ ዋጋ ብቐጥታ መልእኽቲ ወይ ብተሌፎን ይወሃብ።',
    whatsapp: 'ቀጥታ መልእኽቲ WhatsApp',
    call: 'ደውሉ (+251 942 992 799)',
    clientFocus: 'ትኹረት ዓሚል: {role}',
    painPoint: 'ጸገም ዘርፊ:',
    blueprint: 'ምሉእ ፍታሕ DemaQ:',
    specsTitle: 'ዝምከር ዝርዝር ሃርድዌር',
    labels: {
      pitch: 'ዝሰማማዕ ፒች',
      packaging: 'ሓለዋ ገጽ',
      refresh: 'ሪፍሬሽ ሬት',
      controller: 'መቆጻጸሪ',
      environmental: 'ሓለዋ ከባቢ',
      availability: 'ተረኽቦ'
    },
    inStock48h: 'ኣብ ክምችት 48 ሰዓት',
    import1421: 'ኣብ 14–21 መዓልቲ ዝመጽእ',
    localTitle: 'DemaQ ዝፈትሖም ኩነታት ስራሕ ኢትዮጵያ:',
    quotationTitle: 'ዋጋ ምሉእ ፕሮጀክት ({dims}):',
    quoteStatus: 'ብወግዓዊ ሕቶ / ብቐጥታ መልእኽቲ WhatsApp ወይ ብጻውዒት ይወሃብ',
    quoteNote: 'ዓቐንን ቦታን ምስ ተረጋገጸ 15% ቫት ዘጠቓለለ ዝርዝራዊ ፕሮፎርማ ይለኣኽ።',
    customize: 'ብመስልዒ ኣመዓራርዩ',
    request: 'ዋጋ {name} ሕተቱ',
    sectors: {
      worship: {
        name: 'ቤት ኣምልኾ', shortTitle: 'ኣብያተ ክርስትያንን መቕደሳትን', targetRole: 'ፓስተራት፣ ሓለፍቲ ሚድያን ጉባኤታት ቤተ ክርስትያንን',
        headline: 'ብGOB ሓለዋ ገጽ ዝተደልደሉ ስክሪናት መድረኽ',
        coreChallenge: 'ምንቅስቓስ ዘመርቲ፣ ማይክሮፎናት፣ ዕምባባታት መሰውኢን ጨርቂ ምጽራይን ኣብ ልሙዳት SMD ስክሪናት ዳዮዳት የበላሽዉ። መብራህቲ መድረኽ ድኹማት ምርኢታት የደብዝዝ፣ ቀጥታዊ ፈነወ ሰንበት ድማ የበላሽው።',
        solutionBlueprint: 'ናይ DemaQ Glue-On-Board (GOB) ሓለዋ ኢፖክሲ ካብ ግጭት ይከላኸል፣ ን ጎናዊ መንበራት 160° ሰፊሕ ትርኢት፣ ንካሜራታት ብሮድካስት ድማ 7,680Hz ሪፍሬሽ።',
        weatherRating: 'ካብ ግጭትን ደሮናን ዝከላኸል ሽፋን GOB', leadTime: 'ኣብ መኽዘን ኣዲስ ኣበባ ክምችት: 24–48 ሰዓት',
        factors: ['MeanWell 5V 60A መከላኸሊ ሓይሊ ካብ ናይ ሰንበት ንጉሆ ምንቅጥቃጥ ሓይሊ ይከላኸል', 'ክልተ ፋይበር ዑደት ሓደ ገመድ እንተተቖርጸ እውን ቀጥታዊ ስብከት ከይቋረጽ ይገብር', '3% ብነጻ ተወሳኺ ሞጁላትን ንመጀመርታ ኣገልግሎት ቴክኒሻን DemaQ ኣብ ቦታን'],
        warrantyNote: 'NovaStar VX1000፣ ናይ ሓጺን ፍሬም፣ ምብጻሕ ኣብ ኣዲስ ኣበባ፣ 15% ቫትን የጠቓልል፤ ውዕል ውሕስነት ኣብ ጽሑፍ ዋጋ ይግለጽ'
      },
      banking: {
        name: 'ባንክን ትካላትን', shortTitle: 'ክፍልታት ኣኼባን SOCን', targetRole: 'ሓለፍቲ IT፣ ፈጻሚታት ባንክን ኣመሓደርቲ SOCን',
        headline: 'ንኣዳራሽ ኣኼባን ክፍልታት ቍጽጽርን ደቂቕ ፒች ዘለዎም ፍሊፕ-ቺፕ COB ስክሪናት',
        coreChallenge: 'ፈጻሚታት ካብ ስክሪን ኣብ ውሽጢ 1.5 ሜትር ይቕመጡ፤ ዝረኣዩ ፒክስላትን ድምጺ ማራወጽን ድኻም የምጽኡ። ማእከላት ትእዛዝ ሓንቲ ካልኢት ምቁራጽ እውን ክጻወሩ ኣይክእሉን።',
        solutionBlueprint: 'ትሕቲ ሚሊሜትር ፍሊፕ-ቺፕ COB (chip-on-board) ብዘይ ምትእስሳር ገመድ፣ 10,000:1 ፍልልይ ሕብሪ፣ ዝዝሕል ኣሰራርሓን ብዘይ ማራወጽ ስቕ ዝበለ ስራሕን።',
        weatherRating: 'ብዘይ ማራወጽ፣ ስቕ ዝበለን ዝተዓጽወን', leadTime: 'ኣብ 14–21 መዓልቲ ብነፋሪት ብትእዛዝ ዝመጽእ',
        factors: ['ኣብ ብራኸ ኣዲስ ኣበባ (2,355 ሜ) ንምውጻእ ሙቐት ዝተቐረጸ', 'ምስ ብዙሕ ምንጪ ቪድዮ ማትሪክስ ዝሰርሕ ዝተሰወረ ቪድዮ ፕሮሰሲንግ', 'ስምምዕ ኣገልግሎት ምስ ከባቢያዊ ቴክኒሻን፤ ውዕሉ ኣብ ዋጋ'],
        warrantyNote: 'NovaPro UHD ፕሮሰሰር፣ ብወርቂ ዝተለበጡ መራኸቢታት፣ ብዘይ ማራወጽ መሃብቲ ሓይልን ስምምዕ ኣገልግሎትን የጠቓልል'
      },
      dooh: {
        name: 'ናይ ደገ ንግዳዊ ምልክታ (DOOH)', shortTitle: 'ዲጂታል ቢልቦርድታትን ገጻት ህንጻን', targetRole: 'ወነንቲ ኤጀንሲ ሚድያ፣ ሰራሕቲ ንብረትን ማእከላት ዕዳጋን',
        headline: 'ኣብ ብርሃን ጸሓይ ዝንበቡ ናይ ደገ ስክሪናት ምስ ባዕሉ ምድብዛዝ',
        coreChallenge: 'ቀጥታ ብርሃን ጸሓይ ልሙዳት ስክሪናት ዘይንበቡ ይገብር፣ ከቢድ ዝናብ ሕሱራት ሞጁላት የበላሽው፣ ብለይቲ ድማ ብርሃን ክንክይ ኣለዎ።',
        solutionBlueprint: 'ውሑድ ሓይሊ ዝጥቀሙ ልዑል ብርሃን ዘለዎም common-cathode ናይ ደገ ሞጁላት፣ ቅድምን ድሕሪትን IP65 ማይ ዘይሰግሮም ካቢኔታት፣ ዝተሃንጸ መለለዪ ብርሃንን ምሕደራ ክላውድ Huidu 4Gን።',
        weatherRating: 'IP65 ካብ ኩነታት ኣየርን ደሮናን ዝተሓለወ', leadTime: 'P4.81 ኣብ ክምችት (48 ሰዓት) ወይ ብ21 መዓልቲ ብነፋሪት',
        factors: ['ንጸቕጢ ንፋስ ናይቲ ቦታ ዝተዳለወ መዋቕር ሓጺን', 'ሰንሰር ብርሃን ብለይቲ ብርሃን ባዕሉ የንኪ', 'መደብ ክላውድ ቦታታት ምልክታ ንብዙሓት ብራንድታት ብሓደ ግዜ ንምሻጥ የኽእል'],
        warrantyNote: 'ስሌታት መዋቕር፣ 4G መቆጻጸሪ፣ IP65 ካቢኔታትን ምስትኽኻል ብርሃንን የጠቓልል'
      },
      staging: {
        name: 'ኮንሰርትን መድረኽ ፍጻመን', shortTitle: 'ኪራይን ኮንሰርታትን', targetRole: 'ትካላት ኣዳለውቲ ፍጻመ፣ ሰራሕተኛታት መድረኽን ጉጅለታት ዑደትን',
        headline: 'ፎኲስ ብቕልጡፍ ዝዕጸዉ ናይ ማግኒዝየም ካቢኔታት ዑደት',
        coreChallenge: 'ምትካልን ምፍራስን ኣብ ውሑዳት ሰዓታት ክዛዘም ኣለዎ፣ ካሜራታት ብሮድካስት ብዘይ መስመር ንጹህ ስእሊ የድልዮም፣ ሕማቕ ጽርግያ ድማ ሕሱራት ካቢኔታት የበላሽው።',
        solutionBlueprint: 'ተኸታታሊ ዑደት Apex-Rental ብቕልጡፍ ዝዕጸው፣ ካብ -10° ክሳብ +10° ዝጥወ፣ ስንባደ ዝጻወሩ ሳንዱቓትን ክልተ NovaStar VX መቆጻጸርትን ዘለዎ።',
        weatherRating: 'ንዑደት ካብ ምውዳቕን ዝናብን ዝተሓለወ', leadTime: 'ኣብ መኽዘን ኣዲስ ኣበባ ክምችት: 24–48 ሰዓት',
        factors: ['ናይ ሓጺን መንጠልጠሊ፣ መሰረት መሬትን ሳንዱቓት መጓዓዝያን የጠቓልል', 'ፉኹሳት ካቢኔታት ውሑዳት ሰባት ብዘይ ክሬን ክተኽሉ የኽእሉ', 'ንህጹጽ ግዜ ተወሰኽቲ ካቢኔታት ኣብ ኣዲስ ኣበባ ይርከቡ'],
        warrantyNote: 'ሓጺን መንጠልጠሊ፣ ሳንዱቓት መጓዓዝያ፣ ተጠባባቒ መቆጻጸርትን ስልጠና ተኸላን የጠቓልል'
      },
      retail: {
        name: 'ቅንጡ ድኳናትን መስተንግዶን', shortTitle: 'ሆቴላትን መርኣዪ ክፍልታትን', targetRole: 'ኣመሓደርቲ ሆቴል፣ ወነንቲ ድኳንን ኣርክቴክታት ማእከል ዕዳጋን',
        headline: 'ንጥውያትን ዓንድታትን ቀጠንቲ ብማግኔት ካብ ቅድሚት ዝዕረዩ ምርኢታት',
        coreChallenge: 'ቅንጡ ቦታታት ንናይ ድሕሪት መገዲ ጽገና ወይ ንዝረኣዩ ገመዳት ቦታ የብሎምን። ስክሪናት ምስ ዓንድታት፣ ዝተጠውዩ ኣዳራሻትን መሳኹቲ ድኳንን ክዋሃሃዱ ኣለዎም።',
        solutionBlueprint: 'ትሕቲ 45 ሚ.ሜ ረቂቕ ዝኾኑ ተዓጻጻፍቲ ናይ ሲሊኮንን ብማግኔት ካብ ቅድሚት ዝዕረዩን ሞጁላት፣ ልዑል ትኽክለኛነት ሕብሪን ውሑድ ሓይሊ ዝጥቀሙ common-cathode ድራይቨራትን።',
        weatherRating: 'ነጸብራቕ ዝከላኸል ናይ ውሽጢ ምርኢት', leadTime: 'P2.5 ኣብ ኣዲስ ኣበባ ክምችት ወይ ኣብ 18 መዓልቲ ዝመጽእ',
        factors: ['ብመሳርሒ ቫኩም ሞጁላት ካብ ቅድሚት ይቕየሩ፤ ብድሕሪት ምብጻሕ ኣየድልን', 'common-cathode መስመር ሓይሊ ኣብ ታሪፍ ኢትዮጵያ ወጻኢ ስራሕ ይንክዮ', 'ኣብ ቅንጡ ህንጻታት ኣብ ዙርያ ዝተጠውዩ ዓንድታት ፍሉይ ተኸላ'],
        warrantyNote: 'ብማግኔት ናይ ቅድሚት መዐረዪ መሳርሒ፣ መትሓዚታት ህንጻ፣ 15% ቫትን የጠቓልል፤ ውዕል ውሕስነት ኣብ ጽሑፍ ዋጋ ይግለጽ'
      }
    }
  },
  so: {
    tag: 'Qorshayaal loogu talagalay qaybaha macaamiisha',
    badge: 'Bilow ku salaysan doorka',
    title: 'Loogu talagalay baahiyaha warshaddaada',
    intro: 'Rakibaad kasta waxay leedahay mudnaan u gaar ah. Dooro qaybtaada si aad u aragto qorshayaasha qalabka, xaaladaha goobaha Itoobiya iyo xalalka dhammaystiran; qiimaha waxaa lagu bixiyaa fariin toos ah ama taleefan.',
    whatsapp: 'Fariin toos ah oo WhatsApp ah',
    call: 'Wac (+251 942 992 799)',
    clientFocus: 'Diiradda macmiilka: {role}',
    painPoint: 'Dhibaatada warshadda:',
    blueprint: 'Xalka dhammaystiran ee DemaQ:',
    specsTitle: 'Faahfaahinta qalabka la soo jeediyey',
    labels: {
      pitch: 'Pitch-ka ku habboon',
      packaging: 'Ilaalinta dusha',
      refresh: 'Refresh rate',
      controller: 'Controller-ka',
      environmental: 'Ilaalinta deegaanka',
      availability: 'Helitaanka'
    },
    inStock48h: 'Waa diyaar 48 saacadood',
    import1421: 'Keenis 14–21 maalmood',
    localTitle: 'Xaaladaha shaqada Itoobiya ee DemaQ xalliso:',
    quotationTitle: 'Qiimaynta mashruuca dhammaystiran ({dims}):',
    quoteStatus: 'Waxaa la bixiyaa codsi rasmi ah kadib / fariin WhatsApp toos ah ama wicitaan',
    quoteNote: 'Proforma faahfaahsan oo leh VAT 15% ayaa la diraa marka cabbirka iyo goobta la xaqiijiyo.',
    customize: 'Ku habee xisaabiyaha',
    request: 'Codso qiimaha {name}',
    sectors: {
      worship: {
        name: 'Goobta Cibaadada', shortTitle: 'Kaniisadaha iyo meelaha barakaysan', targetRole: 'Wadaaddada, maareeyayaasha warbaahinta iyo golayaasha kaniisadda',
        headline: 'Shaashadaha masraxa oo leh ilaalinta dusha GOB',
        coreChallenge: 'Dhaqdhaqaaqa kooxda heesaha, makarafoonada, ubaxyada meesha allabariga iyo maryaha nadiifinta waxay dhaawacaan diode-yada shaashadaha SMD ee caadiga ah. Nalalka masraxu waxay qariyaan shaashadaha daciifka ah, waxayna xumeeyaan baahinta tooska ah ee Axadda.',
        solutionBlueprint: 'Ilaalinta epoxy Glue-On-Board (GOB) ee DemaQ oo ka difaacda garaacista, muuqaal ballaaran 160° oo kuraasta dhinacyada ah, iyo refresh 7,680Hz oo kamaradaha baahinta ah.',
        weatherRating: 'Dahaar GOB ah oo garaaca iyo boodhka ka ilaaliya', leadTime: 'Waa diyaar bakhaarka Addis: 24–48 saacadood',
        factors: ['Ilaalinta korontada MeanWell 5V 60A waxay ka difaacdaa isbeddelka korontada subaxda Axadda', 'Wareeg fiber laba ah ayaa ka dhigaya in khudbadda tooska ahi aanay go’in xitaa haddii xadhig la jaro', '3% module-yo dheeraad ah oo bilaash ah iyo farsamayaqaan DemaQ oo goobta jooga adeegga koowaad'],
        warrantyNote: 'Waxaa ku jira NovaStar VX1000, qaab bir ah, gaarsiinta Addis iyo VAT 15%; shuruudaha dammaanadda waxaa lagu qoraa qiimeynta'
      },
      banking: {
        name: 'Bangiyada iyo Shirkadaha', shortTitle: 'Qolalka shirarka iyo SOC', targetRole: 'Madaxda IT, maamulayaasha bangiyada iyo maareeyayaasha SOC',
        headline: 'Shaashado COB flip-chip ah oo pitch yar leh, qolalka shirarka iyo kontoroolka',
        coreChallenge: 'Maamulayaashu waxay fadhiyaan 1.5 mitir gudahood shaashadda; pixel-yada la arko iyo dhawaaqa marawaxadu waxay keenaan daal. Xarumaha amarku ma qaadan karaan xitaa hal ilbiriqsi oo joogsi ah.',
        solutionBlueprint: 'COB flip-chip ka yar millimitir oo aan lahayn isku xidhka siliga, kala-duwanaansho 10,000:1, shaqo qabow iyo hawlgal aamusan oo aan marawaxad lahayn.',
        weatherRating: 'Marawaxad la’aan, aamusan oo xiran', leadTime: 'Dalab diyaarad ah 14–21 maalmood',
        factors: ['Loogu talagalay ka saarista kulaylka sarreynta Addis Ababa (2,355 m)', 'Video processing sir ah oo la shaqeeya matrix fiidiyow ilo badan', 'Heshiis adeeg oo leh farsamayaqaan maxalli ah; shuruudaha waxay ku qoran yihiin qiimeynta'],
        warrantyNote: 'Waxaa ku jira processor NovaPro UHD, xiriiriyeyaal dahab lagu dahaadhay, sahay koronto oo marawaxad la’aan ah iyo heshiis adeeg'
      },
      dooh: {
        name: 'Xayeysiiska Ganacsiga Dibadda (DOOH)', shortTitle: 'Boodhadh dijitaal ah iyo wejiyada dhismayaasha', targetRole: 'Milkiilayaasha hay’adaha warbaahinta, horumariyayaasha hantida iyo suuqyada waaweyn',
        headline: 'Shaashado bannaanka oo qorraxda lagu akhriyi karo, iftiinkooduna iskiis u yaraado',
        coreChallenge: 'Qorraxda tooska ah ayaa shaashadaha caadiga ah ka dhigta kuwo aan la akhrin karin, roobabka culus waxay dumiyaan module-yada jaban, habeenkiina iftiinku waa inuu yaraado.',
        solutionBlueprint: 'Module-yo dibadda ah oo common-cathode ah oo iftiin sare leh koronto yarna isticmaala, kabinno IP65 ah oo biyo-diid ah hore iyo gadaal, dareeme iftiin oo ku dhex jira iyo maamulka cloud ee Huidu 4G.',
        weatherRating: 'IP65 oo cimilada iyo boodhka ka xiran', leadTime: 'P4.81 waa diyaar (48 saacadood) ama keenis diyaarad 21 maalmood',
        factors: ['Qaab-dhismeed bir ah oo loogu talagalay dabaysha goobta', 'Dareemaha iftiinka ayaa habeenkii iskiis u yareeya iftiinka', 'Jadwalka cloud-ku wuxuu kuu suurtageliyaa inaad meelaha xayeysiiska u iibiso summado badan isla mar'],
        warrantyNote: 'Waxaa ku jira xisaabinta qaab-dhismeedka, albaabka 4G, kabinnada IP65 iyo hagaajinta iftiinka'
      },
      staging: {
        name: 'Riwaayadaha iyo Masraxa Munaasabadaha', shortTitle: 'Kiro iyo riwaayado', targetRole: 'Shirkadaha soo saara munaasabadaha, shaqaalaha masraxa iyo kooxaha socdaalka',
        headline: 'Kabinno socdaal oo magnesium fudud ah oo si dhakhso ah u xirma',
        coreChallenge: 'Rakibidda iyo furfuriddu waa inay ku dhammaadaan saacado kooban, kamaradaha baahintu waxay u baahan yihiin sawir nadiif ah oo aan xariiq lahayn, waddooyinka xunna waxay dhaawacaan kabinnada jaban.',
        solutionBlueprint: 'Taxanaha socdaalka Apex-Rental oo leh qufullo degdeg ah, qalooc -10° ilaa +10°, sanduuqyo shoogga u adkaysta iyo laba controller NovaStar VX ah.',
        weatherRating: 'Socdaalka u adkaysta dhicitaanka iyo roobka', leadTime: 'Waa diyaar bakhaarka Addis: 24–48 saacadood',
        factors: ['Waxaa ku jira tiirar bir ah oo wax lagu sudho, saldhig dhulka ah iyo sanduuqyo gaadiid', 'Kabinnada fudud waxay u oggolaanayaan koox yar inay rakibaan iyagoon wiish u baahnayn', 'Kabinno dheeraad ah ayaa Addis Ababa ku diyaar ah xaaladaha degdegga ah'],
        warrantyNote: 'Waxaa ku jira birta sudhidda, sanduuqyada gaadiidka, controller-yo kayd ah iyo tababarka rakibidda'
      },
      retail: {
        name: 'Dukaamada Raaxada iyo Martigelinta', shortTitle: 'Hudheelada iyo qolalka bandhigga', targetRole: 'Maareeyayaasha hudheelada, milkiilayaasha dukaamada iyo naqshadeeyayaasha suuqyada',
        headline: 'Shaashado khafiif ah oo hore laga dayactiro magnet ahaan, qalooca iyo tiirarka',
        coreChallenge: 'Goobaha raaxadu ma laha meel loogu talagalay marinnada dayactirka gadaasha ama xadhkaha muuqda. Shaashaduhu waa inay la qabsadaan tiirarka, hoolasha qalloocan iyo daaqadaha dukaamada.',
        solutionBlueprint: 'Module-yo silikoon ah oo dabacsan oo hore laga dayactiro magnet ahaan, oo ka khafiifsan 45 mm, saxnaanta midabka sare iyo driver-yo common-cathode ah oo koronto yar isticmaala.',
        weatherRating: 'Shaashad gudaha ah oo iftiin-celinta diida', leadTime: 'P2.5 waa diyaar Addis ama keenis 18 maalmood',
        factors: ['Qalab vacuum ayaa module-yada hore looga beddelaa, gadaal looma baahna', 'Khadka korontada common-cathode wuxuu yareeyaa kharashka hawlgalka ee tacriifada Itoobiya', 'Rakibaad gaar ah oo ku wareegsan tiirarka qalloocan ee dhismayaasha raaxada'],
        warrantyNote: 'Waxaa ku jira qalabka dayactirka hore ee magnet-ka, qabatimaha dhismaha iyo VAT 15%; shuruudaha dammaanadda waxaa lagu qoraa qiimeynta'
      }
    }
  }
});
