import {
  LEDProduct, LEDSolution, LEDCaseStudy, LEDInquiry,
  SiteConfig, PortfolioItem, BlogPost, MaintenanceRequest,
  AdminAlertSettings, AlertNotification
} from '../types';
import { CABINET_FORMATS, exactPitchMm, moduleById, pitchCode } from './ledModules';

/** Spec fields of a product series, read from the module catalog so every tool quotes the same figures. */
const fromCatalog = (moduleIds: readonly string[]) => {
  const specs = moduleIds.map(id => {
    const spec = moduleById(id);
    if (!spec) throw new Error(`Unknown LED module ${id}`);
    return spec;
  });
  const lo = Math.min(...specs.map(s => s.brightnessNits[0]));
  const hi = Math.max(...specs.map(s => s.brightnessNits[1]));
  return {
    moduleIds,
    pixelPitches: [...new Set(specs.map(pitchCode))],
    brightnessNits: hi,
    brightnessRangeNits: [lo, hi] as const,
    refreshRateHz: Math.max(...specs.flatMap(s => s.refreshHz)),
    viewingDistanceMinM: Math.round(Math.min(...specs.map(exactPitchMm)) * 10) / 10
  };
};

export const initialSiteConfig: SiteConfig = {
  brandName: 'DemaQ Digital Solution',
  tagline: 'Premier LED Screen Manufacturer & Video Wall Systems in Ethiopia',
  heroHeadline: 'Direct LED Display Solutions: Local In-Stock Inventory & Custom Import.',
  heroDescription: 'From high-durability in-stock P2.5+ GOB & SMD panels ready for immediate nationwide dispatch across Ethiopia, to custom-ordered sub-P2.5 Flip-Chip COB Micro-LEDs and 7,680Hz XR cinema studio volumes. Fully supporting NovaStar, Huidu, Colorlight, Linsn, and Brompton.',
  contactEmail: 'contact@demaqdigital.com',
  phone: '+251 942 992 799',
  location: 'Bole Sub-City, Addis Ababa, Ethiopia',
  city: 'Addis Ababa',
  country: 'Ethiopia',
  facebookUrl: 'https://facebook.com/demaqdigitalsolution',
  instagramUrl: 'https://instagram.com/demaqdigitalsolution',
  tiktokUrl: 'https://tiktok.com/@demaqdigitalsolution',
  telegramUrl: 'https://t.me/demaqdigital',
  whatsappUrl: 'https://wa.me/251942992799',
  certifications: 'CE · RoHS · ETL · FCC · TUV · ISO 9001 · EMC Class B',
  warrantyPeriod: '5-Year Commercial Replacement Warranty'
};

export const supportedControllers = [
  {
    name: 'NovaStar',
    tagline: 'Global Industry Standard',
    description: 'Full support for COEX, NovaPro UHD, VX1000, Taurus TB30/TB50 cloud players, and A10s Pro receiving cards. NovaLCT calibration.',
    logoText: 'NOVASTAR',
    accent: 'border-cyan-500/40 text-cyan-300'
  },
  {
    name: 'Huidu',
    tagline: 'Asynchronous & Cloud Display',
    description: 'Expert setup for HDPlayer, C16/C36/A6 asynchronous controllers, Wi-Fi 4G remote cloud clustering, and HD-R512T cards.',
    logoText: 'HUIDU',
    accent: 'border-amber-500/40 text-amber-300'
  },
  {
    name: 'Colorlight',
    tagline: 'High-Resolution Media Processing',
    description: 'Certified configuration for Z6 PRO, X8e super controllers, i5/i9 plus receiving cards, and LEDVISION visual mapping software.',
    logoText: 'COLORLIGHT',
    accent: 'border-emerald-500/40 text-emerald-300'
  },
  {
    name: 'Linsn',
    tagline: 'Classic Broadcast Sending Systems',
    description: 'Hardware repair, firmware updates, and calibration for TS802, TS901 sending cards, and RV908M receiver hubs.',
    logoText: 'LINSN',
    accent: 'border-purple-500/40 text-purple-300'
  },
  {
    name: 'Brompton Technology',
    tagline: 'Hollywood XR & Virtual Production',
    description: 'High-end cinema studio synchronization with Tessera SX40 4K processors, DynaCal dynamic calibration, and Genlock phase offset.',
    logoText: 'BROMPTON',
    accent: 'border-blue-500/40 text-blue-300'
  }
];

