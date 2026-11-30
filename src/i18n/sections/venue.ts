import { defineSectionText } from '../sectionText';

/** Venue scenarios keyed by VENUE_SCENARIOS id (LEDVenueBeforeAfterVisualizer). */
export const venueText = defineSectionText({
  en: {
    tag: 'Illustrative Venue Display Concepts',
    badge: 'ILLUSTRATIVE IMAGES',
    title: 'Explore Display Concepts for Common Venue Types',
    intro: 'These visuals are illustrative references, not before-and-after photos of completed DemaQ projects. Actual designs and performance depend on the venue, selected equipment, and verified project requirements.',
    showReference: 'Show illustrative reference image',
    referenceA: 'Reference A',
    showBoth: 'Show both illustrative reference images',
    showConcept: 'Show illustrative LED concept image',
    referenceB: 'Reference B',
    daylight: 'Daylight',
    evening: 'Evening',
    scenariosAria: 'Venue scenarios',
    scenarioNote: 'Illustrative scenario · not an installed project',
    compareAria: 'Before and after image comparison',
    reference: 'REFERENCE: {label}',
    drag: '◀ Drag Slider ▶',
    planning: 'Planning questions:',
    design: 'Design considerations:',
    imageryNote: 'Illustrative imagery only; no project performance is implied.',
    configure: 'Configure in Calculator',
    requestQuote: 'Request Turnkey Quote',
    scenarios: {
      church_sanctuary: {
        title: 'Worship-space display concept', category: 'House of Worship',
        beforeLabel: 'Illustrative projection reference', afterLabel: 'Illustrative LED display concept',
        beforeDesc: 'When planning a worship-space display, assess ambient light, projection throw and surface, sightlines, content, and room layout.',
        afterDesc: 'An LED display may be one option to evaluate. The required pixel pitch, brightness, mounting, service access, and performance must be determined from the venue and selected product.'
      },
      banking_boardroom: {
        title: 'Boardroom display concept', category: 'Banking & Corporate',
        beforeLabel: 'Illustrative projection reference', afterLabel: 'Illustrative LED display concept',
        beforeDesc: 'For a boardroom, review content legibility, ambient light, viewing positions, available wall space, and existing AV connections.',
        afterDesc: 'Compare projection and direct-view display options for the actual room. Confirm resolution, viewing distance, brightness, sound, and service needs with the selected equipment.'
      },
      bole_billboard: {
        title: 'Outdoor signage concept', category: 'Outdoor Commercial DOOH',
        beforeLabel: 'Illustrative printed-sign reference', afterLabel: 'Illustrative outdoor LED concept',
        beforeDesc: 'Outdoor signage planning should account for viewing distance, ambient light, weather exposure, mounting, local approvals, and maintenance access.',
        afterDesc: 'An LED option requires site-specific review of brightness, enclosure protection, power, structural loading, content controls, and applicable permits. Verify each requirement for the proposed equipment and location.'
      },
      control_room_soc: {
        title: 'Control-room display concept', category: 'Government & Infrastructure',
        beforeLabel: 'Illustrative monitor-wall reference', afterLabel: 'Illustrative LED display concept',
        beforeDesc: 'For a control room, document source count, viewing positions, display layouts, operating hours, redundancy needs, and maintenance procedures.',
        afterDesc: 'Evaluate the display and signal chain against operational requirements. Confirm resolution, control workflow, redundancy, service access, and environmental conditions for the final design.'
      }
    }
  },
  am: {
    tag: 'ምሳሌያዊ የቦታ ማሳያ ሐሳቦች',
    badge: 'ምሳሌያዊ ምስሎች',
    title: 'ለተለመዱ የቦታ አይነቶች የማሳያ ሐሳቦችን ይመልከቱ',
    intro: 'እነዚህ ምስሎች ምሳሌያዊ ናቸው፤ የተጠናቀቁ የDemaQ ፕሮጀክቶች የበፊት እና የኋላ ፎቶዎች አይደሉም። ትክክለኛው ንድፍ እና አፈጻጸም በቦታው፣ በተመረጠው መሣሪያ እና በተረጋገጡ የፕሮጀክት ፍላጎቶች ይወሰናል።',
    showReference: 'ምሳሌያዊ የማጣቀሻ ምስል አሳይ',
    referenceA: 'ማጣቀሻ ሀ',
    showBoth: 'ሁለቱንም ምሳሌያዊ ምስሎች አሳይ',
    showConcept: 'ምሳሌያዊ የLED ሐሳብ ምስል አሳይ',
    referenceB: 'ማጣቀሻ ለ',
    daylight: 'ቀን',
    evening: 'ምሽት',
    scenariosAria: 'የቦታ ሁኔታዎች',
    scenarioNote: 'ምሳሌያዊ ሁኔታ · የተገጠመ ፕሮጀክት አይደለም',
    compareAria: 'የበፊት እና የኋላ ምስል ንጽጽር',
    reference: 'ማጣቀሻ: {label}',
    drag: '◀ ተንሸራታቹን ይጎትቱ ▶',
    planning: 'የዕቅድ ጥያቄዎች:',
    design: 'የንድፍ ግምቶች:',
    imageryNote: 'ምሳሌያዊ ምስሎች ብቻ ናቸው፤ የፕሮጀክት አፈጻጸምን አያመለክቱም።',
    configure: 'በማስያው ያዋቅሩ',
    requestQuote: 'የሙሉ ፕሮጀክት ዋጋ ይጠይቁ',
    scenarios: {
      church_sanctuary: {
        title: 'የአምልኮ ስፍራ ማሳያ ሐሳብ', category: 'የአምልኮ ስፍራ',
        beforeLabel: 'ምሳሌያዊ የፕሮጀክተር ማጣቀሻ', afterLabel: 'ምሳሌያዊ የLED ማሳያ ሐሳብ',
        beforeDesc: 'ለአምልኮ ስፍራ ማሳያ ሲያቅዱ የአካባቢ ብርሃን፣ የፕሮጀክተር ርቀት እና ገጽ፣ የእይታ መስመሮች፣ ይዘት እና የክፍሉን አቀማመጥ ይገምግሙ።',
        afterDesc: 'የLED ማሳያ ሊገመገም የሚችል አንድ አማራጭ ነው። የሚያስፈልገው ፒክስል ፒች፣ ብሩህነት፣ አገጣጠም፣ የጥገና መዳረሻ እና አፈጻጸም ከቦታው እና ከተመረጠው ምርት መወሰን አለበት።'
      },
      banking_boardroom: {
        title: 'የስብሰባ ክፍል ማሳያ ሐሳብ', category: 'ባንክ እና ድርጅቶች',
        beforeLabel: 'ምሳሌያዊ የፕሮጀክተር ማጣቀሻ', afterLabel: 'ምሳሌያዊ የLED ማሳያ ሐሳብ',
        beforeDesc: 'ለስብሰባ ክፍል የይዘት ተነባቢነትን፣ የአካባቢ ብርሃንን፣ የመመልከቻ ቦታዎችን፣ ያለውን የግድግዳ ቦታ እና ነባር የAV ግንኙነቶችን ይገምግሙ።',
        afterDesc: 'ለትክክለኛው ክፍል የፕሮጀክተር እና ቀጥታ-እይታ ማሳያ አማራጮችን ያነጻጽሩ። ጥራት፣ የእይታ ርቀት፣ ብሩህነት፣ ድምፅ እና የጥገና ፍላጎቶችን ከተመረጠው መሣሪያ ጋር ያረጋግጡ።'
      },
      bole_billboard: {
        title: 'የውጭ ማስታወቂያ ሐሳብ', category: 'የውጭ የንግድ ማስታወቂያ (DOOH)',
        beforeLabel: 'ምሳሌያዊ የታተመ ማስታወቂያ ማጣቀሻ', afterLabel: 'ምሳሌያዊ የውጭ LED ሐሳብ',
        beforeDesc: 'የውጭ ማስታወቂያ ዕቅድ የእይታ ርቀትን፣ የአካባቢ ብርሃንን፣ የአየር ሁኔታን፣ አገጣጠምን፣ የአካባቢ ፈቃዶችን እና የጥገና መዳረሻን ማካተት አለበት።',
        afterDesc: 'የLED አማራጭ የብሩህነት፣ የሽፋን ጥበቃ፣ የኃይል፣ የመዋቅር ጭነት፣ የይዘት ቁጥጥር እና የሚመለከታቸው ፈቃዶች የቦታ-ተኮር ግምገማ ይፈልጋል። እያንዳንዱን መስፈርት ለታቀደው መሣሪያ እና ቦታ ያረጋግጡ።'
      },
      control_room_soc: {
        title: 'የመቆጣጠሪያ ክፍል ማሳያ ሐሳብ', category: 'መንግሥት እና መሠረተ ልማት',
        beforeLabel: 'ምሳሌያዊ የሞኒተር ግድግዳ ማጣቀሻ', afterLabel: 'ምሳሌያዊ የLED ማሳያ ሐሳብ',
        beforeDesc: 'ለመቆጣጠሪያ ክፍል የምንጮችን ብዛት፣ የመመልከቻ ቦታዎችን፣ የማሳያ አቀማመጦችን፣ የሥራ ሰዓቶችን፣ የተጠባባቂ ፍላጎቶችን እና የጥገና ሂደቶችን ይመዝግቡ።',
        afterDesc: 'ማሳያውን እና የምልክት ሰንሰለቱን ከሥራ መስፈርቶች ጋር ይገምግሙ። ለመጨረሻው ንድፍ ጥራትን፣ የቁጥጥር ሂደትን፣ ተጠባባቂነትን፣ የጥገና መዳረሻን እና የአካባቢ ሁኔታዎችን ያረጋግጡ።'
      }
    }
  },
  om: {
    tag: 'Fakkeenya agarsiisaa bakkeewwanii',
    badge: 'Suuraalee fakkeenyaa',
    title: 'Yaada agarsiisaa gosa bakkeewwan beekamoo ilaali',
    intro: 'Suuraaleen kun fakkeenya qofa; suuraa dura fi booda pirojektii DemaQ xumurame miti. Saganteessi fi raawwiin dhugaa bakka, meeshaa filatame fi barbaachisummaa pirojektii mirkanaa’e irratti hundaa’a.',
    showReference: 'Suuraa wabii fakkeenyaa agarsiisi',
    referenceA: 'Wabii A',
    showBoth: 'Suuraalee fakkeenyaa lamaan agarsiisi',
    showConcept: 'Suuraa yaada LED fakkeenyaa agarsiisi',
    referenceB: 'Wabii B',
    daylight: 'Guyyaa',
    evening: 'Galgala',
    scenariosAria: 'Haalota bakkeewwanii',
    scenarioNote: 'Haala fakkeenyaa · pirojektii dhaabame miti',
    compareAria: 'Walbira qabiinsa suuraa dura fi booda',
    reference: 'Wabii: {label}',
    drag: '◀ Sochoosaa harkisi ▶',
    planning: 'Gaaffilee karoorsaa:',
    design: 'Yaadota saganteessaa:',
    imageryNote: 'Suuraalee fakkeenyaa qofa; raawwii pirojektii hin agarsiisan.',
    configure: 'Shallagdutti qindeessi',
    requestQuote: 'Gatii pirojektii guutuu gaafadhu',
    scenarios: {
      church_sanctuary: {
        title: 'Yaada agarsiisa bakka waaqeffannaa', category: 'Mana Waaqeffannaa',
        beforeLabel: 'Wabii pirojektarii fakkeenyaa', afterLabel: 'Yaada agarsiisa LED fakkeenyaa',
        beforeDesc: 'Agarsiisa bakka waaqeffannaa yeroo karoorsitan ifa naannoo, fageenya fi gubbaa pirojektarii, sarara ilaalchaa, qabiyyee fi qindaa’ina kutaa madaalaa.',
        afterDesc: 'Agarsiisni LED filannoo madaalamuu danda’u tokko. Pixel pitch, ifa, dhaabbii, karaa suphaa fi raawwiin barbaachisu bakka fi oomisha filatame irraa murtaa’uu qaba.'
      },
      banking_boardroom: {
        title: 'Yaada agarsiisa kutaa walgahii', category: 'Baankii fi Dhaabbilee',
        beforeLabel: 'Wabii pirojektarii fakkeenyaa', afterLabel: 'Yaada agarsiisa LED fakkeenyaa',
        beforeDesc: 'Kutaa walgahiitiif dubbifamummaa qabiyyee, ifa naannoo, bakka ilaalchaa, bal’ina dallaa jiru fi walqunnamtii AV jiru ilaalaa.',
        afterDesc: 'Kutaa dhugaatiif filannoo pirojektarii fi agarsiisa kallattii walbira qabaa. Qulqullina, fageenya ilaalchaa, ifa, sagalee fi barbaachisummaa suphaa meeshaa filatame waliin mirkaneessaa.'
      },
      bole_billboard: {
        title: 'Yaada beeksisa alaa', category: 'Beeksisa Daldalaa Alaa (DOOH)',
        beforeLabel: 'Wabii beeksisa maxxanfamaa fakkeenyaa', afterLabel: 'Yaada LED alaa fakkeenyaa',
        beforeDesc: 'Karoorri beeksisa alaa fageenya ilaalchaa, ifa naannoo, haala qilleensaa, dhaabbii, hayyama naannoo fi karaa suphaa of keessatti qabachuu qaba.',
        afterDesc: 'Filannoon LED ifa, eegumsa haguuggii, humna, ba’aa caasaa, to’annoo qabiyyee fi hayyamoota barbaachisan bakka irratti madaaluu barbaada. Barbaachisummaa hunda meeshaa fi bakka yaadameef mirkaneessaa.'
      },
      control_room_soc: {
        title: 'Yaada agarsiisa kutaa to’annoo', category: 'Mootummaa fi Bu’uuraalee',
        beforeLabel: 'Wabii dallaa moonitaraa fakkeenyaa', afterLabel: 'Yaada agarsiisa LED fakkeenyaa',
        beforeDesc: 'Kutaa to’annootiif lakkoofsa maddaa, bakka ilaalchaa, qindaa’ina agarsiisaa, sa’aatii hojii, barbaachisummaa kuusaa fi adeemsa suphaa galmeessaa.',
        afterDesc: 'Agarsiisa fi sansalata mallattoo barbaachisummaa hojii waliin madaalaa. Saganteessa dhumaatiif qulqullina, adeemsa to’annoo, kuusaa, karaa suphaa fi haala naannoo mirkaneessaa.'
      }
    }
  },
  ti: {
    tag: 'ኣብነታዊ ሓሳባት ምርኢት ቦታታት',
    badge: 'ኣብነታዊ ስእልታት',
    title: 'ንልሙዳት ዓይነታት ቦታ ሓሳባት ምርኢት ርኣዩ',
    intro: 'እዞም ስእልታት ኣብነታውያን እዮም፤ ስእልታት ቅድምን ድሕርን ዝተዛዘሙ ፕሮጀክታት DemaQ ኣይኮኑን። ትኽክለኛ ንድፍን ኣፈጻጽማን ኣብ ቦታ፣ ዝተመርጸ መሳርሒን ዝተረጋገጸ ድሌት ፕሮጀክትን ይምርኮስ።',
    showReference: 'ኣብነታዊ መወከሲ ስእሊ ኣርኢ',
    referenceA: 'መወከሲ ሀ',
    showBoth: 'ክልቲኦም ኣብነታውያን ስእልታት ኣርኢ',
    showConcept: 'ኣብነታዊ ስእሊ ሓሳብ LED ኣርኢ',
    referenceB: 'መወከሲ ለ',
    daylight: 'መዓልቲ',
    evening: 'ምሸት',
    scenariosAria: 'ኩነታት ቦታ',
    scenarioNote: 'ኣብነታዊ ኩነታት · ዝተተኽለ ፕሮጀክት ኣይኮነን',
    compareAria: 'ምንጽጻር ስእሊ ቅድምን ድሕርን',
    reference: 'መወከሲ: {label}',
    drag: '◀ መንሸራተቲ ስሓቡ ▶',
    planning: 'ሕቶታት መደብ:',
    design: 'ግምታት ንድፊ:',
    imageryNote: 'ኣብነታውያን ስእልታት ጥራይ እዮም፤ ኣፈጻጽማ ፕሮጀክት ኣየመልክቱን።',
    configure: 'ብመስልዒ ኣዳልዉ',
    requestQuote: 'ዋጋ ምሉእ ፕሮጀክት ሕተቱ',
    scenarios: {
      church_sanctuary: {
        title: 'ሓሳብ ምርኢት ቦታ ኣምልኾ', category: 'ቤት ኣምልኾ',
        beforeLabel: 'ኣብነታዊ መወከሲ ፕሮጀክተር', afterLabel: 'ኣብነታዊ ሓሳብ ምርኢት LED',
        beforeDesc: 'ምርኢት ቦታ ኣምልኾ ክትውጥኑ ከለኹም ከባቢያዊ ብርሃን፣ ርሕቀትን ገጽን ፕሮጀክተር፣ መስመራት ምርኣይ፣ ትሕዝቶን ኣሰራርዓ ክፍልን ገምግሙ።',
        afterDesc: 'ምርኢት LED ክግምገም ዝኽእል ሓደ ኣማራጺ እዩ። ዘድሊ ፒክስል ፒች፣ ብርሃን፣ ተኸላ፣ መእተዊ ጽገናን ኣፈጻጽማን ካብ ቦታን ዝተመርጸ ፍርያትን ክውሰን ኣለዎ።'
      },
      banking_boardroom: {
        title: 'ሓሳብ ምርኢት ክፍሊ ኣኼባ', category: 'ባንክን ትካላትን',
        beforeLabel: 'ኣብነታዊ መወከሲ ፕሮጀክተር', afterLabel: 'ኣብነታዊ ሓሳብ ምርኢት LED',
        beforeDesc: 'ንክፍሊ ኣኼባ ተነባብነት ትሕዝቶ፣ ከባቢያዊ ብርሃን፣ ቦታታት ምርኣይ፣ ዘሎ ስፍሓት መንደቕን ዘለዉ ምትእስሳራት AVን ገምግሙ።',
        afterDesc: 'ንትኽክለኛ ክፍሊ ኣማራጺታት ፕሮጀክተርን ቀጥታ ምርኢትን ኣነጻጽሩ። ጥራይ፣ ርሕቀት ምርኣይ፣ ብርሃን፣ ድምጽን ድሌታት ጽገናን ምስ ዝተመርጸ መሳርሒ ኣረጋግጹ።'
      },
      bole_billboard: {
        title: 'ሓሳብ ናይ ደገ ምልክታ', category: 'ናይ ደገ ንግዳዊ ምልክታ (DOOH)',
        beforeLabel: 'ኣብነታዊ መወከሲ ዝተሓትመ ምልክታ', afterLabel: 'ኣብነታዊ ሓሳብ ናይ ደገ LED',
        beforeDesc: 'መደብ ናይ ደገ ምልክታ ርሕቀት ምርኣይ፣ ከባቢያዊ ብርሃን፣ ኩነታት ኣየር፣ ተኸላ፣ ፍቓዳት ከባቢን መእተዊ ጽገናን ከጠቓልል ኣለዎ።',
        afterDesc: 'ኣማራጺ LED ናይ ብርሃን፣ ሓለዋ ሽፋን፣ ሓይሊ፣ ጽዕነት መዋቕር፣ ቁጽጽር ትሕዝቶን ዝምልከቱ ፍቓዳትን ኣብ ቦታ ዝተመርኮሰ ገምጋም የድልዮ። ነፍሲ ወከፍ ድሌት ንዝተሓሰበ መሳርሕን ቦታን ኣረጋግጹ።'
      },
      control_room_soc: {
        title: 'ሓሳብ ምርኢት ክፍሊ ቁጽጽር', category: 'መንግስትን መሰረተ ልምዓትን',
        beforeLabel: 'ኣብነታዊ መወከሲ መንደቕ ሞኒተር', afterLabel: 'ኣብነታዊ ሓሳብ ምርኢት LED',
        beforeDesc: 'ንክፍሊ ቁጽጽር ብዝሒ ምንጭታት፣ ቦታታት ምርኣይ፣ ኣሰራርዓ ምርኢት፣ ሰዓታት ስራሕ፣ ድሌታት ተጠባባቕን ኣገባባት ጽገናን መዝግቡ።',
        afterDesc: 'ምርኢትን ሰንሰለት ምልክትን ምስ ድሌታት ስራሕ ገምግሙ። ንናይ መወዳእታ ንድፊ ጥራይ፣ ኣገባብ ቁጽጽር፣ ተጠባባቕነት፣ መእተዊ ጽገናን ኩነታት ከባቢን ኣረጋግጹ።'
      }
    }
  },
  so: {
    tag: 'Fikradaha shaashadaha goobaha ee tusaalaha ah',
    badge: 'Sawirro tusaale ah',
    title: 'Eeg fikradaha shaashadaha ee noocyada goobaha caadiga ah',
    intro: 'Sawiradani waa tusaalayaal; ma aha sawirro ka hor iyo ka dib ah oo mashaariic DemaQ oo dhammaaday. Naqshadda iyo waxqabadka dhabta ahi waxay ku xiran yihiin goobta, qalabka la doortay iyo baahiyaha mashruuca ee la xaqiijiyey.',
    showReference: 'Tus sawirka tixraaca tusaalaha ah',
    referenceA: 'Tixraac A',
    showBoth: 'Tus labada sawir ee tusaalaha ah',
    showConcept: 'Tus sawirka fikradda LED ee tusaalaha ah',
    referenceB: 'Tixraac B',
    daylight: 'Maalin',
    evening: 'Fiid',
    scenariosAria: 'Xaaladaha goobaha',
    scenarioNote: 'Xaalad tusaale ah · ma aha mashruuc la rakibay',
    compareAria: 'Isbarbardhigga sawirka ka hor iyo ka dib',
    reference: 'Tixraac: {label}',
    drag: '◀ Jiid simbiriiraha ▶',
    planning: 'Su’aalaha qorshaynta:',
    design: 'Tixgelinta naqshadda:',
    imageryNote: 'Sawirro tusaale ah oo keliya; ma tilmaamayaan waxqabad mashruuc.',
    configure: 'Ku habee xisaabiyaha',
    requestQuote: 'Codso qiimaynta mashruuca dhammaystiran',
    scenarios: {
      church_sanctuary: {
        title: 'Fikradda shaashadda goobta cibaadada', category: 'Goobta Cibaadada',
        beforeLabel: 'Tixraac projector oo tusaale ah', afterLabel: 'Fikrad shaashad LED oo tusaale ah',
        beforeDesc: 'Marka aad qorshaynayso shaashad goob cibaado, qiimee iftiinka goobta, masaafada iyo dusha projector-ka, khadadka aragga, waxa la tusayo iyo qaabka qolka.',
        afterDesc: 'Shaashadda LED waa hal doorasho oo la qiimayn karo. Pixel pitch-ka, iftiinka, rakibaadda, helitaanka dayactirka iyo waxqabadka loo baahan yahay waa in laga go’aamiyaa goobta iyo badeecadda la doortay.'
      },
      banking_boardroom: {
        title: 'Fikradda shaashadda qolka shirarka', category: 'Bangiyada iyo Shirkadaha',
        beforeLabel: 'Tixraac projector oo tusaale ah', afterLabel: 'Fikrad shaashad LED oo tusaale ah',
        beforeDesc: 'Qolka shirarka, dib u eeg akhrisnaanta waxa la tusayo, iftiinka goobta, meelaha laga daawado, meesha darbiga ee la heli karo iyo xiriirada AV ee jira.',
        afterDesc: 'Isbarbar dhig doorashooyinka projector-ka iyo shaashadda tooska ah ee qolka dhabta ah. Xaqiiji xallinta, masaafada daawashada, iftiinka, codka iyo baahiyaha dayactirka ee qalabka la doortay.'
      },
      bole_billboard: {
        title: 'Fikradda calaamadaha dibadda', category: 'Xayeysiiska Ganacsiga Dibadda (DOOH)',
        beforeLabel: 'Tixraac calaamad daabacan oo tusaale ah', afterLabel: 'Fikrad LED dibadda ah oo tusaale ah',
        beforeDesc: 'Qorshaynta calaamadaha dibaddu waa inay tixgelisaa masaafada daawashada, iftiinka goobta, cimilada, rakibaadda, oggolaanshaha deegaanka iyo helitaanka dayactirka.',
        afterDesc: 'Doorashada LED waxay u baahan tahay dib-u-eegis goobta ah oo ku saabsan iftiinka, ilaalinta daboolka, korontada, culayska qaab-dhismeedka, xakamaynta waxa la tusayo iyo oggolaanshaha khuseeya. Xaqiiji shuruud kasta qalabka iyo goobta la soo jeediyey.'
      },
      control_room_soc: {
        title: 'Fikradda shaashadda qolka xakamaynta', category: 'Dowladda iyo Kaabayaasha',
        beforeLabel: 'Tixraac darbi monitor oo tusaale ah', afterLabel: 'Fikrad shaashad LED oo tusaale ah',
        beforeDesc: 'Qolka xakamaynta, diiwaan geli tirada ilaha, meelaha laga daawado, qaababka shaashadaha, saacadaha shaqada, baahiyaha kaydka iyo habraacyada dayactirka.',
        afterDesc: 'Qiimee shaashadda iyo silsiladda signal-ka marka loo eego baahiyaha hawlgalka. Naqshadda kama dambaysta ah xaqiiji xallinta, habka xakamaynta, kaydka, helitaanka dayactirka iyo xaaladaha deegaanka.'
      }
    }
  }
});

