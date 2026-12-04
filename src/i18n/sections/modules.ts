import { defineSectionText } from '../sectionText';

/** Shared wording for catalog modules: environment, lead times and typical uses. */
export const moduleText = defineSectionText({
  en: {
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
      dooh: 'Billboards (DOOH)', stadium: 'Stadiums', transport: 'Transport hubs', facade: 'Building facades'
    }
  },
  am: {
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
      dooh: 'ቢልቦርዶች (DOOH)', stadium: 'ስታዲየሞች', transport: 'የትራንስፖርት ማዕከላት', facade: 'የሕንፃ ፊት ለፊት'
    }
  },
  om: {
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
      dooh: 'Billboordii (DOOH)', stadium: 'Istaadiyeemii', transport: 'Buufata geejjibaa', facade: 'Fuula gamoo'
    }
  },
  ti: {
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
      dooh: 'ቢልቦርድታት (DOOH)', stadium: 'ስታድዮማት', transport: 'ማእከላት መጓዓዝያ', facade: 'ገጽ ህንጻታት'
    }
  },
  so: {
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
      dooh: 'Boodhadhka (DOOH)', stadium: 'Garoomada', transport: 'Xarumaha gaadiidka', facade: 'Wejiga dhismayaasha'
    }
  }
});