export const portfolioItems: PortfolioItem[] = [
  {
    id: 'port-1',
    title: 'LED display concept for live events',
    venue: 'Illustrative application',
    location: 'Not a completed project',
    screenSize: 'Set from your project brief',
    pitch: 'Select after reviewing viewing distance',
    category: 'Concert & Event Staging',
    image: '/src/assets/images/demaq_concert_millennium_1793720831799.webp',
    metric: 'Illustrative image · specifications vary'
  },
  {
    id: 'port-2',
    title: 'Outdoor LED signage concept',
    venue: 'Illustrative application',
    location: 'Not a completed project',
    screenSize: 'Set from your project brief',
    pitch: 'Select for site conditions and viewing distance',
    category: 'Outdoor 3D Billboard',
    image: '/src/assets/images/led_outdoor_dooh_bole_1793718498687.webp',
    metric: 'Illustrative image · specifications vary'
  },
  {
    id: 'port-3',
    title: 'LED display concept for a worship venue',
    venue: 'Illustrative application',
    location: 'Not a completed project',
    screenSize: 'Set from your project brief',
    pitch: 'Select after reviewing viewing distance',
    category: 'House of Worship',
    image: '/src/assets/images/demaq_sanctuary_worship_1793720829466.webp',
    metric: 'Illustrative image · specifications vary'
  },
  {
    id: 'port-4',
    title: 'Control-room display concept',
    venue: 'Illustrative application',
    location: 'Not a completed project',
    screenSize: 'Set from your project brief',
    pitch: 'Select after reviewing viewing distance',
    category: 'Control Room SOC',
    image: '/src/assets/images/demaq_soc_command_center_1793720831085.webp',
    metric: 'Illustrative image · specifications vary'
  }
];

