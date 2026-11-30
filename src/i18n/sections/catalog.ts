import { defineSectionText } from '../sectionText';

/** Product content keyed by ledProducts id (data/mockData.ts); series names and specs stay in English. */
export const catalogText = defineSectionText({
  en: {
    tabs: { cob: 'COB Micro-LED', dooh: 'Outdoor DOOH', staging: 'Staging & Rental', xr: 'XR Virtual Studio' },
    compareModel: 'Compare this model side-by-side',
    modal: { brightness: 'Brightness', refresh: 'Refresh', weight: 'Weight', protection: 'Protection' },
    products: {
      'shield-gob': {
        tagline: 'Armored Epoxy Surface · Impact & Collision Proof · High-Traffic Ready',
        description: 'Our most popular in-stock commercial screen. Features optical epoxy Glue-On-Board encapsulation protecting diodes from accidental knocks, moisture, and dust in retail stores, schools, and churches.',
        highlights: ['In-stock locally in Addis Ababa for immediate dispatch with zero import delay', 'GOB armored glue coating: 100% anti-collision, anti-knock & wipe-clean moisture resistance', 'High refresh rate 3,840Hz for crystal-clear smartphone photo & video capture', 'NovaStar receiving cards pre-installed, calibrated, and burned-in']
      },
      'apex-rental': {
        tagline: 'Touring Quick-Lock Curve Rigging (-10° to +10°) · Magnesium Alloy',
        description: 'In-stock touring workhorse for concert productions, exhibitions, and corporate live events. Features rapid 1-person quick lock mechanisms and drop-tested corner bumpers.',
        highlights: ['In-stock inventory with turnkey flight cases and rigging fly-bars', 'High-precision rotary angle lock: -10°, -5°, 0°, +5°, +10° concave/convex', 'Magnetic module auto-alignment with single-operator 8-second cabinet hang', 'IP65 waterproof outdoor touring grade with integrated cable conduits']
      },
      'horizon-dooh': {
        tagline: '960×960mm Standard Die-Cast Cabinet · P4.0 High Resolution · 8,500 Nits Direct Sunlight',
        description: 'Our benchmark outdoor commercial video wall platform. Built on standard 960×960mm waterproof die-cast cabinets with P4.0 (240×240 px per cabinet) for high-impact commercial billboards, stadium peripheries, and building facades.',
        highlights: ['Standard 960×960mm cabinet dimension with P4.0 (240×240 px resolution/cabinet)', 'Immediate in-stock module & cabinet availability for 24-48h dispatch in Addis Ababa', '8,500 - 10,000 nits high brightness for 100% direct sunlight legibility', 'Energy-saving common-cathode architecture decreases operating power draw by 35%']
      },
      'nova-pitch-cob': {
        tagline: 'Sub-P2.5 Flip-Chip COB Micro-LED · 10,000:1 True Black · Cold Screen',
        description: 'Custom imported to exact project specification. Gold wire-free Flip-Chip COB technology delivers pitch options below P2.5 for mission-critical command rooms and executive suites.',
        highlights: ['Bespoke production & air-freight imported to your exact dimensional brief', 'Flip-Chip COB: 10,000:1 contrast with pitch down to P0.78mm', 'Seamless 16:9 cabinet ratio creates 2K, 4K, 8K, 16K displays with zero scaling distortion', 'Surface dust/moisture vacuum encapsulation with anti-glare optical finish']
      },
      'matrix-xr': {
        tagline: '7,680Hz Refresh · 240fps Shutter Sync · 99.8% DCI-P3 Color Gamut',
        description: 'Custom imported broadcast & cinema grade LED volume panels for in-camera visual effects (ICVFX). Engineered with matte diffuser masks eliminating moiré patterns on RED/ARRI cine cameras.',
        highlights: ['Bespoke virtual volume design with ceiling and curved wall configurations', '240Hz frame rate synchronization with Genlock & Phase Offset support', 'Brompton Tessera SX40 & NovaStar COEX native integration', '16-bit true grayscale at ultra-low brightness for cinematic HDR10+ gradients']
      },
      'flex-form': {
        tagline: '120° Bendable Rubber Magnetic Modules for Pillars, Waves & Spheres',
        description: 'Flexible silicone magnetic modules tailored to architectural curves. Seamlessly wrap round building columns, wave ceilings, and concave experiential tunnels.',
        highlights: ['Precision fabricated to match your architectural curvature drawings', 'Up to 120° convex and concave radius without module cracking', 'High-density neodymium magnets allow instant snap-on service', 'Popular for luxury retail flagship stores, museums, and automotive atriums']
      }
    }
  },
  am: {
    tabs: { cob: 'COB ማይክሮ-LED', dooh: 'የውጭ DOOH', staging: 'መድረክ እና ኪራይ', xr: 'XR ምናባዊ ስቱዲዮ' },
    compareModel: 'ይህን ሞዴል ጎን ለጎን ያነጻጽሩ',
    modal: { brightness: 'ብሩህነት', refresh: 'ሪፍሬሽ', weight: 'ክብደት', protection: 'ጥበቃ' },
    products: {
      'shield-gob': {
        tagline: 'በኢፖክሲ የተጠበቀ ገጽ · ግጭትን የሚቋቋም · ብዙ ሰው ለሚያልፍባቸው ቦታዎች',
        description: 'በክምችት ካሉት የንግድ ስክሪኖቻችን በጣም ተወዳጁ። የኦፕቲካል ኢፖክሲ Glue-On-Board ሽፋን በሱቆች፣ በትምህርት ቤቶች እና በአብያተ ክርስቲያናት ዳዮዶችን ከድንገተኛ ግጭት፣ ከእርጥበት እና ከአቧራ ይጠብቃል።',
        highlights: ['አዲስ አበባ በክምችት ስላለ ያለ ማስመጣት መዘግየት ወዲያውኑ ይላካል', 'የGOB የኢፖክሲ ሽፋን: ግጭትን የሚቋቋም፣ በቀላሉ የሚጸዳ እና እርጥበትን የሚከላከል', '3,840Hz ሪፍሬሽ ሬት በስልክ ጥርት ያለ ፎቶ እና ቪዲዮ እንዲቀረጽ ያስችላል', 'የNovaStar መቀበያ ካርዶች ተገጥመው፣ ተስተካክለው እና ተፈትነው ይመጣሉ']
      },
      'apex-rental': {
        tagline: 'በፍጥነት የሚቆለፍ የጉብኝት ተከላ (-10° እስከ +10°) · የማግኒዚየም ቅይጥ',
        description: 'ለኮንሰርቶች፣ ለኤግዚቢሽኖች እና ለድርጅት ዝግጅቶች በክምችት ያለ አስተማማኝ የጉብኝት ስክሪን። በአንድ ሰው በፍጥነት የሚቆለፍ ዘዴ እና የመውደቅ ፈተና ያለፉ የማዕዘን መከላከያዎች አሉት።',
        highlights: ['ከመጓጓዣ ሳጥኖች እና ከማንጠልጠያ አሞሌዎች ጋር በክምችት ይገኛል', 'ትክክለኛ የማዕዘን መቆለፊያ: -10°፣ -5°፣ 0°፣ +5°፣ +10°', 'በማግኔት በራሱ የሚሰለፍ ሞጁል፣ አንድ ሰው በ8 ሰከንድ ካቢኔት መስቀል ይችላል', 'IP65 ውሃ የማያስገባ የውጭ የጉብኝት ደረጃ ከውስጥ የገመድ መተላለፊያ ጋር']
      },
      'horizon-dooh': {
        tagline: '960×960 ሚ.ሜ መደበኛ ካቢኔት · P4.0 ከፍተኛ ጥራት · በቀጥታ ፀሐይ 8,500 ኒት',
        description: 'የእኛ መለኪያ የውጭ የንግድ ቪዲዮ ግድግዳ። በመደበኛ 960×960 ሚ.ሜ ውሃ የማያስገቡ ካቢኔቶች ላይ P4.0 (በካቢኔት 240×240 px) ለንግድ ቢልቦርዶች፣ ለስታዲየም ዙሪያ እና ለሕንፃ ገጽታዎች።',
        highlights: ['መደበኛ 960×960 ሚ.ሜ ካቢኔት ከP4.0 ጋር (በካቢኔት 240×240 px)', 'ሞጁሎች እና ካቢኔቶች አዲስ አበባ በክምችት፣ በ24–48 ሰዓት ይላካሉ', '8,500–10,000 ኒት ብሩህነት በቀጥታ የፀሐይ ብርሃን ለመነበብ', 'ኃይል ቆጣቢ common-cathode አሰራር የኃይል ፍጆታን በ35% ይቀንሳል']
      },
      'nova-pitch-cob': {
        tagline: 'ከP2.5 በታች ፍሊፕ-ቺፕ COB ማይክሮ-LED · 10,000:1 ጥቁረት · ቀዝቃዛ ስክሪን',
        description: 'በፕሮጀክቱ ትክክለኛ ዝርዝር መሠረት በትዕዛዝ የሚመጣ። ያለ ወርቅ ሽቦ የሚሠራው ፍሊፕ-ቺፕ COB ቴክኖሎጂ ለወሳኝ የማዘዣ ክፍሎች እና ለሥራ አስፈጻሚ ቢሮዎች ከP2.5 በታች የፒች አማራጮችን ይሰጣል።',
        highlights: ['በትክክለኛ መጠንዎ ተሠርቶ በአየር ጭነት ይመጣል', 'ፍሊፕ-ቺፕ COB: 10,000:1 ንፅፅር፣ እስከ P0.78 ሚ.ሜ ፒች', 'እንከን የለሽ 16:9 ካቢኔት 2K፣ 4K፣ 8K፣ 16K ማሳያዎችን ያለ ማዛባት ይፈጥራል', 'ከአቧራ እና እርጥበት የሚከላከል ሽፋን እና ነጸብራቅ የሚከላከል ገጽ']
      },
      'matrix-xr': {
        tagline: '7,680Hz ሪፍሬሽ · 240fps የሹተር ማመሳሰል · 99.8% DCI-P3 ቀለም',
        description: 'ለካሜራ ውስጥ ምስላዊ ተፅዕኖዎች (ICVFX) በትዕዛዝ የሚመጡ የብሮድካስት እና የሲኒማ ደረጃ LED ፓነሎች። በRED/ARRI ካሜራዎች ላይ የሞዋሬ ንድፍን የሚያስወግድ ማት ሽፋን አላቸው።',
        highlights: ['ከጣሪያ እና ከተጠማዘዘ ግድግዳ ጋር ብጁ ምናባዊ ስቱዲዮ ንድፍ', '240Hz የፍሬም ማመሳሰል ከGenlock እና Phase Offset ድጋፍ ጋር', 'ከBrompton Tessera SX40 እና NovaStar COEX ጋር ቀጥታ ውህደት', 'በዝቅተኛ ብሩህነት 16-ቢት ግሬስኬል ለሲኒማ HDR10+ ቅልመቶች']
      },
      'flex-form': {
        tagline: 'እስከ 120° የሚታጠፉ የማግኔት ሞጁሎች ለምሰሶዎች፣ ሞገዶች እና ክቦች',
        description: 'ለሕንፃ ኩርባዎች የተዘጋጁ ተለዋዋጭ የሲሊኮን የማግኔት ሞጁሎች። የሕንፃ ምሰሶዎችን፣ ሞገዳማ ጣሪያዎችን እና ጎድጓዳ መተላለፊያዎችን ያለ ክፍተት ይሸፍናሉ።',
        highlights: ['ከሕንፃ ኩርባ ንድፍዎ ጋር እንዲገጥም በትክክል ይሠራል', 'ሞጁሉ ሳይሰነጠቅ እስከ 120° ወደ ውጭ እና ወደ ውስጥ ይታጠፋል', 'ጠንካራ የኒዮዲሚየም ማግኔቶች በቅጽበት ለመገጣጠም እና ለመጠገን', 'ለቅንጦት ሱቆች፣ ለሙዚየሞች እና ለመኪና ማሳያ አዳራሾች ተመራጭ']
      }
    }
  },
  om: {
    tabs: { cob: 'COB Micro-LED', dooh: 'DOOH Alaa', staging: 'Waltajjii fi Kiraa', xr: 'Istuudiyoo XR' },
    compareModel: 'Moodeela kana cinaa cinaan walbira qabi',
    modal: { brightness: 'Ifa', refresh: 'Refresh', weight: 'Ulfaatina', protection: 'Eegumsa' },
    products: {
      'shield-gob': {
        tagline: 'Gubbaa epoxy eegame · Rukuttaa dandamata · Bakka namni baay’ee itti darbuuf',
        description: 'Iskiriinii daldalaa kuusaa keessa jiru keessaa kan baay’ee jaallatamu. Haguuggiin epoxy Glue-On-Board daayoodota suuqii, mana barumsaa fi mana kiristaanaa keessatti rukuttaa tasaa, jiidhina fi awwaara irraa eega.',
        highlights: ['Finfinnee kuusaa keessa jira; turtii galchuu malee battalumatti ergama', 'Haguuggii GOB: rukuttaa dandamata, salphaatti qulqullaa’a, jiidhina ittisa', 'Refresh 3,840Hz bilbilaan suuraa fi viidiyoo ifaa kaasuuf', 'Kaardiin fudhataa NovaStar dursee kaa’amee, sirreeffamee fi qoratameera']
      },
      'apex-rental': {
        tagline: 'Dhaabbii imalaa dafee cufamu (-10° hanga +10°) · Sibiila magniiziyeemii',
        description: 'Iskiriinii imalaa amanamaa kuusaa keessa jiru konsartii, agarsiisaa fi sagantaa dhaabbataatiif. Cufaa nama tokkoon dafee cufamu fi eegduu golee kufaatiin qorataman qaba.',
        highlights: ['Saanduqa geejjibaa fi ulee fannisaa waliin kuusaa keessa jira', 'Cufaa golee sirrii: -10°, -5°, 0°, +5°, +10°', 'Moojuliin maagneetiin of sirreessa; namni tokko sekondii 8 keessatti kaabineetii fannisa', 'Sadarkaa imalaa alaa IP65 bishaan hin seensifne, karaa kebilaa keessaa qabu']
      },
      'horizon-dooh': {
        tagline: 'Kaabineetii idilee 960×960mm · P4.0 qulqullina olaanaa · Aduu kallattii nits 8,500',
        description: 'Waltajjii dallaa viidiyoo daldalaa alaa keenya safartuu ta’e. Kaabineetii idilee 960×960mm bishaan hin seensifne irratti P4.0 (kaabineetii tokkoof 240×240 px) billboordii daldalaa, naannoo istaadiyeemii fi fuula gamootiif.',
        highlights: ['Kaabineetii idilee 960×960mm P4.0 waliin (kaabineetii tokkoof 240×240 px)', 'Moojulii fi kaabineetiin Finfinnee kuusaa keessa jiru, sa’aatii 24–48 keessatti ergamu', 'Ifa nits 8,500–10,000 aduu kallattii keessatti dubbifamuuf', 'Sirni common-cathode humna qusatu fayyadama humnaa %35 hir’isa']
      },
      'nova-pitch-cob': {
        tagline: 'Flip-Chip COB Micro-LED P2.5 gadii · Gurraacha 10,000:1 · Iskiriinii qabbanaawaa',
        description: 'Akkaataa ibsa pirojektii sirrii ajajaan galfama. Teeknooloojiin Flip-Chip COB shiboo warqee malee hojjetu kutaa ajajaa murteessoo fi waajjira hoggantootaatiif pitch P2.5 gadii kenna.',
        highlights: ['Akka hamma keessanii hojjetamee xiyyaaraan galfama', 'Flip-Chip COB: walfaallaa 10,000:1, pitch hanga P0.78mm', 'Kaabineetiin 16:9 agarsiisa 2K, 4K, 8K, 16K jallisuu malee uuma', 'Haguuggii awwaaraa fi jiidhina ittisu fi gubbaa calaqqee ittisu']
      },
      'matrix-xr': {
        tagline: 'Refresh 7,680Hz · Walsimsiisa shutter 240fps · Halluu DCI-P3 99.8%',
        description: 'Paanaalii LED sadarkaa tamsaasaa fi siinamaa ajajaan galfaman dhiibbaa mul’ataa kaameraa keessaatiif (ICVFX). Haguuggii mat kan fakkii moiré kaameraa RED/ARRI irratti balleessu qabu.',
        highlights: ['Saganteessa istuudiyoo fakkeessaa baaxii fi dallaa goommaa waliin', 'Walsimsiisa fireemii 240Hz deeggarsa Genlock fi Phase Offset waliin', 'Walitti makamuu kallattii Brompton Tessera SX40 fi NovaStar COEX waliin', 'Grayscale 16-bit ifa gadii irratti tartiiba HDR10+ siinamaatiif']
      },
      'flex-form': {
        tagline: 'Moojulii maagneetii hanga 120° jallatan utubaa, dalgaa fi geengoof',
        description: 'Moojulii maagneetii silikoonii jiidhaa goommii gamootiif qophaa’an. Utubaa gamoo, baaxii dalgaa fi karaa goommaa addaan citiinsa malee haguugu.',
        highlights: ['Saganteessa goommii gamoo keessanii waliin akka walsimutti hojjetama', 'Moojuliin osoo hin cabin hanga 120° gara alaa fi keessaatti jallata', 'Maagneetiin neodymium cimaan battalumatti walitti qabuu fi suphuu dandeessisa', 'Suuqii qananii, muuziyeemii fi galma agarsiisa konkolaataatiif filatamaa']
      }
    }
  },
  ti: {
    tabs: { cob: 'COB ማይክሮ-LED', dooh: 'ናይ ደገ DOOH', staging: 'መድረኽን ኪራይን', xr: 'XR ምናባዊ ስቱድዮ' },
    compareModel: 'ነዚ ሞዴል ጎኒ ንጎኒ ኣነጻጽሩ',
    modal: { brightness: 'ብርሃን', refresh: 'ሪፍሬሽ', weight: 'ክብደት', protection: 'ሓለዋ' },
    products: {
      'shield-gob': {
        tagline: 'ብኢፖክሲ ዝተሓለወ ገጽ · ግጭት ዝጻወር · ንብዙሕ ሰብ ዝሓልፎ ቦታታት',
        description: 'ካብቶም ኣብ ክምችት ዘለዉ ንግዳውያን ስክሪናትና እቲ ዝበለጸ ተፈታዊ። ናይ ኦፕቲካል ኢፖክሲ Glue-On-Board ሽፋን ኣብ ድኳናት፣ ኣብያተ ትምህርትን ኣብያተ ክርስትያንን ዳዮዳት ካብ ሃንደበታዊ ግጭት፣ ርስሓትን ደሮናን ይከላኸል።',
        highlights: ['ኣብ ኣዲስ ኣበባ ክምችት ስለ ዘሎ ብዘይ መደንጐዪ ምእታው ብቕልጡፍ ይልኣኽ', 'ሽፋን GOB: ግጭት ዝጻወር፣ ብቐሊሉ ዝጽረን ርስሓት ዝከላኸልን', '3,840Hz ሪፍሬሽ ብተሌፎን ንጹህ ስእልን ቪድዮን ንምልዓል', 'መቐበሊ ካርድታት NovaStar ተተኺሎም፣ ተስተኻኺሎምን ተፈቲኖምን ይመጹ']
      },
      'apex-rental': {
        tagline: 'ብቕልጡፍ ዝዕጸው ተኸላ ዑደት (-10° ክሳብ +10°) · ቅይጥ ማግኒዝየም',
        description: 'ንኮንሰርታት፣ ምርኢታትን ፍጻመታት ትካላትን ኣብ ክምችት ዘሎ እሙን ናይ ዑደት ስክሪን። ብሓደ ሰብ ብቕልጡፍ ዝዕጸው መዐጸዊን ፈተና ምውዳቕ ዝሓለፉ መከላኸሊ ኩርናዓትን ኣለዎ።',
        highlights: ['ምስ ሳንዱቓት መጓዓዝያን በትሪ መንጠልጠሊን ኣብ ክምችት ይርከብ', 'ትኽክለኛ መዐጸዊ ኩርናዕ: -10°፣ -5°፣ 0°፣ +5°፣ +10°', 'ብማግኔት ባዕሉ ዝሰርዕ ሞጁል፣ ሓደ ሰብ ኣብ 8 ካልኢት ካቢኔት ይሰቕል', 'ደረጃ ዑደት ደገ IP65 ማይ ዘይሰግሮ ምስ ውሽጣዊ መሕለፊ ገመድ']
      },
      'horizon-dooh': {
        tagline: 'ልሙድ ካቢኔት 960×960 ሚ.ሜ · P4.0 ልዑል ጥራይ · ኣብ ቀጥታ ጸሓይ 8,500 ኒት',
        description: 'መለክዒና ናይ ደገ ንግዳዊ ቪድዮ መንደቕ። ኣብ ልሙዳት 960×960 ሚ.ሜ ማይ ዘይሰግሮም ካቢኔታት P4.0 (ንነፍሲ ወከፍ ካቢኔት 240×240 px) ንንግዳውያን ቢልቦርድታት፣ ዙርያ ስታድዮምን ገጻት ህንጻን።',
        highlights: ['ልሙድ ካቢኔት 960×960 ሚ.ሜ ምስ P4.0 (ንካቢኔት 240×240 px)', 'ሞጁላትን ካቢኔታትን ኣብ ኣዲስ ኣበባ ክምችት፣ ኣብ 24–48 ሰዓት ይልኣኹ', '8,500–10,000 ኒት ብርሃን ኣብ ቀጥታ ጸሓይ ንምንባብ', 'ሓይሊ ዝቍጥብ common-cathode ኣሰራርሓ ፍጆታ ሓይሊ ብ35% ይንክዮ']
      },
      'nova-pitch-cob': {
        tagline: 'ትሕቲ P2.5 ፍሊፕ-ቺፕ COB ማይክሮ-LED · 10,000:1 ጸሊም · ዝዝሕል ስክሪን',
        description: 'ብመሰረት ትኽክለኛ ዝርዝር ፕሮጀክት ብትእዛዝ ዝመጽእ። ብዘይ ናይ ወርቂ ገመድ ዝሰርሕ ፍሊፕ-ቺፕ COB ንወሰንቲ ክፍልታት ትእዛዝን ቤት ጽሕፈት ሓለፍትን ትሕቲ P2.5 ፒች ይህብ።',
        highlights: ['ብትኽክለኛ ዓቐንኩም ተሰሪሑ ብነፋሪት ይመጽእ', 'ፍሊፕ-ቺፕ COB: 10,000:1 ፍልልይ ሕብሪ፣ ክሳብ P0.78 ሚ.ሜ ፒች', 'ዘይተቋረጸ 16:9 ካቢኔት 2K፣ 4K፣ 8K፣ 16K ምርኢታት ብዘይ ምዝባዕ ይፈጥር', 'ካብ ደሮናን ርስሓትን ዝከላኸል ሽፋንን ነጸብራቕ ዝከላኸል ገጽን']
      },
      'matrix-xr': {
        tagline: '7,680Hz ሪፍሬሽ · 240fps ምስምማዕ ሻተር · 99.8% DCI-P3 ሕብሪ',
        description: 'ንኣብ ውሽጢ ካሜራ ዝግበሩ ምስላዊ ጽልዋታት (ICVFX) ብትእዛዝ ዝመጽኡ ናይ ብሮድካስትን ሲነማን ደረጃ LED ፓነላት። ኣብ ካሜራታት RED/ARRI ንድፊ ሞዋሬ ዘጥፍእ ማት ሽፋን ኣለዎም።',
        highlights: ['ምስ ናሕስን ዝተጠውየ መንደቕን ፍሉይ ንድፊ ምናባዊ ስቱድዮ', '240Hz ምስምማዕ ፍሬም ምስ ደገፍ Genlockን Phase Offsetን', 'ቀጥታዊ ምትእስሳር ምስ Brompton Tessera SX40ን NovaStar COEXን', 'ኣብ ትሑት ብርሃን 16-ቢት grayscale ንሲነማዊ HDR10+']
      },
      'flex-form': {
        tagline: 'ክሳብ 120° ዝጥወዩ ናይ ማግኔት ሞጁላት ንዓንድታት፣ ማዕበላትን ክቢታትን',
        description: 'ንጥውያት ህንጻ ዝተዳለዉ ተዓጻጻፍቲ ናይ ሲሊኮን ማግኔት ሞጁላት። ዓንድታት ህንጻ፣ ማዕበላዊ ናሕስን ጎድጓዳዊ መሕለፍታትን ብዘይ ክፍተት ይሽፍኑ።',
        highlights: ['ምስ ንድፊ ጥውያት ህንጻኹም ክሰማማዕ ብትኽክል ይስራሕ', 'ሞጁል ከይተሰንጠቐ ክሳብ 120° ናብ ደገን ውሽጥን ይጥወ', 'ሓያላት ማግኔት ኒዮዲምየም ብቕጽበት ንምእሳርን ምዕራይን', 'ንቅንጡ ድኳናት፣ ቤተ መዘክራትን ኣዳራሻት መርኣዪ መካይንን ዝተመርጸ']
      }
    }
  },
  so: {
    tabs: { cob: 'COB Micro-LED', dooh: 'DOOH Dibadda', staging: 'Masrax iyo Kiro', xr: 'Istuudiyaha XR' },
    compareModel: 'Isbarbar dhig moodelkan',
    modal: { brightness: 'Iftiin', refresh: 'Refresh', weight: 'Miisaan', protection: 'Ilaalin' },
    products: {
      'shield-gob': {
        tagline: 'Dusha epoxy lagu ilaaliyey · U adkaysta garaacista · Meelaha dadku badan yahay',
        description: 'Shaashadda ganacsi ee diyaarka ah ee ugu caansan. Dahaarka epoxy Glue-On-Board wuxuu diode-yada ka ilaaliyaa garaacis lama filaan ah, qoyaan iyo boodh dukaamada, dugsiyada iyo kaniisadaha.',
        highlights: ['Waa diyaar Addis Ababa; isla markiiba waa la diraa iyadoo aan la sugin keenis', 'Dahaarka GOB: u adkaysta garaacista, si fudud loo tirtiro, qoyaankana diida', 'Refresh 3,840Hz si sawir iyo fiidiyow cad loogu qaado taleefanka', 'Kaararka qaabilaadda NovaStar waa la rakibay, la hagaajiyey oo la tijaabiyey']
      },
      'apex-rental': {
        tagline: 'Rakibaad socdaal oo si dhakhso ah u xirma (-10° ilaa +10°) · Isku-dhaf magnesium',
        description: 'Shaashad socdaal oo la isku halleyn karo oo diyaar ah, riwaayadaha, bandhigyada iyo munaasabadaha shirkadaha. Waxay leedahay qufullo uu hal qof si dhakhso ah u xiro iyo ilaaliyeyaal geesaha oo dhicitaan lagu tijaabiyey.',
        highlights: ['Waa diyaar oo leh sanduuqyo gaadiid iyo ulo sudhid', 'Quful xagal sax ah: -10°, -5°, 0°, +5°, +10°', 'Module-ku magnet ahaan ayuu iskiis u toosiyaa; hal qof ayaa 8 ilbiriqsi kabin sudhi kara', 'Heer socdaal dibadda IP65 oo biyo-diid ah, leh marinno xadhkaha gudaha ah']
      },
      'horizon-dooh': {
        tagline: 'Kabin caadi ah 960×960mm · P4.0 xallin sare · 8,500 nits qorraxda tooska ah',
        description: 'Madal darbiga fiidiyowga ganacsi ee dibadda ee tusaalaha u ah. Waxaa lagu dhisay kabinno caadi ah oo 960×960mm ah oo biyo-diid ah, P4.0 (240×240 px kabin kasta), boodhadhka xayeysiiska, hareeraha garoomada iyo wejiyada dhismayaasha.',
        highlights: ['Kabin caadi ah 960×960mm oo leh P4.0 (240×240 px kabin kasta)', 'Module-yada iyo kabinnadu waa diyaar Addis Ababa, waxaana la diraa 24–48 saacadood', 'Iftiin 8,500–10,000 nits si loogu akhriyo qorraxda tooska ah', 'Habka common-cathode ee koronto-badbaadinta wuxuu yareeyaa isticmaalka korontada 35%']
      },
      'nova-pitch-cob': {
        tagline: 'Flip-Chip COB Micro-LED ka yar P2.5 · Madow 10,000:1 · Shaashad qabow',
        description: 'Waxaa lagu keenaa dalab sida faahfaahinta saxda ah ee mashruuca. Tignoolajiyada Flip-Chip COB ee aan lahayn silig dahab ah waxay bixisaa pitch ka yar P2.5 qolalka amarka muhiimka ah iyo xafiisyada maamulka.',
        highlights: ['Waxaa loo sameeyaa cabbirkaaga saxda ah, diyaaradna lagu keenaa', 'Flip-Chip COB: kala-duwanaansho 10,000:1, pitch ilaa P0.78mm', 'Kabinka 16:9 wuxuu abuuraa shaashado 2K, 4K, 8K, 16K iyadoo aan la qallooocin', 'Dahaar ka ilaaliya boodhka iyo qoyaanka iyo dusha iftiin-celinta diida']
      },
      'matrix-xr': {
        tagline: 'Refresh 7,680Hz · Isku-dubbaridka shutter 240fps · Midabka DCI-P3 99.8%',
        description: 'Panel-yo LED ah oo heer baahin iyo shineemo ah oo dalab lagu keeno, saamaynta muuqaalka ee kamaradda gudaheeda (ICVFX). Waxay leeyihiin dahaar mat ah oo ka saara qaababka moiré kamaradaha RED/ARRI.',
        highlights: ['Naqshad istuudiyo oo gaar ah oo leh saqaf iyo darbi qalloocan', 'Isku-dubbaridka fireemka 240Hz oo leh taageerada Genlock iyo Phase Offset', 'Isku-xidhka tooska ah ee Brompton Tessera SX40 iyo NovaStar COEX', 'Grayscale 16-bit oo iftiin hooseeya ah oo loogu talagalay HDR10+ shineemo']
      },
      'flex-form': {
        tagline: 'Module-yo magnet ah oo ilaa 120° foorarsada, tiirarka, mawjadaha iyo goobooyinka',
        description: 'Module-yo silikoon ah oo magnet ah oo dabacsan oo loogu talagalay qalooca dhismayaasha. Waxay si siman u daboolaan tiirarka dhismayaasha, saqafyada mawjadaysan iyo marinnada godan.',
        highlights: ['Si sax ah ayaa loo sameeyaa si ay ugu habboonaato naqshadda qalooca dhismahaaga', 'Ilaa 120° ayuu dibadda iyo gudaha u foorarsadaa iyadoo module-ku aanu dillaacin', 'Magnet-yo neodymium ah oo xoog leh ayaa u oggolaada isku-xidh iyo dayactir degdeg ah', 'Caan ku ah dukaamada raaxada, matxafyada iyo hoolasha bandhigga baabuurta']
      }
    }
  }
});

