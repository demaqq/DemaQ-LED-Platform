import { defineSectionText } from '../sectionText';

/** Shared wording for catalog modules: environment, lead times and typical uses. */
export const moduleText = defineSectionText({
  en: {
    refresh: 'Refresh rate',
    grayscale: 'Grayscale',
    colour: { label: 'Colour', full: 'Full colour', dual: 'Dual colour', mono: 'Single colour' },
    signModule: 'sign',
    players: {
      heading: 'Recommended player for this wall',
      media: 'Media player · USB, Wi-Fi, 4G, scheduled content',
      controller: 'Video controller · live HDMI input for events and worship',
      resolution: 'Wall {w} × {h} px = {px} pixels · needs {ports} Gigabit port(s)',
      tooLarge: 'Larger than one unit; split across units or use a higher-capacity processor',
      capacity: '{px} px capacity',
      note: 'Capacities assume ≈650,000 px per Gigabit port at 8-bit, 60 Hz; higher grayscale or frame rates lower them. We confirm the final port map.',
      areaHeading: 'Screen one player drives at this pitch',
      area: 'up to {area} m²',
      sign: 'Sign card · single / dual colour, USB & Wi-Fi',
      signResolution: 'Sign {w} × {h} px = {px} pixels',
      signNote: 'Sign-card ranges are for single colour; dual colour drives about half the width. Larger signs are split into zones or built with full-colour modules.',
      live: 'live'
    },
    env: { indoor: 'Indoor', outdoor: 'Outdoor' },
    lead: {
      fast: 'In stock in Addis · ships in 24–48h',
      stock: 'In stock in Addis · {min}–{max} days',
      import: 'Imported to order · {min}–{max} days'
    },
    badge: { in_stock: 'In stock', import_by_order: 'Import to order' },
    typicalNote: 'Typical values. Brightness, power and refresh vary by supplier and are confirmed on the final datasheet.',
    uses: {
      boardroom: 'Boardrooms', controlRoom: 'Control rooms', retail: 'Retail', worship: 'Houses of worship',
      education: 'Education', hospitality: 'Hotels & hospitality', events: 'Events & concerts', studio: 'Studios & broadcast',
      dooh: 'Billboards (DOOH)', stadium: 'Stadiums', transport: 'Transport hubs', facade: 'Building facades', signage: 'Shop & street signs'
    }
  },
  am: {
    refresh: 'የማደሻ መጠን',
    grayscale: 'ግሬይስኬል',
    colour: { label: 'ቀለም', full: 'ሙሉ ቀለም', dual: 'ባለ ሁለት ቀለም', mono: 'ባለ አንድ ቀለም' },
    signModule: 'ሰሌዳ',
    players: {
      heading: 'ለዚህ ግድግዳ የሚመከር ማጫወቻ',
      media: 'ሚዲያ ማጫወቻ · USB፣ Wi-Fi፣ 4G፣ በፕሮግራም የሚጫወት ይዘት',
      controller: 'የቪዲዮ መቆጣጠሪያ · ለዝግጅቶች እና ለአምልኮ የቀጥታ HDMI ግብዓት',
      resolution: 'ግድግዳ {w} × {h} px = {px} ፒክስሎች · {ports} Gigabit ፖርት ያስፈልጋል',
      tooLarge: 'ከአንድ መሣሪያ አቅም በላይ ነው፤ በብዙ መሣሪያዎች ይከፋፈሉ ወይም ከፍተኛ አቅም ያለው ፕሮሰሰር ይጠቀሙ',
      capacity: '{px} px አቅም',
      note: 'አቅሞቹ በ8-ቢት፣ 60 Hz በአንድ Gigabit ፖርት ≈650,000 px ይገምታሉ፤ ከፍ ያለ ግሬይስኬል ወይም ፍሬም ሬት ይቀንሳቸዋል። የመጨረሻውን የፖርት ካርታ እናረጋግጣለን።',
      areaHeading: 'አንድ ማጫወቻ በዚህ ፒች የሚያሳየው የስክሪን መጠን',
      area: 'እስከ {area} ሜ²',
      sign: 'የሰሌዳ ካርድ · ባለ አንድ / ሁለት ቀለም፣ USB እና Wi-Fi',
      signResolution: 'ሰሌዳ {w} × {h} px = {px} ፒክስሎች',
      signNote: 'የሰሌዳ ካርድ አቅሞች ለባለ አንድ ቀለም ናቸው፤ ባለ ሁለት ቀለም የግማሽ ስፋት ያህል ይችላል። ትላልቅ ሰሌዳዎች በክፍሎች ይከፈላሉ ወይም በሙሉ ቀለም ሞጁሎች ይሠራሉ።',
      live: 'ቀጥታ'
    },
    env: { indoor: 'የውስጥ', outdoor: 'የውጭ' },
    lead: {
      fast: 'አዲስ አበባ በክምችት · በ24–48 ሰዓት ይላካል',
      stock: 'አዲስ አበባ በክምችት · {min}–{max} ቀናት',
      import: 'በትዕዛዝ የሚመጣ · {min}–{max} ቀናት'
    },
    badge: { in_stock: 'በክምችት', import_by_order: 'በትዕዛዝ' },
    typicalNote: 'የተለመዱ እሴቶች ናቸው። ብሩህነት፣ ኃይል እና የማደሻ መጠን እንደ አቅራቢው ይለያያሉ፤ በመጨረሻው የምርት ዝርዝር ይረጋገጣሉ።',
    uses: {
      boardroom: 'የስብሰባ ክፍሎች', controlRoom: 'የመቆጣጠሪያ ክፍሎች', retail: 'የንግድ ሱቆች', worship: 'የአምልኮ ቦታዎች',
      education: 'ትምህርት ቤቶች', hospitality: 'ሆቴሎች', events: 'ዝግጅቶች እና ኮንሰርቶች', studio: 'ስቱዲዮ እና ብሮድካስት',
      dooh: 'ቢልቦርዶች (DOOH)', stadium: 'ስታዲየሞች', transport: 'የትራንስፖርት ማዕከላት', facade: 'የሕንፃ ፊት ለፊት', signage: 'የሱቅ እና የመንገድ ሰሌዳዎች'
    }
  },
  om: {
    refresh: 'Refresh rate',
    grayscale: 'Grayscale',
    colour: { label: 'Halluu', full: 'Halluu guutuu', dual: 'Halluu lama', mono: 'Halluu tokko' },
    signModule: 'beeksisa',
    players: {
      heading: 'Taphachiisaa dallaa kanaaf gorfamu',
      media: 'Taphachiisaa miidiyaa · USB, Wi-Fi, 4G, qabiyyee sagantaa',
      controller: 'To’ataa viidiyoo · galtee HDMI kallattii sagantaalee fi waaqeffannaaf',
      resolution: 'Dallaa {w} × {h} px = pixels {px} · poortii Gigabit {ports} barbaachisa',
      tooLarge: 'Dandeettii meeshaa tokkoo ni caala; meeshaalee hedduutti qoodaa yookaan processor dandeettii olaanaa qabu fayyadamaa',
      capacity: 'dandeettii px {px}',
      note: 'Dandeettiin poortii Gigabit tokkoon ≈650,000 px (8-bit, 60 Hz) yaada; grayscale yookaan frame rate olaanaan ni hir’isa. Kaartaa poortii dhumaa nuti ni mirkaneessina.',
      areaHeading: 'Iskiriinii taphachiisaan tokko pitch kanaan oofu',
      area: 'hanga m² {area}',
      sign: 'Kaardii beeksisaa · halluu tokko / lama, USB fi Wi-Fi',
      signResolution: 'Beeksisa {w} × {h} px = pixels {px}',
      signNote: "Dandeettiin kaardii beeksisaa halluu tokkoof kenname; halluun lama bal'ina walakkaa qofa oofa. Beeksisni gurguddoon kutaatti qoodamu ykn moojuulota halluu guutuun hojjetamu.",
      live: 'kallattii'
    },
    env: { indoor: 'Keessaa', outdoor: 'Alaa' },
    lead: {
      fast: 'Kuusaa Finfinnee keessa jira · sa’aatii 24–48 keessatti ergama',
      stock: 'Kuusaa Finfinnee keessa jira · guyyoota {min}–{max}',
      import: 'Ajajaan kan galu · guyyoota {min}–{max}'
    },
    badge: { in_stock: 'Kuusaa keessa jira', import_by_order: 'Ajajaan' },
    typicalNote: 'Gatii idilee. Ifti, humni fi refresh rate dhiyeessaa irratti hundaa’u; ibsa oomishaa dhumaa irratti mirkanaa’u.',
    uses: {
      boardroom: 'Kutaa walgahii', controlRoom: 'Kutaa to’annoo', retail: 'Daldala', worship: 'Bakka waaqeffannaa',
      education: 'Barnoota', hospitality: 'Hoteela', events: 'Sagantaa fi konsartii', studio: 'Istuudiyoo fi tamsaasa',
      dooh: 'Billboordii (DOOH)', stadium: 'Istaadiyeemii', transport: 'Buufata geejjibaa', facade: 'Fuula gamoo', signage: 'Beeksisa suuqii fi daandii'
    }
  },
  ti: {
    refresh: 'ናይ ምሕዳስ መጠን',
    grayscale: 'ግሬይስኬል',
    colour: { label: 'ሕብሪ', full: 'ምሉእ ሕብሪ', dual: 'ክልተ ሕብሪ', mono: 'ሓደ ሕብሪ' },
    signModule: 'ሰሌዳ',
    players: {
      heading: 'ነዚ መንደቕ ዝምከር ተጻዋቲ',
      media: 'ሚድያ ተጻዋቲ · USB፣ Wi-Fi፣ 4G፣ ብመደብ ዝጻወት ትሕዝቶ',
      controller: 'ቪድዮ መቆጻጸሪ · ንፍጻመታትን ኣምልኾን ቀጥታ HDMI እታዊ',
      resolution: 'መንደቕ {w} × {h} px = {px} ፒክስላት · {ports} Gigabit ፖርት የድሊ',
      tooLarge: 'ካብ ዓቕሚ ሓደ መሳርሒ ይበዝሕ፤ ኣብ ብዙሓት መሳርሒታት ምቅሉ ወይ ልዑል ዓቕሚ ዘለዎ ፕሮሰሰር ተጠቐሙ',
      capacity: '{px} px ዓቕሚ',
      note: 'ዓቕምታት ብ8-ቢት፣ 60 Hz ኣብ ሓደ Gigabit ፖርት ≈650,000 px ይግምቱ፤ ዝለዓለ ግሬይስኬል ወይ ፍሬም ሬት የጉድሎም። ናይ መወዳእታ ካርታ ፖርት ነረጋግጽ።',
      areaHeading: 'ሓደ ተጻዋቲ ብዚ ፒች ዘርኢ ስክሪን',
      area: 'ክሳብ {area} ሜ²',
      sign: 'ካርድ ሰሌዳ · ሓደ / ክልተ ሕብሪ፣ USB ን Wi-Fi ን',
      signResolution: 'ሰሌዳ {w} × {h} px = {px} ፒክስላት',
      signNote: 'ዓቕሚ ካርድ ሰሌዳ ንሓደ ሕብሪ እዩ፤ ክልተ ሕብሪ ፍርቂ ስፍሓት ጥራይ የንቀሳቕስ። ዓበይቲ ሰሌዳታት ብክፋላት ይመቓቐሉ ወይ ብሞጁላት ምሉእ ሕብሪ ይስርሑ።',
      live: 'ቀጥታ'
    },
    env: { indoor: 'ውሽጣዊ', outdoor: 'ደጋዊ' },
    lead: {
      fast: 'ኣብ ክምችት ኣዲስ ኣበባ · ኣብ 24–48 ሰዓት ይለኣኽ',
      stock: 'ኣብ ክምችት ኣዲስ ኣበባ · {min}–{max} መዓልታት',
      import: 'ብትእዛዝ ዝመጽእ · {min}–{max} መዓልታት'
    },
    badge: { in_stock: 'ኣብ ክምችት', import_by_order: 'ብትእዛዝ' },
    typicalNote: 'ልሙዳት ዋጋታት እዮም። ብርሃን፣ ሓይልን ናይ ምሕዳስ መጠንን ከም ኣቕራቢ ይፈላለዩ፤ ኣብ ናይ መወዳእታ ዝርዝር ፍርያት ይረጋገጹ።',
    uses: {
      boardroom: 'ክፍልታት ኣኼባ', controlRoom: 'ክፍልታት ቁጽጽር', retail: 'ድኳናት', worship: 'ቦታታት ኣምልኾ',
      education: 'ትምህርቲ', hospitality: 'ሆቴላት', events: 'ፍጻመታትን ኮንሰርታትን', studio: 'ስቱድዮን ብሮድካስትን',
      dooh: 'ቢልቦርድታት (DOOH)', stadium: 'ስታድዮማት', transport: 'ማእከላት መጓዓዝያ', facade: 'ገጽ ህንጻታት', signage: 'ሰሌዳታት ድኳንን ጎደናን'
    }
  },
  so: {
    refresh: 'Refresh rate',
    grayscale: 'Grayscale',
    colour: { label: 'Midab', full: 'Midab buuxa', dual: 'Laba midab', mono: 'Hal midab' },
    signModule: 'calaamad',
    players: {
      heading: 'Ciyaariyaha lagu taliyay darbigan',
      media: 'Ciyaariye warbaahineed · USB, Wi-Fi, 4G, nuxur la jadwaleeyay',
      controller: 'Xakameeye fiidiyow · gelin HDMI toos ah oo munaasabadaha iyo cibaadada',
      resolution: 'Darbiga {w} × {h} px = {px} pixels · wuxuu u baahan yahay {ports} port Gigabit',
      tooLarge: 'Wuu ka weyn yahay awoodda hal qalab; u qaybi qalabyo badan ama isticmaal processor awood sare leh',
      capacity: 'awood {px} px',
      note: 'Awooduhu waxay u qaataan ≈650,000 px port Gigabit kasta (8-bit, 60 Hz); grayscale ama frame rate sare ayaa yareeya. Khariidadda port-ka ugu dambaysa waan xaqiijinaa.',
      areaHeading: 'Shaashadda hal ciyaariye ku wado pitch-kan',
      area: 'ilaa {area} m²',
      sign: 'Kaarka calaamadda · hal / laba midab, USB iyo Wi-Fi',
      signResolution: 'Calaamad {w} × {h} px = {px} pixels',
      signNote: 'Awoodda kaarka calaamaddu waa hal midab; laba midab waxay wadaa qiyaastii kala badh ballaca. Calaamadaha waaweyn waa la qaybiyaa ama waxaa lagu dhisaa moduullo midab buuxa ah.',
      live: 'toos'
    },
    env: { indoor: 'Gudaha', outdoor: 'Dibadda' },
    lead: {
      fast: 'Waa yaal Addis · waxaa la diraa 24–48 saacadood',
      stock: 'Waa yaal Addis · {min}–{max} maalmood',
      import: 'Dalab ahaan ayaa la keenaa · {min}–{max} maalmood'
    },
    badge: { in_stock: 'Waa yaal', import_by_order: 'Dalab' },
    typicalNote: 'Qiyamyo caadi ah. Iftiinka, korontada iyo refresh rate-ka way kala duwan yihiin iibiyaha; waxaa lagu xaqiijiyaa xogta alaabta ee ugu dambaysa.',
    uses: {
      boardroom: 'Qolalka shirarka', controlRoom: 'Qolalka xakamaynta', retail: 'Tukaamada', worship: 'Goobaha cibaadada',
      education: 'Waxbarasho', hospitality: 'Hoteelada', events: 'Munaasabado iyo riwaayado', studio: 'Istuudiyo iyo baahin',
      dooh: 'Boodhadhka (DOOH)', stadium: 'Garoomada', transport: 'Xarumaha gaadiidka', facade: 'Wejiga dhismayaasha', signage: 'Calaamadaha dukaanka iyo waddada'
    }
  }
});