export const blogPosts: BlogPost[] = [
  {
    id: 'blog-1',
    title: 'GOB LED modules: what surface encapsulation does and does not establish',
    category: 'Technical',
    readTime: '4 min read',
    date: 'September 2026',
    excerpt: 'A coating may change a module’s surface, but it does not by itself prove impact resistance, ingress protection, or a particular service life.',
    content: `GOB (Glue-on-Board) commonly describes LED modules with a transparent protective material applied over the LED surface. The construction and performance depend on the specific module and supplier; the label alone is not a test result.

Before specifying a module, request its current datasheet and test documentation. Confirm the tested protection level, whether it applies to the front or the complete assembly, approved cleaning methods, repair procedure, and warranty exclusions. Do not infer an IP rating or impact rating from the term GOB.

For outdoor installations, assess the complete enclosure and installation conditions against the relevant requirements. IEC 60529 defines the IP Code classification for enclosures; a module label is not a substitute for checking the finished display and its power, signal, and mounting components.`,
    image: '/src/assets/images/demaq_sanctuary_worship_1793720829466.webp',
    tags: ['GOB LED', 'Module specification', 'Ingress protection'],
    automated: false,
    published: false,
    directLinks: [
      {
        title: 'IEC 60529: Degrees of protection provided by enclosures (IP Code)',
        url: 'https://webstore.iec.ch/en/publication/2452',
        publisher: 'International Electrotechnical Commission',
        category: 'standard',
        standardCode: 'IEC 60529'
      }
    ]
  },
  {
    id: 'blog-2',
    title: 'Choosing LED pixel pitch: a practical planning method',
    category: 'Buyer Guide',
    readTime: '5 min read',
    date: 'August 2026',
    excerpt: 'Pixel pitch affects pixel density, but there is no universal minimum viewing distance. Choose from audience distance, content, resolution, and budget.',
    content: `Pixel pitch is the distance between the centers of adjacent pixels, usually stated in millimetres. For a given active display width, a smaller pitch generally means more pixels can fit across that width. The exact pixel matrix depends on the selected module and cabinet layout.

Plan from the actual viewing positions and content. Fine text, data dashboards, and close audiences may call for a denser pixel matrix than large graphics viewed from farther away. There is no single pitch-to-viewing-distance rule that guarantees the same result for every viewer, content type, brightness, and display.

Before ordering, document the closest and farthest viewing points, required content resolution, active screen dimensions, module/cabinet increments, and budget. Ask the supplier to provide a layout drawing showing the resulting pixel resolution. Treat any pitch recommendation as a design estimate until the final product and layout are confirmed.`,
    image: '/src/assets/images/led_boardroom_cob_realistic_1790852796887.webp',
    tags: ['Pixel pitch', 'Resolution', 'Viewing distance'],
    automated: false,
    published: false,
    directLinks: []
  },
  {
    id: 'blog-3',
    title: 'Selecting a controller for an LED display',
    category: 'Technical',
    readTime: '6 min read',
    date: 'October 2026',
    excerpt: 'Compare processor capacity, input formats, control workflow, synchronization, and service requirements against the display layout.',
    content: `An LED display controller receives video or playback content and maps it to the receiving system and pixel layout. Different products support different input formats, output capacities, processing features, and software workflows; a brand name alone does not establish compatibility.

Before selecting equipment, confirm:
- The total pixel resolution and the controller's supported load at the required frame rate.
- The source connections, signal format, scaling needs, and expected end-to-end latency.
- Whether the application needs live switching, scheduled playback, remote management, genlock, or camera-specific processing.
- The exact receiving cards, firmware, configuration software, and approved signal path in the supplier's current documentation.

For a quote, have the integrator validate the complete model numbers and configuration against the final screen layout. Avoid claims such as “zero latency” or camera compatibility without measurements for the actual system.`,
    image: '/src/assets/images/led_control_room_cob_realistic_1790852833333.webp',
    tags: ['LED controllers', 'System design', 'Compatibility'],
    automated: false,
    published: false
  },
  {
    id: 'blog-4',
    title: 'What an IP rating tells you about an outdoor LED display',
    category: 'Industry News',
    readTime: '3 min read',
    date: 'October 2026',
    excerpt: 'The IEC IP Code classifies enclosure protection. Check the rating for the assembled product and installation—not just an individual module.',
    content: `The IP Code in IEC 60529 classifies degrees of protection provided by enclosures for electrical equipment. A stated rating should be tied to the tested enclosure and documented conditions.

When reviewing an outdoor display, check which assembly the rating covers and whether the front, rear, connectors, power supplies, and service openings have the required protection. Installation details, cable entry, orientation, maintenance, and the environment can affect the complete system.

An IP code does not by itself establish wind-load capacity, corrosion resistance, brightness, electrical safety, or suitability for a particular site. Request the applicable reports and have structural and electrical requirements reviewed for the actual installation.`,
    image: '/src/assets/images/led_outdoor_dooh_bole_1793718498687.webp',
    tags: ['IEC 60529', 'IP Code', 'Outdoor displays'],
    directLinks: [
      {
        title: 'IEC 60529: Degrees of protection provided by enclosures (IP Code)',
        url: 'https://webstore.iec.ch/en/publication/2452',
        publisher: 'International Electrotechnical Commission',
        category: 'standard',
        standardCode: 'IEC 60529'
      }
    ],
    automated: false,
    published: false
  },
  {
    id: 'blog-5',
    title: 'Testing LED displays for camera use',
    category: 'Projects',
    readTime: '5 min read',
    date: 'October 2026',
    excerpt: 'Refresh rate alone cannot guarantee artifact-free footage. Validate the panel, processor, camera, shutter, and capture settings together.',
    content: `LED refresh rate and camera frame rate describe different parts of a display-and-camera system. A high refresh specification by itself does not guarantee that camera footage will be free of flicker, scan lines, banding, or moiré.

The result can depend on the display's scan and drive behavior, processor configuration, camera sensor readout, shutter or exposure time, frame rate, and brightness settings. For production work, test the exact panel and processing chain with the intended camera and capture settings at the expected operating levels.

Record the tested configuration and limitations. Do not promise compatibility with a camera model or frame rate based only on a panel's headline refresh-rate number.`,
    image: '/src/assets/images/led_virtual_xr_real_1790853110437.webp',
    tags: ['Refresh rate', 'Camera testing', 'LED displays'],
    automated: false,
    published: false
  },
  {
    id: 'blog-6',
    title: 'Plan service access before installing an LED wall',
    category: 'Technical',
    readTime: '4 min read',
    date: 'October 2026',
    excerpt: 'Access direction, support structure, cable routing, and replacement procedures should be part of the design—not assumptions made after installation.',
    content: `Service access affects the wall layout, mounting structure, cable routing, and the time and equipment needed for maintenance. Determine whether the selected product is serviced from the front, rear, or both, and confirm the method in the manufacturer's documentation.

Before installation, coordinate the display dimensions and weight with the supporting structure, confirm clearances for service and ventilation, plan safe access equipment, and document power and signal isolation procedures. A magnetic attachment or a slim profile does not establish that a wall is structurally suitable.

Use the actual cabinet and module drawings and obtain competent structural review where required. Keep spare parts and maintenance instructions consistent with the final installed configuration.`,
    image: '/src/assets/images/led_retail_flexible_real_1790853123520.webp',
    tags: ['Maintenance planning', 'Service access', 'Installation'],
    automated: false,
    published: false
  },
  {
    id: 'blog-7',
    title: 'Planning an LED volume for virtual production',
    category: 'Technical',
    readTime: '5 min read',
    date: 'October 2026',
    excerpt: 'A usable volume depends on pixel pitch, camera geometry, lens, tracking, color workflow, and tested display processing—not one headline specification.',
    content: `An in-camera visual-effects volume is a coordinated system that can include LED panels, processing, tracking, rendering, camera, lighting, and color-management workflows. No single panel or processor specification guarantees the result.

Early design should establish camera positions and lenses, required field of view, focus distance, panel geometry, content/rendering pipeline, tracking method, and target frame rates. Then test the intended camera and shutter settings on the actual display system to identify scan artifacts, moiré, exposure limits, and color differences.

Specify measurable acceptance criteria and document the equipment, firmware, calibration, and operating conditions used for tests. Treat unsupported statements such as “zero artifacts” or a fixed color-gamut percentage as unverified until measured for the delivered setup.`,
    image: '/src/assets/images/led_virtual_xr_real_1790853110437.webp',
    tags: ['Virtual production', 'Camera tests', 'System integration'],
    automated: false,
    published: false
  },
  {
    id: 'blog-8',
    title: 'Estimate power requirements from the LED system documentation',
    category: 'Technical',
    readTime: '4 min read',
    date: 'October 2026',
    excerpt: 'Use the selected panels’ documented maximum and typical power figures, then have the complete electrical design checked for the site.',
    content: `Power requirements should be calculated from the exact panel, processor, and power-supply documentation selected for a project. “Typical” and “maximum” consumption are different ratings; neither should be substituted for the other without understanding the manufacturer's test conditions.

Estimate the connected load using the final display area and applicable per-area figures from the product datasheet. Include controllers and ancillary equipment, then have a qualified electrical professional check circuit capacity, protection, cable sizing, earthing, distribution, and local code requirements. Actual consumption varies with the content, brightness, operating mode, and system configuration.

Do not assume that a redundant supply eliminates single points of failure, or that a surge-protection component alone makes the installation safe. Document the source figures and assumptions in the project design.`,
    image: '/src/assets/images/demaq_soc_command_center_1793720831085.webp',
    tags: ['Power planning', 'Electrical design', 'Datasheets'],
    automated: false,
    published: false
  }
];