/** Tech-guide badges and controller-list prose (supportedControllers in data/mockData.ts), keyed by English text. */
export const productExtrasText = defineSectionText({
  en: {
    techBadges: { gob: 'P2.5 & Above In-Stock', cob: '<P2.5 Custom Import', smd: 'Touring & Billboards' },
    phrases: {
      'Global Industry Standard': 'Global Industry Standard',
      'Full support for COEX, NovaPro UHD, VX1000, Taurus TB30/TB50 cloud players, and A10s Pro receiving cards. NovaLCT calibration.': 'Full support for COEX, NovaPro UHD, VX1000, Taurus TB30/TB50 cloud players, and A10s Pro receiving cards. NovaLCT calibration.',
      'Asynchronous & Cloud Display': 'Asynchronous & Cloud Display',
      'Expert setup for HDPlayer, C16/C36/A6 asynchronous controllers, Wi-Fi 4G remote cloud clustering, and HD-R512T cards.': 'Expert setup for HDPlayer, C16/C36/A6 asynchronous controllers, Wi-Fi 4G remote cloud clustering, and HD-R512T cards.',
      'High-Resolution Media Processing': 'High-Resolution Media Processing',
      'Certified configuration for Z6 PRO, X8e super controllers, i5/i9 plus receiving cards, and LEDVISION visual mapping software.': 'Certified configuration for Z6 PRO, X8e super controllers, i5/i9 plus receiving cards, and LEDVISION visual mapping software.',
      'Classic Broadcast Sending Systems': 'Classic Broadcast Sending Systems',
      'Hardware repair, firmware updates, and calibration for TS802, TS901 sending cards, and RV908M receiver hubs.': 'Hardware repair, firmware updates, and calibration for TS802, TS901 sending cards, and RV908M receiver hubs.',
      'Hollywood XR & Virtual Production': 'Hollywood XR & Virtual Production',
      'High-end cinema studio synchronization with Tessera SX40 4K processors, DynaCal dynamic calibration, and Genlock phase offset.': 'High-end cinema studio synchronization with Tessera SX40 4K processors, DynaCal dynamic calibration, and Genlock phase offset.'
    }
  },
  am: {
    techBadges: { gob: 'P2.5 እና ከዚያ በላይ በክምችት', cob: 'ከP2.5 በታች በትዕዛዝ', smd: 'ጉብኝት እና ቢልቦርዶች' },
    phrases: {
      'Global Industry Standard': 'ዓለም አቀፍ የኢንዱስትሪ መለኪያ',
      'Full support for COEX, NovaPro UHD, VX1000, Taurus TB30/TB50 cloud players, and A10s Pro receiving cards. NovaLCT calibration.': 'ለCOEX፣ NovaPro UHD፣ VX1000፣ Taurus TB30/TB50 ክላውድ ማጫወቻዎች እና A10s Pro መቀበያ ካርዶች ሙሉ ድጋፍ። የNovaLCT ማስተካከያ።',
      'Asynchronous & Cloud Display': 'አሲንክሮናስ እና ክላውድ ማሳያ',
      'Expert setup for HDPlayer, C16/C36/A6 asynchronous controllers, Wi-Fi 4G remote cloud clustering, and HD-R512T cards.': 'ለHDPlayer፣ C16/C36/A6 አሲንክሮናስ ቆጣጠሪዎች፣ በWi-Fi 4G የርቀት ክላውድ ትስስር እና HD-R512T ካርዶች የባለሙያ ማዋቀር።',
      'High-Resolution Media Processing': 'ከፍተኛ ጥራት ያለው የሚዲያ ፕሮሰሲንግ',
      'Certified configuration for Z6 PRO, X8e super controllers, i5/i9 plus receiving cards, and LEDVISION visual mapping software.': 'ለZ6 PRO፣ X8e ቆጣጠሪዎች፣ i5/i9 plus መቀበያ ካርዶች እና LEDVISION የካርታ ሶፍትዌር የተረጋገጠ ማዋቀር።',
      'Classic Broadcast Sending Systems': 'ክላሲክ የብሮድካስት መላኪያ ስርዓቶች',
      'Hardware repair, firmware updates, and calibration for TS802, TS901 sending cards, and RV908M receiver hubs.': 'ለTS802፣ TS901 መላኪያ ካርዶች እና RV908M መቀበያ ሃቦች የሃርድዌር ጥገና፣ የፈርምዌር ማሻሻያ እና ማስተካከያ።',
      'Hollywood XR & Virtual Production': 'XR እና ምናባዊ ፕሮዳክሽን',
      'High-end cinema studio synchronization with Tessera SX40 4K processors, DynaCal dynamic calibration, and Genlock phase offset.': 'በTessera SX40 4K ፕሮሰሰሮች፣ DynaCal ተለዋዋጭ ማስተካከያ እና Genlock phase offset ከፍተኛ ደረጃ የሲኒማ ስቱዲዮ ማመሳሰል።'
    }
  },
  om: {
    techBadges: { gob: 'P2.5 fi isaa ol kuusaa keessa', cob: 'P2.5 gadii ajajaan', smd: 'Imala fi billboordii' },
    phrases: {
      'Global Industry Standard': 'Sadarkaa industirii addunyaa',
      'Full support for COEX, NovaPro UHD, VX1000, Taurus TB30/TB50 cloud players, and A10s Pro receiving cards. NovaLCT calibration.': 'Deeggarsa guutuu COEX, NovaPro UHD, VX1000, taphachiistota cloud Taurus TB30/TB50 fi kaardii fudhataa A10s Pro. Sirreeffama NovaLCT.',
      'Asynchronous & Cloud Display': 'Agarsiisa asynchronous fi cloud',
      'Expert setup for HDPlayer, C16/C36/A6 asynchronous controllers, Wi-Fi 4G remote cloud clustering, and HD-R512T cards.': 'Qindeessa ogeessaa HDPlayer, controller asynchronous C16/C36/A6, walitti qabama cloud fagoo Wi-Fi 4G fi kaardii HD-R512T.',
      'High-Resolution Media Processing': 'Processing miidiyaa qulqullina olaanaa',
      'Certified configuration for Z6 PRO, X8e super controllers, i5/i9 plus receiving cards, and LEDVISION visual mapping software.': 'Qindaa’ina mirkanaa’e Z6 PRO, controller X8e, kaardii fudhataa i5/i9 plus fi sooftiweerii mapping LEDVISION.',
      'Classic Broadcast Sending Systems': 'Sirnoota ergaa tamsaasaa klaasikaa',
      'Hardware repair, firmware updates, and calibration for TS802, TS901 sending cards, and RV908M receiver hubs.': 'Suphaa meeshaa, haaromsa firmware fi sirreeffama kaardii ergaa TS802, TS901 fi hub fudhataa RV908M.',
      'Hollywood XR & Virtual Production': 'XR fi oomisha fakkeessaa',
      'High-end cinema studio synchronization with Tessera SX40 4K processors, DynaCal dynamic calibration, and Genlock phase offset.': 'Walsimsiisa istuudiyoo siinamaa sadarkaa olaanaa processor Tessera SX40 4K, sirreeffama DynaCal fi Genlock phase offset waliin.'
    }
  },
  ti: {
    techBadges: { gob: 'P2.5 ን ልዕሊኡን ኣብ ክምችት', cob: 'ትሕቲ P2.5 ብትእዛዝ', smd: 'ዑደትን ቢልቦርድታትን' },
    phrases: {
      'Global Industry Standard': 'ዓለምለኻዊ መለክዒ ኢንዱስትሪ',
      'Full support for COEX, NovaPro UHD, VX1000, Taurus TB30/TB50 cloud players, and A10s Pro receiving cards. NovaLCT calibration.': 'ምሉእ ደገፍ ን COEX፣ NovaPro UHD፣ VX1000፣ ክላውድ ተጻወትቲ Taurus TB30/TB50ን መቐበሊ ካርድታት A10s Proን። ምስትኽኻል NovaLCT።',
      'Asynchronous & Cloud Display': 'ኣሲንክሮናዊን ክላውድን ምርኢት',
      'Expert setup for HDPlayer, C16/C36/A6 asynchronous controllers, Wi-Fi 4G remote cloud clustering, and HD-R512T cards.': 'ክኢላዊ ምድላው ን HDPlayer፣ ኣሲንክሮናውያን መቆጻጸርቲ C16/C36/A6፣ ብWi-Fi 4G ርሑቕ ምትእስሳር ክላውድን ካርድታት HD-R512Tን።',
      'High-Resolution Media Processing': 'ልዑል ጥራይ ዘለዎ ሚድያ ፕሮሰሲንግ',
      'Certified configuration for Z6 PRO, X8e super controllers, i5/i9 plus receiving cards, and LEDVISION visual mapping software.': 'ዝተረጋገጸ ምድላው ን Z6 PRO፣ መቆጻጸርቲ X8e፣ መቐበሊ ካርድታት i5/i9 plusን ሶፍትዌር mapping LEDVISIONን።',
      'Classic Broadcast Sending Systems': 'ክላሲካውያን ስርዓታት ምስዳድ ብሮድካስት',
      'Hardware repair, firmware updates, and calibration for TS802, TS901 sending cards, and RV908M receiver hubs.': 'ጽገና ሃርድዌር፣ ምሕዳስ firmwareን ምስትኽኻልን ን TS802፣ TS901 መስደዲ ካርድታትን RV908M መቐበሊ ሃብታትን።',
      'Hollywood XR & Virtual Production': 'XRን ምናባዊ ፕሮዳክሽንን',
      'High-end cinema studio synchronization with Tessera SX40 4K processors, DynaCal dynamic calibration, and Genlock phase offset.': 'ልዑል ደረጃ ምስምማዕ ስቱድዮ ሲነማ ምስ Tessera SX40 4K ፕሮሰሰራት፣ ምስትኽኻል DynaCalን Genlock phase offsetን።'
    }
  },
  so: {
    techBadges: { gob: 'P2.5 iyo ka sarreeya waa diyaar', cob: 'Ka yar P2.5 dalab', smd: 'Socdaal iyo boodhadh' },
    phrases: {
      'Global Industry Standard': 'Heerka caalamiga ah ee warshadaha',
      'Full support for COEX, NovaPro UHD, VX1000, Taurus TB30/TB50 cloud players, and A10s Pro receiving cards. NovaLCT calibration.': 'Taageero buuxda oo COEX, NovaPro UHD, VX1000, ciyaartoyda cloud Taurus TB30/TB50 iyo kaararka qaabilaadda A10s Pro. Hagaajinta NovaLCT.',
      'Asynchronous & Cloud Display': 'Shaashad asynchronous iyo cloud ah',
      'Expert setup for HDPlayer, C16/C36/A6 asynchronous controllers, Wi-Fi 4G remote cloud clustering, and HD-R512T cards.': 'Habayn khabiir oo HDPlayer, controller-yada asynchronous C16/C36/A6, isku-xidhka cloud-ka fog ee Wi-Fi 4G iyo kaararka HD-R512T.',
      'High-Resolution Media Processing': 'Habaynta warbaahinta xallinta sare',
      'Certified configuration for Z6 PRO, X8e super controllers, i5/i9 plus receiving cards, and LEDVISION visual mapping software.': 'Habayn la xaqiijiyey oo Z6 PRO, controller-yada X8e, kaararka qaabilaadda i5/i9 plus iyo barnaamijka mapping-ka LEDVISION.',
      'Classic Broadcast Sending Systems': 'Nidaamyada dirista baahinta ee caadiga ah',
      'Hardware repair, firmware updates, and calibration for TS802, TS901 sending cards, and RV908M receiver hubs.': 'Dayactirka qalabka, cusboonaysiinta firmware-ka iyo hagaajinta kaararka dirista TS802, TS901 iyo hub-yada qaabilaadda RV908M.',
      'Hollywood XR & Virtual Production': 'XR iyo wax-soo-saarka farsamada',
      'High-end cinema studio synchronization with Tessera SX40 4K processors, DynaCal dynamic calibration, and Genlock phase offset.': 'Isku-dubbaridka istuudiyaha shineemada heer sare ah oo leh processor-yada Tessera SX40 4K, hagaajinta DynaCal iyo Genlock phase offset.'
    }
  }
});
