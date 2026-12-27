import { defineSectionText } from '../sectionText';

/** Hero portfolio concepts are keyed by portfolio item id (see portfolioItems in data/mockData.ts). */
export const heroText = defineSectionText({
  en: {
    conceptsLabel: 'Display application concepts',
    common: {
      venue: 'Illustrative application',
      location: 'Not a completed project',
      screenSize: 'Set from your project brief',
      metric: 'Illustrative image · specifications vary'
    },
    portfolio: {
      'port-1': { title: 'LED display concept for live events', category: 'Concert & Event Staging', pitch: 'Select after reviewing viewing distance' },
      'port-2': { title: 'Outdoor LED signage concept', category: 'Outdoor 3D Billboard', pitch: 'Select for site conditions and viewing distance' },
      'port-3': { title: 'LED display concept for a worship venue', category: 'House of Worship', pitch: 'Select after reviewing viewing distance' },
      'port-4': { title: 'Control-room display concept', category: 'Control Room SOC', pitch: 'Select after reviewing viewing distance' }
    },
    specs: {
      screenSize: 'Screen size',
      pixelPitch: 'Pixel pitch',
      controller: 'Controller compatibility',
      controllerValue: 'Confirm exact models and configuration',
      keyNote: 'Key note'
    },
    whatsappCta: 'Inquire via WhatsApp',
    select: 'Select'
  },
  am: {
    conceptsLabel: 'የማሳያ አጠቃቀም ምሳሌዎች',
    common: {
      venue: 'የአጠቃቀም ምሳሌ',
      location: 'የተጠናቀቀ ፕሮጀክት አይደለም',
      screenSize: 'በፕሮጀክትዎ ፍላጎት ይወሰናል',
      metric: 'ምሳሌያዊ ምስል · ዝርዝሩ ይለያያል'
    },
    portfolio: {
      'port-1': { title: 'ለቀጥታ ዝግጅቶች የLED ማሳያ ምሳሌ', category: 'ኮንሰርት እና የዝግጅት መድረክ', pitch: 'የእይታ ርቀቱ ከተገመገመ በኋላ ይመረጣል' },
      'port-2': { title: 'የውጭ LED ማስታወቂያ ምሳሌ', category: 'የውጭ 3D ቢልቦርድ', pitch: 'በቦታው ሁኔታ እና በእይታ ርቀት ይመረጣል' },
      'port-3': { title: 'ለአምልኮ ስፍራ የLED ማሳያ ምሳሌ', category: 'የአምልኮ ስፍራ', pitch: 'የእይታ ርቀቱ ከተገመገመ በኋላ ይመረጣል' },
      'port-4': { title: 'የመቆጣጠሪያ ክፍል ማሳያ ምሳሌ', category: 'የመቆጣጠሪያ ክፍል (SOC)', pitch: 'የእይታ ርቀቱ ከተገመገመ በኋላ ይመረጣል' }
    },
    specs: {
      screenSize: 'የስክሪን መጠን',
      pixelPitch: 'ፒክስል ፒች',
      controller: 'የኮንትሮለር ተስማሚነት',
      controllerValue: 'ትክክለኛ ሞዴሎችን እና አቀማመጥን ያረጋግጡ',
      keyNote: 'ዋና ማሳሰቢያ'
    },
    whatsappCta: 'በWhatsApp ይጠይቁ',
    select: 'ይምረጡ'
  },
  om: {
    conceptsLabel: 'Fakkeenya itti fayyadama agarsiisaa',
    common: {
      venue: 'Fakkeenya itti fayyadamaa',
      location: 'Pirojektii xumurame miti',
      screenSize: 'Akka barbaachisummaa pirojektii keessaniitti murtaa’a',
      metric: 'Suuraa fakkeenyaa · ibsi ni garaagarama'
    },
    portfolio: {
      'port-1': { title: 'Fakkeenya agarsiisa LED sagantaalee kallattiitiif', category: 'Konsartii fi Waltajjii Sagantaa', pitch: 'Fageenya ilaalchaa erga madaalamee booda filatama' },
      'port-2': { title: 'Fakkeenya beeksisa LED alaa', category: 'Billboordii 3D Alaa', pitch: 'Haala bakkaa fi fageenya ilaalchaatiin filatama' },
      'port-3': { title: 'Fakkeenya agarsiisa LED bakka waaqeffannaatiif', category: 'Mana Waaqeffannaa', pitch: 'Fageenya ilaalchaa erga madaalamee booda filatama' },
      'port-4': { title: 'Fakkeenya agarsiisa kutaa to’annoo', category: 'Kutaa To’annoo (SOC)', pitch: 'Fageenya ilaalchaa erga madaalamee booda filatama' }
    },
    specs: {
      screenSize: 'Hamma iskiriinii',
      pixelPitch: 'Pixel pitch',
      controller: 'Walsimannaa controller',
      controllerValue: 'Moodeela fi qindaa’ina sirrii mirkaneessaa',
      keyNote: 'Yaadachiisa ijoo'
    },
    whatsappCta: 'WhatsApp dhaan gaafadhaa',
    select: 'Filadhu'
  },
  ti: {
    conceptsLabel: 'ኣብነታት ኣጠቓቕማ መርኣዪ',
    common: {
      venue: 'ኣብነት ኣጠቓቕማ',
      location: 'ዝተዛዘመ ፕሮጀክት ኣይኮነን',
      screenSize: 'ብድሌት ፕሮጀክትኩም ይውሰን',
      metric: 'ኣብነታዊ ስእሊ · ዝርዝር ይፈላለ'
    },
    portfolio: {
      'port-1': { title: 'ኣብነት ናይ LED መርኣዪ ንቀጥታዊ ፍጻመታት', category: 'ኮንሰርትን መድረኽ ፍጻመን', pitch: 'ርሕቀት ምርኣይ ድሕሪ ምግምጋሙ ይምረጽ' },
      'port-2': { title: 'ኣብነት ናይ ደገ LED ምልክታ', category: 'ናይ ደገ 3D ቢልቦርድ', pitch: 'ብኩነታት ቦታን ርሕቀት ምርኣይን ይምረጽ' },
      'port-3': { title: 'ኣብነት ናይ LED መርኣዪ ንቦታ ኣምልኾ', category: 'ቤት ኣምልኾ', pitch: 'ርሕቀት ምርኣይ ድሕሪ ምግምጋሙ ይምረጽ' },
      'port-4': { title: 'ኣብነት መርኣዪ ክፍሊ ቁጽጽር', category: 'ክፍሊ ቁጽጽር (SOC)', pitch: 'ርሕቀት ምርኣይ ድሕሪ ምግምጋሙ ይምረጽ' }
    },
    specs: {
      screenSize: 'ዓቐን ስክሪን',
      pixelPitch: 'ፒክስል ፒች',
      controller: 'ምስምማዕ መቆጻጸሪ',
      controllerValue: 'ትኽክለኛ ሞዴላትን ኣሰራርዓን ኣረጋግጹ',
      keyNote: 'ቀንዲ መዘኻኸሪ'
    },
    whatsappCta: 'ብWhatsApp ሕተቱ',
    select: 'ምረጽ'
  },
  so: {
    conceptsLabel: 'Tusaalooyin isticmaalka shaashadda',
    common: {
      venue: 'Tusaale isticmaal',
      location: 'Mashruuc la dhammeeyey ma aha',
      screenSize: 'Waxaa go’aamiya baahida mashruucaaga',
      metric: 'Sawir tusaale ah · faahfaahintu way kala duwan tahay'
    },
    portfolio: {
      'port-1': { title: 'Tusaale shaashad LED oo loogu talagalay munaasabadaha tooska ah', category: 'Riwaayadaha iyo Masraxa Munaasabadaha', pitch: 'Waxaa la doortaa marka la qiimeeyo masaafada daawashada' },
      'port-2': { title: 'Tusaale calaamad LED dibadda ah', category: 'Boodhka Xayeysiiska 3D ee Dibadda', pitch: 'Waxaa lagu doortaa xaaladda goobta iyo masaafada daawashada' },
      'port-3': { title: 'Tusaale shaashad LED oo goob cibaadaysi ah', category: 'Goobta Cibaadada', pitch: 'Waxaa la doortaa marka la qiimeeyo masaafada daawashada' },
      'port-4': { title: 'Tusaale shaashadda qolka xakamaynta', category: 'Qolka Xakamaynta (SOC)', pitch: 'Waxaa la doortaa marka la qiimeeyo masaafada daawashada' }
    },
    specs: {
      screenSize: 'Cabbirka shaashadda',
      pixelPitch: 'Pixel pitch',
      controller: 'Ku habboonaanta controller-ka',
      controllerValue: 'Xaqiiji moodellada iyo habaynta saxda ah',
      keyNote: 'Qoraal muhiim ah'
    },
    whatsappCta: 'Ku weydii WhatsApp',
    select: 'Dooro'
  }
});