export const ledProducts: LEDProduct[] = [
  {
    id: 'shield-gob',
    seriesName: 'DEMAQ Shield-GOB Commercial Series',
    category: 'in_stock_commercial',
    packagingTech: 'GOB (Glue-On-Board)',
    availability: 'in_stock',
    deliveryLeadTime: 'In-Stock: Ships in 24 - 48 Hours',
    tagline: 'Armored Epoxy Surface · Impact & Collision Proof · High-Traffic Ready',
    description: 'Our most popular in-stock commercial screen. Features optical epoxy Glue-On-Board encapsulation protecting diodes from accidental knocks, moisture, and dust in retail stores, schools, and churches.',
    ...fromCatalog(['p2.5-gob', 'p3-gob']),
    contrastRatio: '5,000:1',
    cabinetSize: '640 × 480 mm',
    cabinetRatio: 'custom',
    ipRating: 'IP65 surface / IP30 rear',
    maintenance: 'Toolless Magnetic Front',
    powerAvgW: 100,
    powerMaxW: 300,
    weightPerCabinetKg: CABINET_FORMATS['indoor-640x480'].weightKg,
    highlights: [
      'In-stock locally in Addis Ababa for immediate dispatch with zero import delay',
      'GOB glue coating: resists knocks, bumps & wipe-clean moisture resistance',
      'High refresh rate 3,840Hz for crystal-clear smartphone photo & video capture',
      'NovaStar receiving cards pre-installed, calibrated, and burned-in'
    ],
    image: '/src/assets/images/led_boardroom_kazanchis_1793718497790.webp',
    accentBadge: 'IN-STOCK · FAST DISPATCH'
  },
  {
    id: 'apex-rental',
    seriesName: 'DEMAQ Apex-Rental & Staging Series',
    category: 'rental_staging',
    packagingTech: 'SMD Standard',
    availability: 'in_stock',
    deliveryLeadTime: 'In-Stock: Ready for Event Staging',
    tagline: 'Touring Quick-Lock Curve Rigging (-10° to +10°) · Die-Cast Aluminium',
    description: 'In-stock touring workhorse for concert productions, exhibitions, and corporate live events. Features rapid 1-person quick lock mechanisms and drop-tested corner bumpers.',
    ...fromCatalog(['p2.6-rental', 'p2.9-rental', 'p3.9-rental', 'p3.9-rental-out', 'p4.8-rental-out']),
    contrastRatio: '5,000:1',
    cabinetSize: '500 × 500 mm / 500 × 1000 mm',
    cabinetRatio: '1:2',
    ipRating: 'IP30 indoor / IP65 outdoor versions',
    maintenance: 'Front & Rear',
    powerAvgW: 110,
    powerMaxW: 330,
    weightPerCabinetKg: CABINET_FORMATS['rental-500x500'].weightKg,
    highlights: [
      'In-stock inventory with turnkey flight cases and rigging fly-bars',
      'High-precision rotary angle lock: -10°, -5°, 0°, +5°, +10° concave/convex',
      'Magnetic module auto-alignment with single-operator 8-second cabinet hang',
      'IP65 waterproof outdoor touring grade with integrated cable conduits'
    ],
    image: '/src/assets/images/demaq_concert_millennium_1793720831799.webp',
    accentBadge: 'IN-STOCK · RENTAL TOURING'
  },
  {
    id: 'horizon-dooh',
    seriesName: 'DEMAQ Horizon-DOOH Billboard & P4 Outdoor Series',
    category: 'outdoor_dooh',
    packagingTech: 'SMD Standard',
    availability: 'in_stock',
    deliveryLeadTime: 'In-Stock: Fast Module & Cabinet Assembly (24-48 Hours)',
    tagline: '960×960mm Standard Die-Cast Cabinet · P4.0 High Resolution · 5,000+ Nits Direct Sunlight',
    description: 'Our benchmark outdoor commercial video wall platform. Built on standard 960×960mm waterproof die-cast cabinets with P4.0 (240×240 px per cabinet) for high-impact commercial billboards, stadium peripheries, and building facades.',
    ...fromCatalog(['p4-out', 'p5-out', 'p6-out', 'p8-out', 'p10-out']),
    contrastRatio: '5,000:1',
    cabinetSize: '960 × 960 mm waterproof cabinet',
    cabinetRatio: '1:1',
    ipRating: 'IP65 front & rear',
    maintenance: 'Front & Rear',
    powerAvgW: 115,
    powerMaxW: 340,
    weightPerCabinetKg: CABINET_FORMATS['outdoor-960x960'].weightKg,
    highlights: [
      'Standard 960×960mm cabinet dimension with P4.0 (240×240 px resolution/cabinet)',
      'Immediate in-stock module & cabinet availability for 24-48h dispatch in Addis Ababa',
      '5,000 - 7,500 nits typical brightness for direct-sunlight legibility',
      'Energy-saving common-cathode architecture decreases operating power draw by 35%'
    ],
    image: '/src/assets/images/led_commercial_dooh_real_1790750606061.webp',
    accentBadge: 'IN-STOCK · 960×960mm P4 CABINET'
  },
  {
    id: 'nova-pitch-cob',
    seriesName: 'DEMAQ Nova-Pitch Micro-LED & COB Series',
    category: 'fine_pitch_cob',
    packagingTech: 'COB (Flip-Chip Chip-On-Board)',
    availability: 'import_by_order',
    deliveryLeadTime: 'Import by Order: 14 - 21 Days Custom Build',
    tagline: 'Sub-P2.5 Flip-Chip COB Micro-LED · 10,000:1 True Black · Cold Screen',
    description: 'Custom imported to exact project specification. Gold wire-free Flip-Chip COB technology delivers pitch options below P2.5 for mission-critical command rooms and executive suites.',
    ...fromCatalog(['p1.2-cob', 'p1.5-cob', 'p1.8-cob']),
    contrastRatio: '10,000:1',
    cabinetSize: '600 × 337.5 mm (Native 16:9)',
    cabinetRatio: '16:9',
    ipRating: 'IP65 surface / IP30 rear',
    maintenance: 'Toolless Magnetic Front',
    powerAvgW: 80,
    powerMaxW: 240,
    weightPerCabinetKg: CABINET_FORMATS['cob-600x337'].weightKg,
    highlights: [
      'Bespoke production & air-freight imported to your exact dimensional brief',
      'Flip-Chip COB: 10,000:1 contrast with pitch down to P1.2mm',
      'Seamless 16:9 cabinet ratio creates 2K, 4K, 8K, 16K displays with zero scaling distortion',
      'Surface dust/moisture vacuum encapsulation with anti-glare optical finish'
    ],
    image: '/src/assets/images/demaq_boardroom_kazanchis_1793720831641.webp',
    accentBadge: 'IMPORT BY ORDER · COB'
  },
  {
    id: 'matrix-xr',
    seriesName: 'DEMAQ Cinema-XR Virtual Studio Volume',
    category: 'xr_cinema',
    packagingTech: 'COB (Flip-Chip Chip-On-Board)',
    availability: 'import_by_order',
    deliveryLeadTime: 'Import by Order: 18 - 25 Days Custom Build',
    tagline: '7,680Hz Refresh · 240fps Shutter Sync · Wide DCI-P3 Color Gamut',
    description: 'Custom imported broadcast & cinema grade LED volume panels for in-camera visual effects (ICVFX). Engineered with matte diffuser masks eliminating moiré patterns on RED/ARRI cine cameras.',
    ...fromCatalog(['p1.9-rental', 'p2.6-rental']),
    contrastRatio: '5,000:1',
    cabinetSize: '500 × 500 mm',
    cabinetRatio: '1:1',
    ipRating: 'IP30 studio grade',
    maintenance: 'Toolless Magnetic Front',
    powerAvgW: 95,
    powerMaxW: 280,
    weightPerCabinetKg: CABINET_FORMATS['rental-500x500'].weightKg,
    highlights: [
      'Bespoke virtual volume design with ceiling and curved wall configurations',
      '240Hz frame rate synchronization with Genlock & Phase Offset support',
      'Brompton Tessera SX40 & NovaStar COEX native integration',
      '16-bit true grayscale at ultra-low brightness for cinematic HDR10+ gradients'
    ],
    image: '/src/assets/images/led_virtual_xr_real_1790853110437.webp',
    accentBadge: 'IMPORT BY ORDER · XR'
  },
  {
    id: 'flex-form',
    seriesName: 'DEMAQ Flex-Form Creative 3D Series',
    category: 'flexible_creative',
    packagingTech: 'Flexible Silicone',
    availability: 'import_by_order',
    deliveryLeadTime: 'Import by Order: Custom Fabricated to Radius',
    tagline: '120° Bendable Rubber Magnetic Modules for Pillars, Waves & Spheres',
    description: 'Flexible silicone magnetic modules tailored to architectural curves. Seamlessly wrap round building columns, wave ceilings, and concave experiential tunnels.',
    pixelPitches: ['P1.87', 'P2.0', 'P2.5', 'P3.0'],
    brightnessNits: 1200,
    refreshRateHz: 3840,
    contrastRatio: '5,000:1',
    cabinetSize: 'Custom Magnetic Steel Skeleton (320 × 160 mm modules)',
    cabinetRatio: 'custom',
    ipRating: 'IP30 Indoor Architectural',
    maintenance: 'Front Only',
    powerAvgW: 90,
    powerMaxW: 260,
    weightPerCabinetKg: 2.8,
    viewingDistanceMinM: 1.8,
    highlights: [
      'Precision fabricated to match your architectural curvature drawings',
      'Up to 120° convex and concave radius without module cracking',
      'High-density neodymium magnets allow instant snap-on service',
      'Popular for luxury retail flagship stores, museums, and automotive atriums'
    ],
    image: '/src/assets/images/led_retail_flexible_real_1790853123520.webp',
    accentBadge: 'IMPORT BY ORDER · FLEXIBLE'
  }
];

