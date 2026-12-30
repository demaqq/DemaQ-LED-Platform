import { defineSectionText } from '../sectionText';

/** AI planner results worked out in the browser when the AI service gives none. */
export const plannerText = defineSectionText({
  en: {
    surface: {
      SMD: 'High-brightness SMD lamps',
      GOB: 'GOB: SMD lamps under a clear protective glue coat',
      COB: 'COB: chips sealed under one matte surface'
    },
    breakerThree: 'About {amps} A at peak, 380 V three-phase. An electrician sizes the breaker.',
    breakerSingle: 'About {amps} A at peak, 220 V single-phase. An electrician sizes the breaker.',
    reasoning: 'With the closest viewers {distance} m away, {pitch} keeps single pixels hard to see. The {width} × {height} m size fits a room {room} m wide. We confirm the final specification on site.',
    diagnosis: {
      lines: 'Likely causes of lines on the screen (general guidance, not a confirmed diagnosis):\n1. A loose or oxidised ribbon cable between the receiving card and the module, or a driver fault on the module.\n2. Switch off the mains power first. Unclip the ribbon cable, check the contacts and push it back in. If the line stays in the same place, swap that module with a working one. If the line moves with the module, the module needs repair.\n3. A weak 5V supply can also cause faults. Only a qualified technician should measure live voltage. Never work on the mains side of a power supply.',
      dark: 'Likely causes of dark modules (general guidance, not a confirmed diagnosis):\n1. A loose 5V lead, a failed power supply or a broken data cable in the chain.\n2. See whether the neighbouring modules are lit. If a whole row or block is dark, check the light on the receiving card and its power and network cables. Switch off the mains power before opening a cabinet.\n3. If a part needs soldering or replacing, send a repair request or call/WhatsApp +251 942 992 799.',
      general: 'General checks (guidance, not a confirmed diagnosis):\n1. Check that the controller software sees every receiving card and that the correct configuration file is loaded.\n2. Switch off the mains power, then push the ribbon, network and power cables back in firmly. Keep network cables away from motors and generator lines.\n3. Send a photo or short video with the repair request form, or call/WhatsApp +251 942 992 799.'
    }
  },
  am: {
    surface: {
      SMD: 'ከፍተኛ ብሩህነት ያላቸው SMD መብራቶች',
      GOB: 'GOB: በግልጽ መከላከያ ሙጫ የተሸፈኑ SMD መብራቶች',
      COB: 'COB: በአንድ ማት ገጽ ስር የታሸጉ ቺፖች'
    },
    breakerThree: 'ከፍተኛው ወደ {amps} A፣ 380 V ባለ ሦስት ፌዝ። የብሬከሩን መጠን ኤሌክትሪሻን ይወስናል።',
    breakerSingle: 'ከፍተኛው ወደ {amps} A፣ 220 V ባለ አንድ ፌዝ። የብሬከሩን መጠን ኤሌክትሪሻን ይወስናል።',
    reasoning: 'በጣም ቅርብ የሆኑት ተመልካቾች በ{distance} ሜ ርቀት ላይ ሲሆኑ፣ {pitch} ነጠላ ፒክስሎች በቀላሉ እንዳይታዩ ያደርጋል። የ{width} × {height} ሜ መጠን {room} ሜ ስፋት ላለው ክፍል ይስማማል። የመጨረሻውን ዝርዝር በቦታው ላይ እናረጋግጣለን።',
    diagnosis: {
      lines: 'በስክሪኑ ላይ መስመር የሚታይባቸው ምክንያቶች (አጠቃላይ መመሪያ ነው፣ የተረጋገጠ ምርመራ አይደለም)፦\n1. በመቀበያ ካርዱ እና በሞጁሉ መካከል ያለ የላላ ወይም የዛገ ሪባን ኬብል፣ ወይም በሞጁሉ ላይ ያለ የድራይቨር ችግር።\n2. መጀመሪያ ዋናውን ኃይል ያጥፉ። ሪባን ኬብሉን ነቅለው ግንኙነቶቹን ያረጋግጡ፣ ከዚያ መልሰው ይሰኩ። መስመሩ በዚያው ቦታ ከቆየ ሞጁሉን ከሚሠራ ጋር ይቀያይሩ። መስመሩ ከሞጁሉ ጋር ከተንቀሳቀሰ ሞጁሉ ጥገና ያስፈልገዋል።\n3. ደካማ የ5V ኃይልም ችግር ሊፈጥር ይችላል። በኃይል ላይ ያለ ቮልቴጅ መለካት ያለበት ብቁ ቴክኒሻን ብቻ ነው። በኃይል አቅራቢው ዋና መስመር በኩል በፍጹም አይሥሩ።',
      dark: 'ሞጁሎች የሚጨልሙባቸው ምክንያቶች (አጠቃላይ መመሪያ ነው፣ የተረጋገጠ ምርመራ አይደለም)፦\n1. የላላ የ5V ገመድ፣ የተበላሸ የኃይል አቅራቢ ወይም በሰንሰለቱ ውስጥ የተቋረጠ የዳታ ኬብል።\n2. አጠገቡ ያሉት ሞጁሎች መብራታቸውን ይመልከቱ። ሙሉ ረድፍ ወይም ክፍል ከጨለመ የመቀበያ ካርዱን መብራት፣ የኃይል እና የኔትወርክ ኬብሎቹን ያረጋግጡ። ካቢኔት ከመክፈትዎ በፊት ዋናውን ኃይል ያጥፉ።\n3. ብየዳ ወይም መተካት የሚያስፈልገው ክፍል ካለ የጥገና ጥያቄ ይላኩ ወይም በ+251 942 992 799 ይደውሉ/WhatsApp ይጻፉ።',
      general: 'አጠቃላይ ፍተሻዎች (መመሪያ ነው፣ የተረጋገጠ ምርመራ አይደለም)፦\n1. የመቆጣጠሪያ ሶፍትዌሩ ሁሉንም መቀበያ ካርዶች ማየቱን እና ትክክለኛው የቅንብር ፋይል መጫኑን ያረጋግጡ።\n2. ዋናውን ኃይል አጥፍተው የሪባን፣ የኔትወርክ እና የኃይል ኬብሎችን በደንብ መልሰው ይሰኩ። የኔትወርክ ኬብሎችን ከሞተሮች እና ከጄነሬተር መስመሮች ያርቁ።\n3. በጥገና መጠየቂያ ቅጹ ፎቶ ወይም አጭር ቪዲዮ ይላኩ፣ ወይም በ+251 942 992 799 ይደውሉ/WhatsApp ይጻፉ።'
    }
  },
  om: {
    surface: {
      SMD: 'Ibsaa SMD ifa guddaa qabu',
      GOB: 'GOB: ibsaa SMD maxxansaa ifaa eegumsaatiin haguugame',
      COB: 'COB: chiippii fuula tokko jalatti cufame'
    },
    breakerThree: 'Ol’aanaan gara A {amps}, 380 V feezii sadii. Hamma cuftuu elektirishiyaanatu murteessa.',
    breakerSingle: 'Ol’aanaan gara A {amps}, 220 V feezii tokko. Hamma cuftuu elektirishiyaanatu murteessa.',
    reasoning: 'Daawwattoonni dhihoo jiran fageenya m {distance} irra yoo jiraatan, {pitch} piikseliin tokko tokkoon akka salphaatti hin mul’anne taasisa. Hammi m {width} × {height} kutaa bal’inni isaa m {room} ta’eef ni mijata. Ibsa dhumaa bakka sanatti ni mirkaneessina.',
    diagnosis: {
      lines: 'Sababoota sararri iskiriinii irratti mul’atu (qajeelfama waliigalaa, qorannoo mirkanaa’e miti):\n1. Keebilii ribbanii laafe ykn dandaa’e kan kaardii fudhataa fi moojuulii gidduu jiru, ykn rakkoo draayivarii moojuulii.\n2. Dura humna ijoo dhaamsaa. Keebilii ribbanii baasaatii tuttuqaa isaa ilaalaa, deebisaatii suuqaa. Sararri bakkuma sana yoo hafe, moojuulii sana kan hojjetuun wal jijjiiraa. Sararri moojuulii wajjin yoo socho’e, moojuuliin suphaa barbaada.\n3. Humni 5V laafaanis rakkoo fiduu danda’a. Voltaajii humna irra jiru teeknishiyaana gahumsa qabu qofatu safara. Gama humna ijoo irratti gonkumaa hin hojjetinaa.',
      dark: 'Sababoota moojuuliin dukkanaa’u (qajeelfama waliigalaa, qorannoo mirkanaa’e miti):\n1. Shiboo 5V laafe, dhiyeessaa humnaa cabe ykn keebilii daataa addaan cite.\n2. Moojuuloonni cinaa jiran ibsuu isaanii ilaalaa. Tarreen ykn kutaan guutuun yoo dukkanaa’e, ibsaa kaardii fudhataa, keebilii humnaa fi neetworkii isaa ilaalaa. Kaabineetii banuun dura humna ijoo dhaamsaa.\n3. Kutaan hojii bashaqqii ykn jijjiirraa yoo barbaade, gaaffii suphaa ergaa ykn +251 942 992 799 irratti bilbilaa/WhatsApp barreessaa.',
      general: 'Sakatta’a waliigalaa (qajeelfama, qorannoo mirkanaa’e miti):\n1. Sooftiweeriin to’annoo kaardiiwwan fudhataa hunda arguu isaa fi faayiliin qindaa’inaa sirriin fe’amuu isaa mirkaneessaa.\n2. Humna ijoo dhaamsaatii keebiloota ribbanii, neetworkii fi humnaa jabeessaatii suuqaa. Keebiloota neetworkii motoraa fi sarara jenereetaraa irraa fageessaa.\n3. Unka gaaffii suphaatiin suuraa ykn viidiyoo gabaabaa ergaa, ykn +251 942 992 799 irratti bilbilaa/WhatsApp barreessaa.'
    }
  },
  ti: {
    surface: {
      SMD: 'ዝለዓለ ድምቀት ዘለዎም መብራህቲ SMD',
      GOB: 'GOB: ብንጹር መከላኸሊ ኮላ ዝተሸፈኑ መብራህቲ SMD',
      COB: 'COB: ትሕቲ ሓደ ማት ገጽ ዝተዓሸጉ ቺፕታት'
    },
    breakerThree: 'ዝለዓለ ኣስታት {amps} A፣ 380 V ሰለስተ ፌዝ። ዓቐን ብሬከር ኤሌክትሪሻን ይውስኖ።',
    breakerSingle: 'ዝለዓለ ኣስታት {amps} A፣ 220 V ሓደ ፌዝ። ዓቐን ብሬከር ኤሌክትሪሻን ይውስኖ።',
    reasoning: 'እቶም ዝቐረቡ ተመልከቲ ኣብ {distance} ሜ ርሕቀት ምስ ዝህልዉ፣ {pitch} ንጽል ፒክሰላት ብቐሊሉ ከምዘይረኣዩ ይገብር። ዓቐን {width} × {height} ሜ ን{room} ሜ ስፍሓት ዘለዎ ክፍሊ ይሰማማዕ። ናይ መወዳእታ ዝርዝር ኣብቲ ቦታ ነረጋግጽ።',
    diagnosis: {
      lines: 'ኣብ ስክሪን መስመር ዝረኣየሉ ምኽንያታት (ሓፈሻዊ መምርሒ እዩ፣ ዝተረጋገጸ ምርመራ ኣይኮነን)፦\n1. ኣብ መንጎ መቐበሊ ካርድን ሞጁልን ዘሎ ዝተፈትሐ ወይ ዝመረተ ሪባን ኬብል፣ ወይ ናይ ሞጁል ድራይቨር ጸገም።\n2. መጀመርታ ቀንዲ ሓይሊ ኣጥፍኡ። ሪባን ኬብል ነቒልኩም መራኸቢታቱ ርኣዩ፣ ደጊምኩም ኣእትውዎ። እቲ መስመር ኣብቲ ቦታኡ እንተ ጸኒሑ ነቲ ሞጁል ምስ ዝሰርሕ ቀይርዎ። ምስቲ ሞጁል እንተ ተንቀሳቒሱ እቲ ሞጁል ጽገና የድልዮ።\n3. ድኹም 5V ሓይሊ እውን ጸገም ክፈጥር ይኽእል። ኣብ ሓይሊ ዘሎ ቮልቴጅ ክዕቅን ዘለዎ ብቑዕ ቴክኒሻን ጥራይ እዩ። ኣብ ወገን ቀንዲ መስመር ሓይሊ ፈጺምኩም ኣይትስርሑ።',
      dark: 'ሞጁላት ዝጽልምቱሉ ምኽንያታት (ሓፈሻዊ መምርሒ እዩ፣ ዝተረጋገጸ ምርመራ ኣይኮነን)፦\n1. ዝተፈትሐ ገመድ 5V፣ ዝተበላሸወ ኣቕራቢ ሓይሊ ወይ ዝተበትከ ኬብል ዳታ።\n2. ጎረባብቲ ሞጁላት ይበርሁ እንተ ኣለዉ ርኣዩ። ምሉእ መስርዕ ወይ ክፍሊ እንተ ጸልሚቱ መብራህቲ መቐበሊ ካርድ፣ ኬብል ሓይልን ኔትወርክን ርኣዩ። ካቢኔት ቅድሚ ምኽፋትኩም ቀንዲ ሓይሊ ኣጥፍኡ።\n3. ምልሓም ወይ ምትካእ ዘድልዮ ክፍሊ እንተሎ ሕቶ ጽገና ስደዱ ወይ ብ+251 942 992 799 ደውሉ/WhatsApp ጸሓፉ።',
      general: 'ሓፈሻዊ ምርመራታት (መምርሒ እዩ፣ ዝተረጋገጸ ምርመራ ኣይኮነን)፦\n1. ሶፍትዌር መቆጻጸሪ ንኹሎም መቐበሊ ካርድታት ይርኢ ምህላዉን ቅኑዕ ፋይል ቅጥዒ ምጽዓኑን ኣረጋግጹ።\n2. ቀንዲ ሓይሊ ኣጥፊእኩም ኬብላት ሪባን፣ ኔትወርክን ሓይልን ኣጽኒዕኩም ኣእትዉ። ኬብላት ኔትወርክ ካብ ሞተራትን መስመር ጀነሬተርን ኣርሕቑ።\n3. ብቕጥዒ ሕቶ ጽገና ስእሊ ወይ ሓጺር ቪድዮ ስደዱ፣ ወይ ብ+251 942 992 799 ደውሉ/WhatsApp ጸሓፉ።'
    }
  },
  so: {
    surface: {
      SMD: 'Nalal SMD oo dhalaal sare leh',
      GOB: 'GOB: nalal SMD oo xabag ilaalin ah oo hufan lagu daboolay',
      COB: 'COB: jajabyo lagu xidhay hal dusha oo aan dhalaalin'
    },
    breakerThree: 'Ugu badnaan qiyaastii {amps} A, 380 V saddex-faas. Koronto-yaqaan ayaa go’aamiya cabbirka breaker-ka.',
    breakerSingle: 'Ugu badnaan qiyaastii {amps} A, 220 V hal-faas. Koronto-yaqaan ayaa go’aamiya cabbirka breaker-ka.',
    reasoning: 'Marka daawadayaasha ugu dhow ay {distance} m jiraan, {pitch} wuxuu ka dhigaa in pixel-yada kala go’an aan si fudud loo arkin. Cabbirka {width} × {height} m wuxuu ku habboon yahay qol ballaciisu yahay {room} m. Faahfaahinta ugu dambaysa goobta ayaan ku xaqiijinnaa.',
    diagnosis: {
      lines: 'Sababaha xariiqyada shaashadda (hagitaan guud, ma aha baaritaan la xaqiijiyey):\n1. Fiilada ribbon-ka oo dabacsan ama miridhay oo u dhexaysa kaarka qaabilaadda iyo module-ka, ama cillad driver-ka module-ka.\n2. Marka hore dami korontada guud. Fur fiilada ribbon-ka, hubi xiriirka, dibna u geli. Haddii xariiqdu isla meeshii ku sii jirto, ku beddel module shaqeeya. Haddii xariiqdu la guurto module-ka, module-ku dayactir ayuu u baahan yahay.\n3. Koronto 5V oo daciif ah ayaa sidoo kale cillad keeni karta. Farsamayaqaan aqoon leh oo keliya ayaa cabbiri kara danabka shaqaynaya. Weligaa ha ka shaqayn dhinaca korontada guud.',
      dark: 'Sababaha module-yada madoobaada (hagitaan guud, ma aha baaritaan la xaqiijiyey):\n1. Fiilo 5V oo dabacsan, koronto-bixiye xumaaday ama fiilo xog oo go’day.\n2. Eeg in module-yada deriska ahi shidan yihiin. Haddii saf ama qayb dhan madowdahay, hubi nalka kaarka qaabilaadda iyo fiilooyinkiisa korontada iyo shabakadda. Dami korontada guud ka hor intaadan furin cabinet-ka.\n3. Haddii qayb u baahan tahay alxan ama beddel, dir codsi dayactir ama wac/WhatsApp +251 942 992 799.',
      general: 'Hubinta guud (hagitaan, ma aha baaritaan la xaqiijiyey):\n1. Hubi in software-ka xakamaynta uu arko dhammaan kaararka qaabilaadda iyo in faylka dejinta saxda ah la geliyey.\n2. Dami korontada guud, dibna si adag u geli fiilooyinka ribbon-ka, shabakadda iyo korontada. Fiilooyinka shabakadda ka fogee matoorrada iyo khadadka jeneraatarka.\n3. Foomka codsiga dayactirka ku soo dir sawir ama muuqaal gaaban, ama wac/WhatsApp +251 942 992 799.'
    }
  }
});