/** Solution content keyed by ledSolutions id (data/mockData.ts). */
export const solutionsText = defineSectionText({
  en: {
    pitch: 'Pitch: {pitch}',
    solutions: {
      'commercial-retail': {
        title: 'Commercial Retail & Houses of Worship', subtitle: 'Rugged P2.5+ GOB Displays with Immediate Local Availability',
        description: 'Retail stores, shopping malls, and houses of worship need bright, high-impact visuals that can handle crowds. DEMAQ Shield-GOB provides epoxy glue impact resistance in stock for immediate local delivery.',
        availabilityNote: 'In-Stock: Dispatches within 24-48 Hours',
        features: ['Armored GOB surface resists knocks & bumps', 'Easy front magnetic module servicing', 'Wipe-clean dust & water resistance', 'High refresh rate eliminates phone photo flicker']
      },
      'control-rooms': {
        title: 'Command & Control Operations', subtitle: 'Bespoke Sub-P2.5 Flip-Chip COB for 24/7 Monitoring',
        description: 'Mission-critical command centers demand sub-millimeter pixel pitch, zero-fatigue viewing, and dual power/signal loop redundancy. Custom imported to exact architectural dimensions.',
        availabilityNote: 'Import by Order: 14-21 Days Turnaround',
        features: ['10,000:1 contrast ratio with true inky blacks', 'Dual redundant power and data loops', 'Common-cathode cold screen runs 12°C cooler', '100,000-hour MTBF commercial reliability']
      },
      'outdoor-dooh': {
        title: 'DOOH Mega Billboards & 3D Screens', subtitle: 'High-Brightness P3.9 to P10 Outdoor Screens in Stock',
        description: 'Outdoor commercial screens require daylight-conquering brightness and energy efficiency. Available with rapid module assembly from in-stock inventory for billboards and urban facades.',
        availabilityNote: 'In-Stock: Assembled & Tested in 3-5 Days',
        features: ['Up to 10,000 nits high brightness', 'Common-cathode energy saving architecture', 'IP66 storm & sea-salt corrosion resistance', '90° curved corner modules for 3D naked-eye effects']
      },
      'xr-studios': {
        title: 'XR & Virtual Production Volumes', subtitle: 'Broadcast ICVFX Volumes Built to Studio Specification',
        description: 'Hollywood-tier virtual production stages with curved LED volumes and LED ceilings. Synchronized with camera tracking for real-time parallax backgrounds in Unreal Engine.',
        availabilityNote: 'Import by Order: Complete Turnkey Engineering',
        features: ['7,680Hz ultra-high refresh rate', 'Brompton Tessera SX40 & NovaStar COEX sync', 'True 1/8000s camera shutter compatibility', 'Anti-moiré matte diffuser surface']
      }
    }
  },
  am: {
    pitch: 'ፒች: {pitch}',
    solutions: {
      'commercial-retail': {
        title: 'የንግድ ሱቆች እና የአምልኮ ቦታዎች', subtitle: 'ጠንካራ P2.5+ GOB ማሳያዎች፣ በሀገር ውስጥ ወዲያውኑ የሚገኙ',
        description: 'ሱቆች፣ የገበያ ማዕከላት እና የአምልኮ ቦታዎች ብዙ ሰዎችን የሚቋቋሙ ብሩህ እና ተፅዕኖ ፈጣሪ ማሳያዎች ይፈልጋሉ። DEMAQ Shield-GOB በኢፖክሲ ሽፋን ግጭትን ይቋቋማል፤ በክምችት ስላለ ወዲያውኑ ይደርሳል።',
        availabilityNote: 'በክምችት: በ24–48 ሰዓት ይላካል',
        features: ['የGOB ሽፋን ግጭትን እና መገጨትን ይቋቋማል', 'ከፊት በማግኔት በቀላሉ የሚጠገኑ ሞጁሎች', 'በቀላሉ የሚጸዳ፣ አቧራ እና ውሃን የሚቋቋም', 'ከፍተኛ ሪፍሬሽ ሬት በስልክ ፎቶ ላይ ብልጭታን ያስወግዳል']
      },
      'control-rooms': {
        title: 'የማዘዣ እና የመቆጣጠሪያ ኦፕሬሽኖች', subtitle: 'ለ24/7 ክትትል በትዕዛዝ የሚሠሩ ከP2.5 በታች ፍሊፕ-ቺፕ COB',
        description: 'ወሳኝ የማዘዣ ማዕከላት ከሚሊሜትር በታች ፒክስል ፒች፣ ድካም የማያመጣ እይታ እና ባለሁለት የኃይል/ምልክት ዑደት ይፈልጋሉ። በሕንፃው ትክክለኛ መጠን በትዕዛዝ ይመጣል።',
        availabilityNote: 'በትዕዛዝ: በ14–21 ቀን',
        features: ['10,000:1 ንፅፅር ከእውነተኛ ጥቁር ጋር', 'ባለሁለት ተጠባባቂ የኃይል እና የመረጃ ዑደቶች', 'common-cathode ቀዝቃዛ ስክሪን በ12°C ቀዝቀዝ ይላል', 'የ100,000 ሰዓት MTBF የንግድ አስተማማኝነት']
      },
      'outdoor-dooh': {
        title: 'ትላልቅ DOOH ቢልቦርዶች እና 3D ስክሪኖች', subtitle: 'ከፍተኛ ብሩህነት ያላቸው P3.9 እስከ P10 የውጭ ስክሪኖች በክምችት',
        description: 'የውጭ የንግድ ስክሪኖች የቀን ብርሃንን የሚያሸንፍ ብሩህነት እና የኃይል ቁጠባ ይፈልጋሉ። ለቢልቦርዶች እና ለከተማ ሕንፃ ገጽታዎች ከክምችት በፍጥነት ይገጣጠማሉ።',
        availabilityNote: 'በክምችት: በ3–5 ቀን ተገጣጥሞ ይፈተናል',
        features: ['እስከ 10,000 ኒት ብሩህነት', 'ኃይል ቆጣቢ common-cathode አሰራር', 'IP66 ማዕበል እና የጨው ዝገትን የሚቋቋም', 'ለ3D ተፅዕኖዎች 90° የተጠማዘዙ የማዕዘን ሞጁሎች']
      },
      'xr-studios': {
        title: 'XR እና ምናባዊ ፕሮዳክሽን ስቱዲዮዎች', subtitle: 'በስቱዲዮ ዝርዝር የሚሠሩ የብሮድካስት ICVFX ስቱዲዮዎች',
        description: 'የተጠማዘዙ የLED ግድግዳዎች እና የLED ጣሪያዎች ያሏቸው ከፍተኛ ደረጃ ምናባዊ ፕሮዳክሽን መድረኮች። በUnreal Engine ውስጥ ለቀጥታ ዳራዎች ከካሜራ ክትትል ጋር ይመሳሰላሉ።',
        availabilityNote: 'በትዕዛዝ: የተሟላ የምህንድስና ሥራ',
        features: ['7,680Hz እጅግ ከፍተኛ ሪፍሬሽ ሬት', 'የBrompton Tessera SX40 እና NovaStar COEX ማመሳሰል', 'ከ1/8000 ሰከንድ የካሜራ ሹተር ጋር ተስማሚ', 'ሞዋሬን የሚከላከል ማት ገጽ']
      }
    }
  },
  om: {
    pitch: 'Pitch: {pitch}',
    solutions: {
      'commercial-retail': {
        title: 'Suuqii Daldalaa fi Mana Waaqeffannaa', subtitle: 'Agarsiisa GOB P2.5+ jabaa, biyya keessatti battalumatti argamu',
        description: 'Suuqiiwwan, gabaa daldalaa fi manneen waaqeffannaa agarsiisa ifaa fi dhiibbaa qabu kan namoota baay’ee dandamatu barbaadu. DEMAQ Shield-GOB haguuggii epoxy rukuttaa dandamatu qaba; kuusaa keessa waan jiruuf battalumatti ga’a.',
        availabilityNote: 'Kuusaa keessa: sa’aatii 24–48 keessatti ergama',
        features: ['Gubbaan GOB rukuttaa dandamata', 'Moojulii fuula duraan maagneetiin salphaatti suphaman', 'Salphaatti qulqullaa’a, awwaaraa fi bishaan dandamata', 'Refresh olaanaan suuraa bilbilaa irratti liqimfannaa balleessa']
      },
      'control-rooms': {
        title: 'Hojii Ajajaa fi To’annoo', subtitle: 'Flip-Chip COB P2.5 gadii hordoffii 24/7 tiif ajajaan hojjetamu',
        description: 'Wiirtuuleen ajajaa murteessoon pixel pitch millimeetira gadii, ilaalcha dadhabsiisaa hin taane fi marsaa humnaa/mallattoo lama barbaadu. Hamma gamoo sirriin ajajaan galfama.',
        availabilityNote: 'Ajajaan: guyyaa 14–21',
        features: ['Walfaallaa 10,000:1 gurraacha dhugaa waliin', 'Marsaa humnaa fi daataa lama', 'Iskiriiniin qabbanaawaan common-cathode 12°C qabbanaawaa hojjeta', 'Amanamummaa daldalaa MTBF sa’aatii 100,000']
      },
      'outdoor-dooh': {
        title: 'Billboordii DOOH Gurguddaa fi Iskiriinii 3D', subtitle: 'Iskiriinii alaa P3.9 hanga P10 ifa olaanaa kuusaa keessa',
        description: 'Iskiriiniin daldalaa alaa ifa aduu mo’atuu fi qusannaa humnaa barbaada. Billboordii fi fuula gamoo magaalaatiif kuusaa keessaa dafee walitti qabama.',
        availabilityNote: 'Kuusaa keessa: guyyaa 3–5 keessatti walitti qabamee qorama',
        features: ['Ifa hanga nits 10,000', 'Sirna common-cathode humna qusatu', 'IP66 bubbee fi daadhii soogiddaa dandamata', 'Moojulii golee 90° goommaa dhiibbaa 3D tiif']
      },
      'xr-studios': {
        title: 'Istuudiyoo XR fi Oomisha Fakkeessaa', subtitle: 'Istuudiyoo ICVFX tamsaasaa ibsa istuudiyootiin ijaaraman',
        description: 'Waltajjii oomisha fakkeessaa sadarkaa olaanaa dallaa LED goommaa fi baaxii LED qaban. Unreal Engine keessatti duuba kallattiif hordoffii kaameraa waliin walsimu.',
        availabilityNote: 'Ajajaan: hojii injinariingii guutuu',
        features: ['Refresh baay’ee olaanaa 7,680Hz', 'Walsimsiisa Brompton Tessera SX40 fi NovaStar COEX', 'Shutter kaameraa 1/8000s waliin wal sima', 'Gubbaa mat moiré ittisu']
      }
    }
  },
  ti: {
    pitch: 'ፒች: {pitch}',
    solutions: {
      'commercial-retail': {
        title: 'ንግዳውያን ድኳናትን ቦታታት ኣምልኾን', subtitle: 'ጽኑዓት P2.5+ GOB ምርኢታት፣ ኣብ ውሽጢ ሃገር ብቕልጡፍ ዝርከቡ',
        description: 'ድኳናት፣ ማእከላት ዕዳጋን ቦታታት ኣምልኾን ንብዙሕ ሰብ ዝጻወሩ ብሩሃትን ጽልዋ ዘለዎምን ምርኢታት የድልዮም። DEMAQ Shield-GOB ብሽፋን ኢፖክሲ ግጭት ይጻወር፤ ኣብ ክምችት ስለ ዘሎ ብቕልጡፍ ይበጽሕ።',
        availabilityNote: 'ኣብ ክምችት: ኣብ 24–48 ሰዓት ይልኣኽ',
        features: ['ገጽ GOB ግጭትን ምህራምን ይጻወር', 'ካብ ቅድሚት ብማግኔት ብቐሊሉ ዝዕረዩ ሞጁላት', 'ብቐሊሉ ዝጽረ፣ ደሮናን ማይን ዝጻወር', 'ልዑል ሪፍሬሽ ኣብ ስእሊ ተሌፎን ምብልጭላጭ የጥፍእ']
      },
      'control-rooms': {
        title: 'ስራሓት ትእዛዝን ቁጽጽርን', subtitle: 'ንክትትል 24/7 ብትእዛዝ ዝስርሑ ትሕቲ P2.5 ፍሊፕ-ቺፕ COB',
        description: 'ወሰንቲ ማእከላት ትእዛዝ ትሕቲ ሚሊሜትር ፒክስል ፒች፣ ድኻም ዘየምጽእ ትርኢትን ክልተ ዑደት ሓይልን ምልክትን የድልዮም። ብትኽክለኛ ዓቐን ህንጻ ብትእዛዝ ይመጽእ።',
        availabilityNote: 'ብትእዛዝ: ኣብ 14–21 መዓልቲ',
        features: ['10,000:1 ፍልልይ ሕብሪ ምስ ሓቀኛ ጸሊም', 'ክልተ ተጠባባቒ ዑደታት ሓይልን ዳታን', 'common-cathode ዝዝሕል ስክሪን ብ12°C ይዝሕል', 'ናይ 100,000 ሰዓት MTBF ንግዳዊ እሙንነት']
      },
      'outdoor-dooh': {
        title: 'ዓበይቲ DOOH ቢልቦርድታትን 3D ስክሪናትን', subtitle: 'ልዑል ብርሃን ዘለዎም P3.9 ክሳብ P10 ናይ ደገ ስክሪናት ኣብ ክምችት',
        description: 'ናይ ደገ ንግዳውያን ስክሪናት ብርሃን መዓልቲ ዝስዕር ብርሃንን ምቁጣብ ሓይልን የድልዮም። ንቢልቦርድታትን ገጻት ህንጻ ከተማን ካብ ክምችት ብቕልጡፍ ይእከቡ።',
        availabilityNote: 'ኣብ ክምችት: ኣብ 3–5 መዓልቲ ተኣኪቡ ይፍተን',
        features: ['ክሳብ 10,000 ኒት ብርሃን', 'ሓይሊ ዝቍጥብ common-cathode ኣሰራርሓ', 'IP66 ህቦብላን ዝገት ጨውን ዝጻወር', 'ን 3D ጽልዋታት 90° ዝተጠውዩ ሞጁላት ኩርናዕ']
      },
      'xr-studios': {
        title: 'XRን ምናባዊ ፕሮዳክሽንን ስቱድዮታት', subtitle: 'ብዝርዝር ስቱድዮ ዝህነጹ ናይ ብሮድካስት ICVFX ስቱድዮታት',
        description: 'ዝተጠውዩ መናድቕ LEDን ናሕሲ LEDን ዘለዎም ልዑል ደረጃ መድረኻት ምናባዊ ፕሮዳክሽን። ኣብ Unreal Engine ንቀጥታዊ ድሕረ-ባይታታት ምስ ክትትል ካሜራ ይሰማምዑ።',
        availabilityNote: 'ብትእዛዝ: ምሉእ ስራሕ ምህንድስና',
        features: ['7,680Hz ኣዝዩ ልዑል ሪፍሬሽ', 'ምስምማዕ Brompton Tessera SX40ን NovaStar COEXን', 'ምስ 1/8000s ሻተር ካሜራ ዝሰማማዕ', 'ሞዋሬ ዝከላኸል ማት ገጽ']
      }
    }
  },
  so: {
    pitch: 'Pitch: {pitch}',
    solutions: {
      'commercial-retail': {
        title: 'Dukaamada Ganacsiga iyo Goobaha Cibaadada', subtitle: 'Shaashado GOB P2.5+ ah oo adag, isla markiiba laga heli karo gudaha',
        description: 'Dukaamada, suuqyada waaweyn iyo goobaha cibaadadu waxay u baahan yihiin muuqaal dhalaalaya oo saamayn leh oo dadka badan u adkaysta. DEMAQ Shield-GOB wuxuu leeyahay dahaar epoxy ah oo garaacista u adkaysta; waa diyaar, isla markiiba waa la keenaa.',
        availabilityNote: 'Waa diyaar: waxaa la diraa 24–48 saacadood',
        features: ['Dusha GOB wuxuu u adkaystaa garaacista iyo jugjugta', 'Module-yo hore si fudud magnet looga dayactiro', 'Si fudud loo tirtiro, boodhka iyo biyaha u adkaysta', 'Refresh sare ayaa ka saara biligleynta sawirada taleefanka']
      },
      'control-rooms': {
        title: 'Hawlaha Amarka iyo Xakamaynta', subtitle: 'Flip-Chip COB ka yar P2.5 oo la dalbado, kormeerka 24/7',
        description: 'Xarumaha amarka muhiimka ahi waxay u baahan yihiin pixel pitch ka yar millimitir, daawasho aan daal keenin iyo wareegyo koronto/signal oo laba ah. Waxaa lagu keenaa dalab sida cabbirka saxda ah ee dhismaha.',
        availabilityNote: 'Dalab: 14–21 maalmood',
        features: ['Kala-duwanaansho 10,000:1 oo madow dhab ah leh', 'Laba wareeg oo koronto iyo xog kayd ah', 'Shaashadda qabow ee common-cathode waxay 12°C ka qaboobtaa', 'Isku-halleyn ganacsi MTBF 100,000 saacadood']
      },
      'outdoor-dooh': {
        title: 'Boodhadh DOOH Waaweyn iyo Shaashado 3D', subtitle: 'Shaashado dibadda ah oo P3.9 ilaa P10 ah oo iftiin sare leh, waa diyaar',
        description: 'Shaashadaha ganacsiga dibadda waxay u baahan yihiin iftiin ka adkaada maalinta iyo koronto-badbaadin. Si dhakhso ah ayaa looga habeeyaa kaydka boodhadhka iyo wejiyada dhismayaasha magaalada.',
        availabilityNote: 'Waa diyaar: waxaa la habeeyaa laguna tijaabiyaa 3–5 maalmood',
        features: ['Iftiin ilaa 10,000 nits', 'Habka common-cathode ee koronto-badbaadinta', 'IP66 duufaanta iyo daxalka cusbada u adkaysta', 'Module-yo geesaha 90° qalloocan oo saamaynta 3D ah']
      },
      'xr-studios': {
        title: 'Istuudiyaha XR iyo Wax-soo-saarka Farsamada', subtitle: 'Istuudiyo ICVFX baahin oo loo dhisay sida faahfaahinta istuudiyaha',
        description: 'Masraxyo wax-soo-saar farsamo oo heer sare ah oo leh darbiyo LED qalloocan iyo saqaf LED. Waxay la jaanqaadaan raadraaca kamaradda si loo helo asal toos ah oo Unreal Engine ah.',
        availabilityNote: 'Dalab: injineernimo dhammaystiran',
        features: ['Refresh aad u sarreeya 7,680Hz', 'Isku-dubbaridka Brompton Tessera SX40 iyo NovaStar COEX', 'Ku habboon shutter kamarad 1/8000s', 'Dusha mat ee moiré-da diida']
      }
    }
  }
});