export const ledSolutions: LEDSolution[] = [
  {
    id: 'commercial-retail',
    title: 'Commercial Retail & Houses of Worship',
    subtitle: 'Rugged P2.5+ GOB Displays with Immediate Local Availability',
    description: 'Retail stores, shopping malls, and houses of worship need bright, high-impact visuals that can handle crowds. DEMAQ Shield-GOB provides epoxy glue impact resistance in stock for immediate local delivery.',
    recommendedPitch: 'P2.5 - P3.0 GOB (In-Stock)',
    availabilityNote: 'In-Stock: Dispatches within 24-48 Hours',
    features: ['Armored GOB surface resists knocks & bumps', 'Easy front magnetic module servicing', 'Wipe-clean dust & water resistance', 'High refresh rate eliminates phone photo flicker'],
    applications: ['Luxury Retail Stores', 'Houses of Worship / Churches', 'Shopping Mall Atriums', 'School Auditoriums'],
    image: '/src/assets/images/demaq_sanctuary_worship_1793720829466.webp'
  },
  {
    id: 'control-rooms',
    title: 'Command & Control Operations',
    subtitle: 'Bespoke Sub-P2.5 Flip-Chip COB for 24/7 Monitoring',
    description: 'Mission-critical command centers demand fine pixel pitch (P1.2 – P1.8), zero-fatigue viewing, and dual power/signal loop redundancy. Custom imported to exact architectural dimensions.',
    recommendedPitch: 'P1.2 - P1.5 COB (Custom Import)',
    availabilityNote: 'Import by Order: 14-21 Days Turnaround',
    features: ['10,000:1 contrast ratio with true inky blacks', 'Dual redundant power and data loops', 'Common-cathode cold screen runs 12°C cooler', '100,000-hour MTBF commercial reliability'],
    applications: ['Traffic Management Centers', 'Security Operations Centers (SOC)', 'Utility & Energy Grid Dispatch', 'Financial Trading Floors'],
    image: '/src/assets/images/demaq_soc_command_center_1793720831085.webp'
  },
  {
    id: 'outdoor-dooh',
    title: 'DOOH Mega Billboards & 3D Screens',
    subtitle: 'High-Brightness P3.9 to P10 Outdoor Screens in Stock',
    description: 'Outdoor commercial screens require daylight-conquering brightness and energy efficiency. Available with rapid module assembly from in-stock inventory for billboards and urban facades.',
    recommendedPitch: 'P3.91 - P8.0 Outdoor (In-Stock Modules)',
    availabilityNote: 'In-Stock: Assembled & Tested in 3-5 Days',
    features: ['Up to 7,500 nits high brightness', 'Common-cathode energy saving architecture', 'IP65 storm & sea-salt corrosion resistance', '90° curved corner modules for 3D naked-eye effects'],
    applications: ['City Center Advertising Billboards', 'Highway DOOH Digital Networks', 'Airport & Transit Terminals', 'Stadium Exterior Displays'],
    image: '/src/assets/images/led_outdoor_dooh_bole_1793718498687.webp'
  },
  {
    id: 'xr-studios',
    title: 'XR & Virtual Production Volumes',
    subtitle: 'Broadcast ICVFX Volumes Built to Studio Specification',
    description: 'Hollywood-tier virtual production stages with curved LED volumes and LED ceilings. Synchronized with camera tracking for real-time parallax backgrounds in Unreal Engine.',
    recommendedPitch: 'P1.56 - P2.3 Matrix XR (Custom Import)',
    availabilityNote: 'Import by Order: Complete Turnkey Engineering',
    features: ['7,680Hz ultra-high refresh rate', 'Brompton Tessera SX40 & NovaStar COEX sync', 'True 1/8000s camera shutter compatibility', 'Anti-moiré matte diffuser surface'],
    applications: ['Feature Film Stages', 'Television News Studios', 'Commercial Car Ad Shoots', 'Music Video Production'],
    image: '/src/assets/images/led_virtual_xr_real_1790853110437.webp'
  }
];

