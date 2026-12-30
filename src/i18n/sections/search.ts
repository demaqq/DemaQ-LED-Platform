import { defineSectionText } from '../sectionText';

/** Search dialog copy that is not in translations.ts. Search terms behind the chips stay in English. */
export const searchText = defineSectionText({
  en: {
    dialog: 'Search the site',
    clear: 'Clear search',
    categories: 'Search categories',
    navigate: 'to navigate',
    select: 'to select',
    controllers: '{brand} processors and sending cards',
    pitch: 'Recommended pitch: {pitch}',
    controllerCategory: 'Controllers',
    chips: ['P2.5 GOB (in stock)', 'COB (under P2.5)', 'Outdoor billboard', 'Stage rental', 'NovaStar controllers', 'Wall calculator', 'AI planner', 'AR camera tool', 'Screen repair', 'Church screens']
  },
  am: {
    dialog: 'በድረ-ገጹ ይፈልጉ',
    clear: 'ፍለጋውን አጽዳ',
    categories: 'የፍለጋ ምድቦች',
    navigate: 'ለመንቀሳቀስ',
    select: 'ለመምረጥ',
    controllers: 'የ{brand} ፕሮሰሰሮች እና መላኪያ ካርዶች',
    pitch: 'የሚመከር ፒች: {pitch}',
    controllerCategory: 'መቆጣጠሪያዎች',
    chips: ['P2.5 GOB (በክምችት)', 'COB (ከP2.5 በታች)', 'የውጭ ቢልቦርድ', 'የመድረክ ኪራይ', 'የNovaStar መቆጣጠሪያዎች', 'የስክሪን ማስያ', 'የAI እቅድ አውጪ', 'የAR ካሜራ መሣሪያ', 'የስክሪን ጥገና', 'የቤተ ክርስቲያን ስክሪኖች']
  },
  om: {
    dialog: 'Marsariitii keessa barbaadi',
    clear: 'Barbaacha haqi',
    categories: 'Ramaddii barbaachaa',
    navigate: 'sochoosuuf',
    select: 'filachuuf',
    controllers: 'Pirooseesaroota fi kaardiiwwan ergituu {brand}',
    pitch: 'Pitch gorfamu: {pitch}',
    controllerCategory: 'To’attoota',
    chips: ['P2.5 GOB (kuusaa keessa)', 'COB (P2.5 gadi)', 'Billboordii alaa', 'Kiraa waltajjii', 'To’attoota NovaStar', 'Shallagduu iskiriinii', 'Karoorsaa AI', 'Meeshaa kaameraa AR', 'Suphaa iskiriinii', 'Iskiriinii mana sagadaa']
  },
  ti: {
    dialog: 'ኣብዚ መርበብ ድለዩ',
    clear: 'ምድላይ ኣጽሪ',
    categories: 'ምድባት ምድላይ',
    navigate: 'ንምንቅስቓስ',
    select: 'ንምምራጽ',
    controllers: 'ፕሮሰሰራትን መልኣኺ ካርድታትን {brand}',
    pitch: 'ዝምከር ፒች: {pitch}',
    controllerCategory: 'መቆጻጸሪታት',
    chips: ['P2.5 GOB (ኣብ ክምችት)', 'COB (ትሕቲ P2.5)', 'ናይ ደገ ቢልቦርድ', 'ክራይ መድረኽ', 'መቆጻጸሪታት NovaStar', 'መስልሒ ስክሪን', 'መውጽኢ ውጥን AI', 'መሳርሒ ካሜራ AR', 'ጽገና ስክሪን', 'ስክሪን ቤተ ክርስቲያን']
  },
  so: {
    dialog: 'Ka raadi bogga',
    clear: 'Nadiifi raadinta',
    categories: 'Qaybaha raadinta',
    navigate: 'si aad u dhaqaaqdo',
    select: 'si aad u doorato',
    controllers: 'Processor-rada iyo kaararka dirista ee {brand}',
    pitch: 'Pitch-ka lagu taliyey: {pitch}',
    controllerCategory: 'Xakameeyayaal',
    chips: ['P2.5 GOB (diyaar)', 'COB (ka yar P2.5)', 'Boorka dibadda', 'Kirada masraxa', 'Xakameeyayaasha NovaStar', 'Xisaabiyaha shaashadda', 'Qorsheeyaha AI', 'Qalabka kamaradda AR', 'Dayactirka shaashadda', 'Shaashadaha kaniisadda']
  }
});