/** Comparison table values; `resistance` is keyed by the English text in the model list. */
export const comparisonValuesText = defineSectionText({
  en: {
    typical: '{value} typical',
    scan: '{scan} scan · {gray} grayscale typical',
    contrast: 'Contrast: {value}',
    notRated: 'Not rated (text signs)',
    average: 'Average: {value}',
    peak: 'Peak: {value}',
    tech: { SMD: 'SMD (surface-mount LEDs)', GOB: 'GOB (glue-coated SMD)', COB: 'COB (chip-on-board)', DIP: 'DIP (through-hole lamps, sign modules)' },
    touringFrame: 'die-cast aluminium, quick-lock',
    resistance: {
      'Encapsulated surface, no exposed lamps': 'Encapsulated surface, no exposed lamps',
      'Encapsulated surface, anti-static': 'Encapsulated surface, anti-static',
      'Encapsulated surface, resists knocks': 'Encapsulated surface, resists knocks',
      'Glue coat protects lamps from knocks and cleaning': 'Glue coat protects lamps from knocks and cleaning',
      'Standard SMD; mount out of reach': 'Standard SMD; mount out of reach',
      'Sealed steel or aluminium cabinet': 'Sealed steel or aluminium cabinet',
      'Flight-case packed, corner protectors': 'Flight-case packed, corner protectors',
      'Quick-lock latches, flight-case packed': 'Quick-lock latches, flight-case packed',
      'Hang and stack bars, flight-case packed': 'Hang and stack bars, flight-case packed'
    }
  },
  am: {
    typical: '{value} (የተለመደ)',
    scan: '{scan} ስካን · {gray} ግሬይስኬል (የተለመደ)',
    contrast: 'ንፅፅር: {value}',
    notRated: 'አልተገመገመም (የጽሑፍ ምልክቶች)',
    average: 'አማካይ: {value}',
    peak: 'ከፍተኛ: {value}',
    tech: { SMD: 'SMD (በገጽ ላይ የተገጠሙ LED)', GOB: 'GOB (በሙጫ የተሸፈነ SMD)', COB: 'COB (ቺፕ በቦርድ ላይ)', DIP: 'DIP (በቀዳዳ የሚገቡ መብራቶች፣ የምልክት ሞጁሎች)' },
    touringFrame: 'በቅርጽ የተሠራ አሉሚኒየም፣ በፍጥነት የሚቆለፍ',
    resistance: {
      'Encapsulated surface, no exposed lamps': 'የታሸገ ገጽ፣ የተጋለጡ መብራቶች የሉትም',
      'Encapsulated surface, anti-static': 'የታሸገ ገጽ፣ ፀረ-ስታቲክ',
      'Encapsulated surface, resists knocks': 'የታሸገ ገጽ፣ ግጭትን የሚቋቋም',
      'Glue coat protects lamps from knocks and cleaning': 'የሙጫ ሽፋኑ መብራቶችን ከግጭት እና ከጽዳት ይከላከላል',
      'Standard SMD; mount out of reach': 'መደበኛ SMD፤ እጅ በማይደርስበት ቦታ ይስቀሉ',
      'Sealed steel or aluminium cabinet': 'የታሸገ የብረት ወይም የአሉሚኒየም ካቢኔት',
      'Flight-case packed, corner protectors': 'በመጓጓዣ ሳጥን የታሸገ፣ የማዕዘን መከላከያ ያለው',
      'Quick-lock latches, flight-case packed': 'በፍጥነት የሚቆለፍ፣ በመጓጓዣ ሳጥን የታሸገ',
      'Hang and stack bars, flight-case packed': 'የማንጠልጠያ እና የመደርደሪያ አሞሌዎች፣ በመጓጓዣ ሳጥን የታሸገ'
    }
  },
  om: {
    typical: '{value} (kan baratame)',
    scan: 'Iskaanii {scan} · greeyiskeelii {gray} (kan baratame)',
    contrast: 'Garaagarummaa: {value}',
    notRated: 'Hin madaalamne (mallattoo barreeffamaa)',
    average: 'Giddugaleessa: {value}',
    peak: 'Ol’aanaa: {value}',
    tech: { SMD: 'SMD (LED fuula irratti maxxanfame)', GOB: 'GOB (SMD maxxansaan haguugame)', COB: 'COB (chiippii boordii irraa)', DIP: 'DIP (ibsaa qaawwaan seenu, moojuulii mallattoo)' },
    touringFrame: 'aluminiyeemii baqfame, saffisaan kan cufamu',
    resistance: {
      'Encapsulated surface, no exposed lamps': 'Fuula cufame, ibsaan saaxilame hin jiru',
      'Encapsulated surface, anti-static': 'Fuula cufame, faallaa istaatikii',
      'Encapsulated surface, resists knocks': 'Fuula cufame, rukuttaa kan dandamatu',
      'Glue coat protects lamps from knocks and cleaning': 'Haguuggiin maxxansaa ibsaa rukuttaa fi qulqulleessuu irraa eega',
      'Standard SMD; mount out of reach': 'SMD idilee; bakka harki hin geenyetti fannisaa',
      'Sealed steel or aluminium cabinet': 'Kaabineetii sibiilaa ykn aluminiyeemii cufame',
      'Flight-case packed, corner protectors': 'Saanduqa geejjibaan kan qophaa’e, eegduu golee qaba',
      'Quick-lock latches, flight-case packed': 'Cuftuu saffisaa, saanduqa geejjibaan kan qophaa’e',
      'Hang and stack bars, flight-case packed': 'Ulee fannisuu fi walirra kaa’uu, saanduqa geejjibaan kan qophaa’e'
    }
  },
  ti: {
    typical: '{value} (ልሙድ)',
    scan: '{scan} ስካን · {gray} ግረይስኬል (ልሙድ)',
    contrast: 'ኮንትራስት: {value}',
    notRated: 'ኣይተገምገመን (ናይ ጽሑፍ ምልክታት)',
    average: 'ማእከላይ: {value}',
    peak: 'ዝለዓለ: {value}',
    tech: { SMD: 'SMD (ኣብ ገጽ ዝተገጠመ LED)', GOB: 'GOB (ብኮላ ዝተሸፈነ SMD)', COB: 'COB (ቺፕ ኣብ ቦርድ)', DIP: 'DIP (ብነዃል ዝኣትዉ መብራህቲ፣ ሞጁላት ምልክት)' },
    touringFrame: 'ብቕርጺ ዝተሰርሐ ኣሉሚንየም፣ ብቕልጡፍ ዝቑለፍ',
    resistance: {
      'Encapsulated surface, no exposed lamps': 'ዝተዓሸገ ገጽ፣ ዝተቓልዐ መብራህቲ የብሉን',
      'Encapsulated surface, anti-static': 'ዝተዓሸገ ገጽ፣ ጸረ-ስታቲክ',
      'Encapsulated surface, resists knocks': 'ዝተዓሸገ ገጽ፣ ግጭት ዝጻወር',
      'Glue coat protects lamps from knocks and cleaning': 'ሽፋን ኮላ ንመብራህቲ ካብ ግጭትን ጽሬትን ይከላኸል',
      'Standard SMD; mount out of reach': 'ስሩዕ SMD፤ ኢድ ኣብ ዘይበጽሖ ቦታ ስቐልዎ',
      'Sealed steel or aluminium cabinet': 'ዝተዓሸገ ናይ ሓጺን ወይ ኣሉሚንየም ካቢኔት',
      'Flight-case packed, corner protectors': 'ኣብ ሳጹን መጓዓዝያ ዝተዓሸገ፣ መከላኸሊ ኩርናዕ ዘለዎ',
      'Quick-lock latches, flight-case packed': 'ብቕልጡፍ ዝቑለፍ፣ ኣብ ሳጹን መጓዓዝያ ዝተዓሸገ',
      'Hang and stack bars, flight-case packed': 'መንጠልጠልን መደርደርን ዘንግታት፣ ኣብ ሳጹን መጓዓዝያ ዝተዓሸገ'
    }
  },
  so: {
    typical: '{value} (caadi ahaan)',
    scan: 'Scan {scan} · grayscale {gray} (caadi ahaan)',
    contrast: 'Isbarbardhig iftiin: {value}',
    notRated: 'Lama qiimayn (calaamadaha qoraalka)',
    average: 'Celcelis: {value}',
    peak: 'Ugu badnaan: {value}',
    tech: { SMD: 'SMD (LED dusha lagu dhejiyey)', GOB: 'GOB (SMD xabag lagu daboolay)', COB: 'COB (chip board-ka ku dhegan)', DIP: 'DIP (nalal god gala, module-yada calaamadaha)' },
    touringFrame: 'aluminium la shubay, si degdeg ah u xirma',
    resistance: {
      'Encapsulated surface, no exposed lamps': 'Dusha oo xiran, nalal banaan ma leh',
      'Encapsulated surface, anti-static': 'Dusha oo xiran, ka hortagta static-ka',
      'Encapsulated surface, resists knocks': 'Dusha oo xiran, u adkaysata garaaca',
      'Glue coat protects lamps from knocks and cleaning': 'Daboolka xabagta ayaa nalalka ka ilaaliya garaaca iyo nadiifinta',
      'Standard SMD; mount out of reach': 'SMD caadi ah; ku rakib meel aan gacantu gaarin',
      'Sealed steel or aluminium cabinet': 'Cabinet bir ama aluminium ah oo xiran',
      'Flight-case packed, corner protectors': 'Sanduuq safar ku xiran, ilaaliye geeseed leh',
      'Quick-lock latches, flight-case packed': 'Quful degdeg ah, sanduuq safar ku xiran',
      'Hang and stack bars, flight-case packed': 'Birta sudhista iyo is-dulsaarka, sanduuq safar ku xiran'
    }
  }
});