export const ledCaseStudies: LEDCaseStudy[] = [];

export const sampleLEDInquiries: LEDInquiry[] = [
  {
    id: 'rfq-2026-001',
    clientName: 'Alexander Vance',
    company: 'Apex Media Group',
    email: 'a.vance@apexmedia.com',
    phone: '+251 911 234 567',
    application: 'Commercial Retail / Atrium',
    seriesInterest: 'DEMAQ Shield-GOB Commercial Series',
    pixelPitch: 'P2.5',
    availabilityRequirement: 'In-Stock Immediate (P2.5+)',
    dimensionsWidthM: 7.68,
    dimensionsHeightM: 2.88,
    installationType: 'Wall Mounted',
    projectLocation: 'Bole, Addis Ababa',
    budgetRange: 'Official Proforma Requested',
    details: 'Need in-stock P2.5 GOB panels for immediate delivery to retail flagship store. Anti-collision is required.',
    timestamp: 'Today at 3:15 PM',
    status: 'engineering_review'
  },
  {
    id: 'rfq-2026-002',
    clientName: 'Dr. Karolina Lind',
    company: 'Nordic Operations Grid',
    email: 'k.lind@nordicgrid.se',
    phone: '+46 8 123 4567',
    application: 'Mission-Critical Control Room',
    seriesInterest: 'DEMAQ Nova-Pitch Micro-LED & COB Series',
    pixelPitch: 'P1.25',
    availabilityRequirement: 'Custom Import by Order (<P2.5 / COB)',
    dimensionsWidthM: 9.6,
    dimensionsHeightM: 2.7,
    installationType: 'Wall Mounted',
    projectLocation: 'Stockholm, Sweden',
    budgetRange: 'Official Proforma Requested',
    details: 'Custom order for sub-P2.5 COB Micro-LED wall. Requires 16:9 native cabinets and dual loop redundancy.',
    timestamp: 'Yesterday at 11:20 AM',
    status: 'quotation_sent'
  },
  {
    id: 'rfq-2026-003',
    clientName: 'Tewodros Bekele',
    company: 'Addis Grand Events',
    email: 'tewodros@addisevents.et',
    phone: '+251 912 345 678',
    application: 'Concert Stage & Rental',
    seriesInterest: 'DEMAQ Apex-Rental & Staging Series',
    pixelPitch: 'P2.6',
    availabilityRequirement: 'In-Stock Immediate (P2.5+)',
    dimensionsWidthM: 14,
    dimensionsHeightM: 5,
    installationType: 'Hanging Rig / Truss',
    projectLocation: 'Millennium Hall, Addis Ababa',
    budgetRange: 'Official Proforma Requested',
    details: 'In-stock rental panels with -10 to +10 curve locks and flight cases needed for summer expo.',
    timestamp: '2 days ago',
    status: 'new'
  }
];

export const sampleMaintenanceRequests: MaintenanceRequest[] = [
  {
    id: 'maint-2026-101',
    clientName: 'Yared Tesfaye',
    company: 'Century Mall Atrium',
    phone: '+251 911 889 900',
    email: 'yared@centurymall.et',
    screenLocation: 'Main Atrium 2nd Floor, Addis Ababa',
    pixelPitch: 'P3.0 GOB',
    controllerBrand: 'NovaStar',
    issueType: 'Dead Pixels / Dark Modules',
    description: '3 modules on the bottom right corner went black after a power interruption. NovaLCT shows receiving card #4 offline.',
    urgency: 'Urgent (Same Day)',
    timestamp: 'Today at 10:30 AM',
    status: 'technician_assigned'
  },
  {
    id: 'maint-2026-102',
    clientName: 'Mekdes Haile',
    company: 'Bole Commercial Billboard',
    phone: '+251 922 445 566',
    email: 'm.haile@boleadv.com',
    screenLocation: 'Bole Medhanialem Intersection',
    pixelPitch: 'P6.0 Outdoor',
    controllerBrand: 'Huidu',
    issueType: 'Sending Card / Signal Loss',
    description: '4G cloud connection dropped, screen displaying default test pattern. HDPlayer unable to publish new ad schedule.',
    urgency: 'Emergency (Within 4h)',
    timestamp: 'Yesterday at 4:15 PM',
    status: 'in_progress'
  }
];

export const initialAlertSettings: AdminAlertSettings = {
  enableSms: true,
  enableEmail: true,
  enableWhatsapp: true,
  adminPhone: '+251 942 992 799',
  adminEmail: 'alerts@demaqdigital.com',
  adminWhatsapp: '+251942992799',
  webhookUrl: 'https://api.demaqdigital.com/webhooks/proforma-alerts',
  soundAlert: true,
  smsGateway: 'Ethio Telecom SMS',
  autoReplyWhatsapp: true
};

export const sampleAlertNotifications: AlertNotification[] = [
  {
    id: 'alert-001',
    timestamp: 'Just now',
    title: 'New RFQ & Proforma Request',
    channel: 'WhatsApp',
    recipient: '+251 942 992 799',
    status: 'delivered',
    inquiryType: 'RFQ / Proforma',
    clientName: 'Alemayehu Tadesse (Zemen Bank)',
    clientPhone: '+251 911 234 567',
    summary: '8.4m × 2.7m P1.25 Nova-Pitch COB (Control Room)',
    payloadText: '🚨 [DEMAQ PROFORMA ALERT] New Quote Request!\nClient: Alemayehu Tadesse (Zemen Bank)\nPhone: +251 911 234 567\nSpec: 8.4m x 2.7m P1.25 COB (22.68 m²)\nLocation: Kazanchis, Addis Ababa'
  },
  {
    id: 'alert-002',
    timestamp: '10 mins ago',
    title: 'New RFQ & Proforma Request',
    channel: 'SMS',
    recipient: '+251 942 992 799',
    status: 'delivered',
    inquiryType: 'RFQ / Proforma',
    clientName: 'Bethelhem Girma (Unity Church)',
    clientPhone: '+251 930 112 233',
    summary: '6.4m × 3.6m P2.5 Shield-GOB Armored (In-Stock)',
    payloadText: '[DEMAQ-SMS] New Proforma Inquiry from Bethelhem Girma (+251930112233). Spec: 6.4x3.6m P2.5 GOB (In-stock Addis warehouse). Total 23.04m2.'
  },
  {
    id: 'alert-003',
    timestamp: '2 hours ago',
    title: 'Maintenance Emergency Alert',
    channel: 'Email',
    recipient: 'alerts@demaqdigital.com',
    status: 'delivered',
    inquiryType: 'Maintenance Urgent Ticket',
    clientName: 'Mekdes Haile (Bole Commercial)',
    clientPhone: '+251 922 445 566',
    summary: 'Emergency 4h - Signal loss on Bole Medhanialem screen',
    payloadText: 'Subject: URGENT: LED Screen Maintenance Ticket #maint-2026-102\nClient: Mekdes Haile (+251 922 445 566)\nIssue: Sending Card / Signal Loss (Huidu)'
  }
];
