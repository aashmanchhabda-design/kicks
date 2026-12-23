export type MaisonName = 'Nike' | 'Adidas' | 'Puma' | 'Golden Goose' | 'Comet';

export type ArchetypeName =
  | 'Court'
  | 'Terrace'
  | 'Track & Motorsport'
  | 'Artisanal Luxury'
  | 'Modern Lifestyle';

export type EraBucket =
  | '1950s–1960s'
  | '1970s–1980s'
  | '1990s–2000s'
  | '2010s–Present';

export interface ColorwayVariant {
  name: string;
  codeSuffix: string;
  swatches: [string, string, string];
  note: string;
  filterCss: string;
}

export interface FootwearCatalogueItem {
  id: string;
  styleCode: string;
  silhouetteName: string;
  colorwayTitle: string;
  maison: MaisonName;
  releaseYear: number;
  era: EraBucket;
  designer: string;
  originCity: string;
  archetype: ArchetypeName;
  subculturalImpact: string;
  editorialStory: string;
  culturalImpactScore: number; // 1–100
  priceNumericINR: number;
  technicalSpecs: {
    upperMaterials: string[];
    midsoleTechnology: string;
    outsoleCompound: string;
    heelStackMm: number;
    forefootStackMm: number;
    dropMm: number;
    weightGramsUK9: number;
    collarHeightMm: number;
    toeSlopeDeg: number;
    fitProfile: 'True to Size' | 'Narrow - Half Size Up' | 'Roomy Toe Box';
  };
  pricingAndAvailability: {
    displayPriceINR: string;
    tier: 'Accessible D2C' | 'Heritage Mainline' | 'Performance Flagship' | 'Italian Luxury';
    officialReferenceUrl: string;
  };
  visualAssets: {
    lateralProfileWebP: string;
    macroMaterialZoomWebP: string;
  };
  colorways: ColorwayVariant[];
  uniqueLabModule:
    | 'air-pressure'
    | 't-toe-anatomy'
    | 'suede-nap'
    | 'venetian-distress'
    | 'color-block-vault';
}

export const MACRO_PLATES = {
  venetian: '/src/assets/images/macro_venetian_distress_1795695259773.jpg',
  suedeTToe: '/src/assets/images/macro_suede_t_toe_1795695259202.jpg',
  tumbledColorblock: '/src/assets/images/macro_tumbled_colorblock_1795695291499.jpg',
} as const;

export const FOOTWEAR_CATALOGUE: FootwearCatalogueItem[] = [
  {
    id: 'nike-aj1-high-og',
    styleCode: '555088-101',
    silhouetteName: 'Air Jordan 1 High OG',
    colorwayTitle: 'Chicago (Varsity Red / Summit White)',
    maison: 'Nike',
    releaseYear: 1985,
    era: '1970s–1980s',
    designer: 'Peter Moore',
    originCity: 'Beaverton, Oregon',
    archetype: 'Court',
    subculturalImpact: 'NBA Hardwood · 1980s Skateboarding · Global Collector Mythology',
    editorialStory:
      'Conceived by Peter Moore in 1985 for a rookie Michael Jordan, the Air Jordan 1 High OG shattered the uniform-white hegemony of professional basketball footwear. Anchored by an encapsulated heel Air-Sole inside a stitched rubber cupsole and elevated by a structured ankle-collar Wings emblem, it migrated seamlessly from NBA hardwood to Bones Brigade concrete bowls and modern museum vaults.',
    culturalImpactScore: 99,
    priceNumericINR: 16995,
    technicalSpecs: {
      upperMaterials: ['Full-Grain Tumbled Leather', 'Perforated Leather Toe Box', 'Woven Nylon Tongue'],
      midsoleTechnology: 'Encapsulated Pressurized Air-Sole Unit',
      outsoleCompound: 'Solid Concentric Pivot-Point Rubber Cupsole',
      heelStackMm: 29,
      forefootStackMm: 19,
      dropMm: 10,
      weightGramsUK9: 432,
      collarHeightMm: 148,
      toeSlopeDeg: 24,
      fitProfile: 'True to Size',
    },
    pricingAndAvailability: {
      displayPriceINR: '₹16,995+',
      tier: 'Heritage Mainline',
      officialReferenceUrl: 'https://www.nike.com/in',
    },
    visualAssets: {
      lateralProfileWebP: '/src/assets/images/nike_aj1_chicago_1795695246398.jpg',
      macroMaterialZoomWebP: MACRO_PLATES.tumbledColorblock,
    },
    colorways: [
      {
        name: 'Chicago OG',
        codeSuffix: '101',
        swatches: ['#B22222', '#F4F1EA', '#141414'],
        note: 'Original 1985 Varsity Red leather overlays over crisp Summit White quarters.',
        filterCss: 'none',
      },
      {
        name: 'Royal Sovereign',
        codeSuffix: '007',
        swatches: ['#1D3C85', '#141414', '#F4F1EA'],
        note: 'Deep court sapphire paneling paired with jet-black vamp overlays.',
        filterCss: 'hue-rotate(215deg) saturate(0.95)',
      },
      {
        name: 'Pine Malachite',
        codeSuffix: '302',
        swatches: ['#174E38', '#F4F1EA', '#141414'],
        note: 'Botanical forest tumbled leather inspired by vintage hardwood rivalries.',
        filterCss: 'hue-rotate(138deg) saturate(0.85)',
      },
    ],
    uniqueLabModule: 'air-pressure',
  },
  {
    id: 'nike-air-max-1',
    styleCode: 'DQ3989-100',
    silhouetteName: 'Air Max 1',
    colorwayTitle: 'Sport Red / Neutral Platinum',
    maison: 'Nike',
    releaseYear: 1987,
    era: '1970s–1980s',
    designer: 'Tinker Hatfield',
    originCity: 'Beaverton, Oregon',
    archetype: 'Track & Motorsport',
    subculturalImpact: 'Parisian Architectural Brutalism · European Rave & Street Culture',
    editorialStory:
      'Trained as an architect before joining Nike, Tinker Hatfield drew direct inspiration from the exposed structural ductwork of the Centre Pompidou in Paris. By carving a transparent urethane window directly into the polyurethane heel wedge, the 1987 Air Max 1 transformed invisible biomechanical cushioning into an unforgettable visual signature.',
    culturalImpactScore: 97,
    priceNumericINR: 12795,
    technicalSpecs: {
      upperMaterials: ['Brushed Suede Mudguard', 'Breathable Athletic Mesh', 'Synthetic Felt Overlays'],
      midsoleTechnology: 'Visible Pressurized Heel Air Unit + Polyurethane Wedge',
      outsoleCompound: 'Waffle Traction Carbon Rubber',
      heelStackMm: 32,
      forefootStackMm: 22,
      dropMm: 10,
      weightGramsUK9: 395,
      collarHeightMm: 94,
      toeSlopeDeg: 19,
      fitProfile: 'True to Size',
    },
    pricingAndAvailability: {
      displayPriceINR: '₹12,795+',
      tier: 'Heritage Mainline',
      officialReferenceUrl: 'https://www.nike.com/in',
    },
    visualAssets: {
      lateralProfileWebP: '/src/assets/images/nike_air_max_1_1795695246914.jpg',
      macroMaterialZoomWebP: MACRO_PLATES.tumbledColorblock,
    },
    colorways: [
      {
        name: 'Sport Red OG',
        codeSuffix: '100',
        swatches: ['#B81D24', '#D6D4CE', '#F4F1EA'],
        note: '1987 debut mudguard palette celebrating exposed structural engineering.',
        filterCss: 'none',
      },
      {
        name: 'Anniversary Royal',
        codeSuffix: '102',
        swatches: ['#1F449C', '#D6D4CE', '#F4F1EA'],
        note: 'Companion cobalt blue edition released alongside the original 1987 drop.',
        filterCss: 'hue-rotate(220deg) saturate(0.95)',
      },
      {
        name: 'Obsidian Gilt',
        codeSuffix: '401',
        swatches: ['#2C364A', '#C5A059', '#F4F1EA'],
        note: 'Muted architectural slate with archival gold eyelet highlights.',
        filterCss: 'saturate(0.35) contrast(1.06)',
      },
    ],
    uniqueLabModule: 'air-pressure',
  },
  {
    id: 'adidas-samba-og',
    styleCode: 'B75806',
    silhouetteName: 'Samba OG',
    colorwayTitle: 'Cloud White / Core Black / Gum',
    maison: 'Adidas',
    releaseYear: 1950,
    era: '1950s–1960s',
    designer: 'Adi Dassler',
    originCity: 'Herzogenaurach, Germany',
    archetype: 'Terrace',
    subculturalImpact: 'Frozen German Football Pitches · 1980s British Terrace Culture · Minimalist Streetwear',
    editorialStory:
      'Engineered by Adi Dassler in 1950 to grant footballers reliable grip on icy, hard-packed winter training grounds, the Samba OG is the enduring blueprint of terrace footwear. Its unmistakable T-shaped brushed suede toe reinforcement, serrated Three Stripes, and translucent honey gum cupsole with suction-cup pivot tread remain virtually untouched after seven decades.',
    culturalImpactScore: 96,
    priceNumericINR: 10999,
    technicalSpecs: {
      upperMaterials: ['Full-Grain Smooth Leather', 'Brushed Suede T-Toe Overlay', 'Gold-Foil Lateral Stamp'],
      midsoleTechnology: 'Low-Profile Die-Cut EVA Cushioning Insert',
      outsoleCompound: 'Translucent Dark Gum Rubber Suction Tread',
      heelStackMm: 20,
      forefootStackMm: 15,
      dropMm: 5,
      weightGramsUK9: 342,
      collarHeightMm: 82,
      toeSlopeDeg: 15,
      fitProfile: 'Narrow - Half Size Up',
    },
    pricingAndAvailability: {
      displayPriceINR: '₹10,999',
      tier: 'Heritage Mainline',
      officialReferenceUrl: 'https://www.adidas.co.in/sneakers',
    },
    visualAssets: {
      lateralProfileWebP: '/src/assets/images/adidas_samba_og_1795695250160.jpg',
      macroMaterialZoomWebP: MACRO_PLATES.suedeTToe,
    },
    colorways: [
      {
        name: 'Cloud White / Gum',
        codeSuffix: '806',
        swatches: ['#F4F1EA', '#141414', '#8B5A2B'],
        note: 'The definitive terrace standard with grey suede T-toe and honey gum sole.',
        filterCss: 'none',
      },
      {
        name: 'Core Black Archive',
        codeSuffix: '807',
        swatches: ['#181818', '#F4F1EA', '#7D4E24'],
        note: 'Deep obsidian calfskin upper paired with contrast white serrated stripes.',
        filterCss: 'brightness(0.76) contrast(1.22)',
      },
      {
        name: 'Collegiate Green',
        codeSuffix: '812',
        swatches: ['#F4F1EA', '#0F4D34', '#8B5A2B'],
        note: 'Archival British terrace edition with malachite lateral stripes.',
        filterCss: 'sepia(0.18) hue-rotate(85deg) saturate(1.1)',
      },
    ],
    uniqueLabModule: 't-toe-anatomy',
  },
  {
    id: 'adidas-ultraboost-1',
    styleCode: 'HQ4199',
    silhouetteName: 'Ultraboost 1.0',
    colorwayTitle: 'Core Black / Metallic Gilt / Cloud Foam',
    maison: 'Adidas',
    releaseYear: 2015,
    era: '2010s–Present',
    designer: 'Ben Herath & BASF Material Lab',
    originCity: 'Herzogenaurach, Germany',
    archetype: 'Track & Motorsport',
    subculturalImpact: 'The Foam Revolution · Athleisure Transition · Knit-Upper Engineering',
    editorialStory:
      'Born from a breakthrough collaboration between Adidas Innovation and German chemical engineers at BASF, the 2015 Ultraboost 1.0 fused roughly 3,000 steam-expanded thermoplastic polyurethane (eTPU) energy capsules beneath a seamless Primeknit sock upper. It recalibrated industry expectations for daily energy return and propelled technical runners onto global fashion runways.',
    culturalImpactScore: 91,
    priceNumericINR: 17999,
    technicalSpecs: {
      upperMaterials: ['Engineered Primeknit Yarn', 'Molded TPU Midfoot Cage', '3D Heel Fitcounter'],
      midsoleTechnology: 'Full-Length Expanded TPU (eTPU) Boost Capsules',
      outsoleCompound: 'Continental Stretchweb High-Traction Rubber',
      heelStackMm: 31,
      forefootStackMm: 21,
      dropMm: 10,
      weightGramsUK9: 310,
      collarHeightMm: 104,
      toeSlopeDeg: 21,
      fitProfile: 'True to Size',
    },
    pricingAndAvailability: {
      displayPriceINR: '₹17,999',
      tier: 'Performance Flagship',
      officialReferenceUrl: 'https://www.adidas.co.in/sneakers',
    },
    visualAssets: {
      lateralProfileWebP: '/src/assets/images/adidas_ultraboost_1795695249590.jpg',
      macroMaterialZoomWebP: MACRO_PLATES.suedeTToe,
    },
    colorways: [
      {
        name: 'Core Black / Gilt',
        codeSuffix: '199',
        swatches: ['#181818', '#D4AF37', '#F4F1EA'],
        note: 'High-contrast charcoal knit with burnished gilt heel stabilizer.',
        filterCss: 'none',
      },
      {
        name: 'OG Tyrian Heel',
        codeSuffix: '201',
        swatches: ['#181818', '#4B2178', '#F4F1EA'],
        note: 'Tribute to the iconic 2015 debut royal-purple heel cup.',
        filterCss: 'hue-rotate(255deg) saturate(1.1)',
      },
      {
        name: 'Triple Alabaster',
        codeSuffix: '305',
        swatches: ['#EFECE4', '#D8D4C9', '#1F1F1F'],
        note: 'Monochrome gallery-white Primeknit weave over raw Boost foam.',
        filterCss: 'brightness(1.22) contrast(0.88) saturate(0.2)',
      },
    ],
    uniqueLabModule: 't-toe-anatomy',
  },
  {
    id: 'puma-suede-classic',
    styleCode: '374915-04',
    silhouetteName: 'Suede Classic',
    colorwayTitle: 'Malachite Emerald / Alabaster Formstrip',
    maison: 'Puma',
    releaseYear: 1968,
    era: '1950s–1960s',
    designer: 'Rudolf Dassler Atelier',
    originCity: 'Herzogenaurach, Germany',
    archetype: 'Terrace',
    subculturalImpact: '1968 Mexico City Olympics · 1980s NYC B-Boy Breakdancing · Hip-Hop Golden Age',
    editorialStory:
      'Immortalized on the medal podium of the 1968 Olympic Games by Tommie Smith and later adopted by New York City breakdancing crews for its wide flat silhouette and tenacious vulcanized grip, the Puma Suede Classic replaced stiff leather uppers with lush, heavy-gauge brushed calfskin suede bisected by the unmistakable sweeping Formstrip.',
    culturalImpactScore: 95,
    priceNumericINR: 6999,
    technicalSpecs: {
      upperMaterials: ['1.8mm Heavy-Gauge Brushed Calfskin Suede', 'Full-Grain Formstrip Overlay', 'Wide Woven Fat Laces'],
      midsoleTechnology: 'Vulcanized Autoclave-Cured Internal Cushioning',
      outsoleCompound: 'Textured Herringbone Vulcanized Rubber',
      heelStackMm: 22,
      forefootStackMm: 17,
      dropMm: 5,
      weightGramsUK9: 368,
      collarHeightMm: 86,
      toeSlopeDeg: 17,
      fitProfile: 'True to Size',
    },
    pricingAndAvailability: {
      displayPriceINR: '₹6,999',
      tier: 'Heritage Mainline',
      officialReferenceUrl: 'https://in.puma.com',
    },
    visualAssets: {
      lateralProfileWebP: '/src/assets/images/puma_suede_classic_v2_1795695291820.jpg',
      macroMaterialZoomWebP: MACRO_PLATES.suedeTToe,
    },
    colorways: [
      {
        name: 'Malachite Emerald',
        codeSuffix: '04',
        swatches: ['#0B4F37', '#F4F1EA', '#E3D9C6'],
        note: 'Deep archival track emerald suede with vintage cream autoclave sole.',
        filterCss: 'none',
      },
      {
        name: 'Coronation Crimson',
        codeSuffix: '02',
        swatches: ['#8C1C2B', '#F4F1EA', '#E3D9C6'],
        note: 'B-boy cardinal red heavy suede with fat natural cotton laces.',
        filterCss: 'hue-rotate(195deg) saturate(1.15)',
      },
      {
        name: 'Sovereign Navy',
        codeSuffix: '06',
        swatches: ['#142854', '#F4F1EA', '#E3D9C6'],
        note: 'Midnight terrace navy suede finished with gold-foil quarter branding.',
        filterCss: 'hue-rotate(68deg) brightness(0.92)',
      },
    ],
    uniqueLabModule: 'suede-nap',
  },
  {
    id: 'puma-speedcat-og',
    styleCode: '398846-02',
    silhouetteName: 'Speedcat OG',
    colorwayTitle: 'Scuderia Red / Alabaster Formstrip',
    maison: 'Puma',
    releaseYear: 1999,
    era: '1990s–2000s',
    designer: 'Puma Motorsport Division',
    originCity: 'Herzogenaurach, Germany',
    archetype: 'Track & Motorsport',
    subculturalImpact: 'Formula 1 Pit Lane Engineering · Y2K Aerodynamic Streetwear Revival',
    editorialStory:
      'Distilled directly from fireproof Nomex Formula 1 driving boots worn by Grand Prix champions, the 1999 Speedcat OG strips away every superfluous millimeter of midsole bulk. Its wrap-around rounded driver heel, ultra-thin tire-tread rubber outsole, and aerodynamic suede silhouette deliver unmistakable pedal feel and sculpted velocity.',
    culturalImpactScore: 89,
    priceNumericINR: 9999,
    technicalSpecs: {
      upperMaterials: ['1.2mm Supple Motorsport Suede', 'Aerodynamic Leather Formstrip', 'Embroidered Toe Emblem'],
      midsoleTechnology: 'Ultra-Low CMEVA Direct-Contact Chassis',
      outsoleCompound: 'Tire-Tread Wrap-Around Carbon Rubber Heel',
      heelStackMm: 16,
      forefootStackMm: 12,
      dropMm: 4,
      weightGramsUK9: 298,
      collarHeightMm: 74,
      toeSlopeDeg: 11,
      fitProfile: 'Narrow - Half Size Up',
    },
    pricingAndAvailability: {
      displayPriceINR: '₹9,999',
      tier: 'Heritage Mainline',
      officialReferenceUrl: 'https://in.puma.com',
    },
    visualAssets: {
      lateralProfileWebP: '/src/assets/images/puma_speedcat_og_1795695252237.jpg',
      macroMaterialZoomWebP: MACRO_PLATES.suedeTToe,
    },
    colorways: [
      {
        name: 'Scuderia Crimson',
        codeSuffix: '02',
        swatches: ['#A81B25', '#F4F1EA', '#141414'],
        note: 'Classic Italian motorsport red suede over sculpted black tire tread.',
        filterCss: 'none',
      },
      {
        name: 'Carbon Black',
        codeSuffix: '01',
        swatches: ['#181818', '#F4F1EA', '#0D0D0D'],
        note: 'Stealth pit-lane black suede with high-contrast white Formstrip.',
        filterCss: 'saturate(0.08) brightness(0.75) contrast(1.18)',
      },
      {
        name: 'Racing Emerald',
        codeSuffix: '09',
        swatches: ['#0E4B35', '#F4F1EA', '#141414'],
        note: 'British racing green motorsport suede honoring classic circuit livery.',
        filterCss: 'hue-rotate(138deg) saturate(0.88)',
      },
    ],
    uniqueLabModule: 'suede-nap',
  },
  {
    id: 'golden-goose-superstar',
    styleCode: 'GMF00101-F000311',
    silhouetteName: 'Super-Star',
    colorwayTitle: 'Venetian Ivory / Raw Suede Star / Burgundy Tab',
    maison: 'Golden Goose',
    releaseYear: 2007,
    era: '1990s–2000s',
    designer: 'Francesca Rinaldo & Alessandro Gallo',
    originCity: 'Venice, Italy',
    archetype: 'Artisanal Luxury',
    subculturalImpact: 'Venetian Artisanal Luxury · The "Perfect Imperfection" Movement · Bespoke Co-Creation',
    editorialStory:
      'Born in Marghera near Venice in 2007, the Golden Goose Super-Star inverted luxury orthodoxy by celebrating lived-in patina from day one. Each pair passes through the hands of Italian cobblers who apply manual wax washes, brush scuffs along the rubber foxing tape, and raw-edge stitch a signature suede star—ensuring no two pairs on earth are identical.',
    culturalImpactScore: 92,
    priceNumericINR: 48000,
    technicalSpecs: {
      upperMaterials: ['Hand-Distressed Italian Calfskin', 'Raw-Edged Suede Star Appliqué', 'Waxed Cotton Laces'],
      midsoleTechnology: 'Internal Hidden 20mm Ergonomic Wedge Footbed',
      outsoleCompound: 'Vintage-Treated Hand-Brushed Rubber Foxing',
      heelStackMm: 26,
      forefootStackMm: 18,
      dropMm: 8,
      weightGramsUK9: 418,
      collarHeightMm: 84,
      toeSlopeDeg: 16,
      fitProfile: 'True to Size',
    },
    pricingAndAvailability: {
      displayPriceINR: '₹48,000+',
      tier: 'Italian Luxury',
      officialReferenceUrl: 'https://www.goldengoose.com/in/en',
    },
    visualAssets: {
      lateralProfileWebP: '/src/assets/images/gg_superstar_1795695254305.jpg',
      macroMaterialZoomWebP: MACRO_PLATES.venetian,
    },
    colorways: [
      {
        name: 'Venetian Ivory / Burgundy',
        codeSuffix: '311',
        swatches: ['#E8E1D3', '#7A7872', '#521422'],
        note: 'Foundational Venice atelier specification with Coronation Burgundy heel tab.',
        filterCss: 'none',
      },
      {
        name: 'Sovereign Navy Tab',
        codeSuffix: '418',
        swatches: ['#E8E1D3', '#7A7872', '#172549'],
        note: 'Distressed ivory nappa paired with maritime Venetian navy heel counter.',
        filterCss: 'hue-rotate(195deg) saturate(0.75)',
      },
      {
        name: 'Gilt Atelier Edition',
        codeSuffix: '702',
        swatches: ['#E8E1D3', '#C5A059', '#3D2E1E'],
        note: 'Burnished 24k-tone metallic patina star with warm sepia foxing.',
        filterCss: 'sepia(0.28) saturate(1.15)',
      },
    ],
    uniqueLabModule: 'venetian-distress',
  },
  {
    id: 'golden-goose-ballstar',
    styleCode: 'GMF00117-F002182',
    silhouetteName: 'Ball Star',
    colorwayTitle: 'Cracked Nappa / Midnight Star / Antique Gilt',
    maison: 'Golden Goose',
    releaseYear: 2016,
    era: '2010s–Present',
    designer: 'Venetian Design Studio',
    originCity: 'Venice, Italy',
    archetype: 'Artisanal Luxury',
    subculturalImpact: '1980s American College Hardwood Nostalgia Filtered Through Italian Craft',
    editorialStory:
      'Channeling the sunlit asphalt courts of 1980s American university campuses through the tactile mastery of Venetian shoemakers, the Ball Star layers cracked nappa leather, vintage toe perforations, and a burnished metallic heel counter over a hand-scuffed stitched cupsole.',
    culturalImpactScore: 87,
    priceNumericINR: 52000,
    technicalSpecs: {
      upperMaterials: ['Cracked Vintage Italian Nappa', 'Distressed Suede Star Patch', 'Burnished Gilt Heel Counter'],
      midsoleTechnology: 'Removable Leather-Lined Anatomical Footbed',
      outsoleCompound: 'Hand-Distressed Retro Stitched Cupsole',
      heelStackMm: 28,
      forefootStackMm: 20,
      dropMm: 8,
      weightGramsUK9: 445,
      collarHeightMm: 92,
      toeSlopeDeg: 18,
      fitProfile: 'True to Size',
    },
    pricingAndAvailability: {
      displayPriceINR: '₹52,000+',
      tier: 'Italian Luxury',
      officialReferenceUrl: 'https://www.goldengoose.com/in/en',
    },
    visualAssets: {
      lateralProfileWebP: '/src/assets/images/gg_ballstar_1795695254382.jpg',
      macroMaterialZoomWebP: MACRO_PLATES.venetian,
    },
    colorways: [
      {
        name: 'Cracked Nappa / Gilt',
        codeSuffix: '182',
        swatches: ['#E5D9C3', '#1B2845', '#A98434'],
        note: 'Artisanal craquelure nappa paired with navy star and antique gold heel.',
        filterCss: 'none',
      },
      {
        name: 'Coronation Velvet',
        codeSuffix: '209',
        swatches: ['#E5D9C3', '#5A1624', '#8A6D3B'],
        note: 'Burgundy suede star and warm chestnut waxed sole patina.',
        filterCss: 'hue-rotate(140deg) saturate(0.95)',
      },
      {
        name: 'Malachite Court',
        codeSuffix: '314',
        swatches: ['#E5D9C3', '#144230', '#A98434'],
        note: 'Deep emerald college-varsity star over aged parchment leather.',
        filterCss: 'hue-rotate(-75deg) saturate(0.95)',
      },
    ],
    uniqueLabModule: 'venetian-distress',
  },
  {
    id: 'comet-x-lows-tiramisu',
    styleCode: 'CMT-XLW-TRM23',
    silhouetteName: 'X Lows',
    colorwayTitle: 'Tiramisu (Espresso / Cream / Caramel)',
    maison: 'Comet',
    releaseYear: 2023,
    era: '2010s–Present',
    designer: 'Utkarsh Gupta & Dishant Daryani Studio',
    originCity: 'Bengaluru, India',
    archetype: 'Modern Lifestyle',
    subculturalImpact: 'Modern Indian D2C Sneaker Renaissance · Bold Culinary Color-Blocking · Accessible Craft',
    editorialStory:
      'Spearheading India’s homegrown sneaker vanguard under the ethos "Never Shy, Never Sorry", the Comet X Lows Tiramisu pairs chunky everyday court architecture with multi-layered tumbled vegan microfiber panels, razor-crisp edge painting, an oversized plush collar, and proprietary space-age rebound cushioning engineered for all-day urban wear.',
    culturalImpactScore: 86,
    priceNumericINR: 4299,
    technicalSpecs: {
      upperMaterials: ['Multi-Panel Tumbled Microfiber', 'Edge-Painted Piping', 'Plush Oversized Padded Tongue'],
      midsoleTechnology: 'High-Rebound Space-Age Shock-Absorbing Foam',
      outsoleCompound: 'Dual-Zone Textured Gum & Sail Rubber',
      heelStackMm: 34,
      forefootStackMm: 26,
      dropMm: 8,
      weightGramsUK9: 380,
      collarHeightMm: 98,
      toeSlopeDeg: 22,
      fitProfile: 'Roomy Toe Box',
    },
    pricingAndAvailability: {
      displayPriceINR: '₹4,299',
      tier: 'Accessible D2C',
      officialReferenceUrl: 'https://www.wearcomet.com',
    },
    visualAssets: {
      lateralProfileWebP: '/src/assets/images/comet_x_lows_1795695257078.jpg',
      macroMaterialZoomWebP: MACRO_PLATES.tumbledColorblock,
    },
    colorways: [
      {
        name: 'Tiramisu',
        codeSuffix: 'TRM',
        swatches: ['#3E2723', '#E8D8C3', '#B0723A'],
        note: 'Signature culinary color-blocking inspired by layered Italian espresso dessert.',
        filterCss: 'none',
      },
      {
        name: 'Tuscan Ochre',
        codeSuffix: 'TSC',
        swatches: ['#8C3B2B', '#EFE4D2', '#C58F3D'],
        note: 'Sun-baked terracotta and warm alabaster panels with gilt-toned eyelets.',
        filterCss: 'hue-rotate(-14deg) saturate(1.18)',
      },
      {
        name: 'Chestnut Vault',
        codeSuffix: 'CHS',
        swatches: ['#2B1B2E', '#E3D7C8', '#7B4F3A'],
        note: 'Deep Tyrian plum-brown accents over sculpted sail cushioning.',
        filterCss: 'hue-rotate(-38deg) contrast(1.06)',
      },
    ],
    uniqueLabModule: 'color-block-vault',
  },
  {
    id: 'comet-aeon-eclipse',
    styleCode: 'CMT-AEO-ECL24',
    silhouetteName: 'Aeon',
    colorwayTitle: 'Eclipse (Tyrian Purple / Slate Mesh / Gilt Speckle)',
    maison: 'Comet',
    releaseYear: 2024,
    era: '2010s–Present',
    designer: 'Comet Bengaluru Design Lab',
    originCity: 'Bengaluru, India',
    archetype: 'Modern Lifestyle',
    subculturalImpact: 'Retro-Futuristic Indian Streetwear · Multi-Textural Drop Culture',
    editorialStory:
      'Blending 1990s technical runner proportions with contemporary Indian street audacity, the Comet Aeon Eclipse layers breathable slate mesh beneath geometric Tyrian purple and obsidian suede-feel overlays, anchored by a sculpted dual-density speckled EVA midsole built for effortless urban mileage.',
    culturalImpactScore: 84,
    priceNumericINR: 4999,
    technicalSpecs: {
      upperMaterials: ['Breathable Engineered Slate Mesh', 'Layered Suede-Feel Geometric Overlays', 'Reflective Piping'],
      midsoleTechnology: 'Sculpted Dual-Density Space-Age EVA',
      outsoleCompound: 'High-Abrasion Lugged Urban Carbon Rubber',
      heelStackMm: 36,
      forefootStackMm: 27,
      dropMm: 9,
      weightGramsUK9: 365,
      collarHeightMm: 96,
      toeSlopeDeg: 20,
      fitProfile: 'True to Size',
    },
    pricingAndAvailability: {
      displayPriceINR: '₹4,999',
      tier: 'Accessible D2C',
      officialReferenceUrl: 'https://www.wearcomet.com',
    },
    visualAssets: {
      lateralProfileWebP: '/src/assets/images/comet_aeon_1795695257778.jpg',
      macroMaterialZoomWebP: MACRO_PLATES.tumbledColorblock,
    },
    colorways: [
      {
        name: 'Eclipse Tyrian',
        codeSuffix: 'ECL',
        swatches: ['#4B2D83', '#6E7885', '#EDE3CF'],
        note: 'Royal purple overlays paired with slate mesh and gilt-speckled midsole.',
        filterCss: 'none',
      },
      {
        name: 'Malachite Pulse',
        codeSuffix: 'MLP',
        swatches: ['#155D44', '#6E7885', '#EDE3CF'],
        note: 'Botanical emerald technical overlays over sculpted cream EVA.',
        filterCss: 'hue-rotate(-105deg) saturate(0.95)',
      },
      {
        name: 'Crimson Orbit',
        codeSuffix: 'CRB',
        swatches: ['#8E233A', '#6E7885', '#EDE3CF'],
        note: 'Deep burgundy-red kinetic runner edition with reflective heel piping.',
        filterCss: 'hue-rotate(80deg) saturate(1.05)',
      },
    ],
    uniqueLabModule: 'color-block-vault',
  },
];

export interface HouseProfile {
  id: MaisonName;
  index: string;
  title: string;
  epithet: string;
  founded: string;
  headquarters: string;
  canvasBg: string;
  surfaceBg: string;
  accentColor: string;
  websiteLabel: string;
  websiteUrl: string;
  thesis: string;
  websiteDna: string;
  iconicRoster: { name: string; year: string; highlight: string }[];
}

export const FIVE_HOUSES: HouseProfile[] = [
  {
    id: 'Nike',
    index: '01',
    title: 'Nike',
    epithet: 'The Titan of Biomechanical Innovation & Cultural Mythology',
    founded: '1964',
    headquarters: 'Beaverton, Oregon',
    canvasBg: '#0A1128',
    surfaceBg: '#101B3B',
    accentColor: '#D4AF37',
    websiteLabel: 'nike.com/in',
    websiteUrl: 'https://www.nike.com/in',
    thesis:
      'From Bill Bowerman’s waffle iron to Tinker Hatfield’s architectural Air window, Nike fused pressurized nitrogen cushioning with athlete mythology to turn basketball and track sneakers into global cultural currency.',
    websiteDna:
      'Kinetic campaign typography, athlete-backed biomechanical cutaways, and crisp platinum pedestal studio views with instantaneous colorway switching.',
    iconicRoster: [
      { name: 'Air Force 1 Low ’07', year: '1982', highlight: 'Bruce Kilgore · Concentric pivot-point outsole & triple-white architecture' },
      { name: 'Air Jordan 1 High OG', year: '1985', highlight: 'Peter Moore · Encapsulated Air-Sole & banned-colorway court mythology' },
      { name: 'Air Max 1', year: '1987', highlight: 'Tinker Hatfield · Centre Pompidou-inspired visible pressurized heel Air' },
    ],
  },
  {
    id: 'Adidas',
    index: '02',
    title: 'Adidas',
    epithet: 'The Architect of Three-Stripe Terrace Heritage & Foam Science',
    founded: '1949',
    headquarters: 'Herzogenaurach, Germany',
    canvasBg: '#0A1128',
    surfaceBg: '#0D1E28',
    accentColor: '#D4AF37',
    websiteLabel: 'adidas.co.in/sneakers',
    websiteUrl: 'https://www.adidas.co.in/sneakers',
    thesis:
      'Guided by Adi Dassler’s relentless focus on functional traction and German material science, Adidas bridges 1950s indoor football T-toe geometry with the 21st-century eTPU Boost energy-return revolution.',
    websiteDna:
      'Precision multi-faceted Originals vs. Performance taxonomy, standardized 45-degree lateral silhouettes, and top-down toe-box geometry inspection.',
    iconicRoster: [
      { name: 'Samba OG', year: '1950', highlight: 'Adi Dassler · Suede T-toe overlay & translucent honey gum cupsole' },
      { name: 'Stan Smith', year: '1965 / 1973', highlight: 'Minimalist perforated Three Stripes & emerald heel tab restraint' },
      { name: 'Superstar', year: '1969', highlight: 'Protective rubber shell toe bridging NBA hardwood and NYC hip-hop' },
      { name: 'Ultraboost 1.0', year: '2015', highlight: 'Primeknit sock architecture atop 3,000 expanded TPU Boost capsules' },
    ],
  },
  {
    id: 'Puma',
    index: '03',
    title: 'Puma',
    epithet: 'The Pioneer of Track Velocity & Suede Street Culture',
    founded: '1948',
    headquarters: 'Herzogenaurach, Germany',
    canvasBg: '#06231A',
    surfaceBg: '#0B3327',
    accentColor: '#D4AF37',
    websiteLabel: 'in.puma.com',
    websiteUrl: 'https://in.puma.com',
    thesis:
      'Rooted in Olympic sprinting records and Formula 1 pit-lane engineering, Puma elevated tactile calfskin suede and low-slung aerodynamic profiles into timeless emblems of street, terrace, and motorsport culture.',
    websiteDna:
      'High-velocity lateral profiles emphasizing the sweeping Formstrip curve, gold-foil quarter stamps, and tactile brushed suede depth.',
    iconicRoster: [
      { name: 'Suede Classic', year: '1968', highlight: 'Olympic podium icon & 1980s B-boy staple in heavy-gauge brushed suede' },
      { name: 'Palermo', year: '1980s', highlight: 'Sicilian coastal terrace legend with woven lateral tag & gum sole' },
      { name: 'Speedcat OG', year: '1999', highlight: 'Formula 1 racing boot lineage with wrap-around tire-tread driver heel' },
    ],
  },
  {
    id: 'Golden Goose',
    index: '04',
    title: 'Golden Goose',
    epithet: 'The Artisan of Venetian Hand-Distressed Luxury',
    founded: '2000',
    headquarters: 'Venice, Italy',
    canvasBg: '#2E0814',
    surfaceBg: '#3E0D1D',
    accentColor: '#D4AF37',
    websiteLabel: 'goldengoose.com/in/en',
    websiteUrl: 'https://www.goldengoose.com/in/en',
    thesis:
      'Crafted by Venetian cobblers who embrace lived-in warmth over sterile perfection, Golden Goose pairs premium Italian nappa and raw-edged suede stars with hand-brushed foxing patina and bespoke Co-Creation personalization.',
    websiteDna:
      'Gallery-lit artisanal storytelling, bespoke Co-Creation customization benches, handwritten midsole inscriptions, and unrepeatable patina finishes.',
    iconicRoster: [
      { name: 'Super-Star', year: '2007', highlight: 'Venice-born archetype with hand-brushed scuffs & distressed suede star' },
      { name: 'Ball Star', year: '2016', highlight: 'Cracked Italian nappa inspired by 1980s collegiate hardwood heritage' },
      { name: 'Hi Star', year: '2018', highlight: 'Double-foxing platform perimeter bearing handwritten artisanal script' },
    ],
  },
  {
    id: 'Comet',
    index: '05',
    title: 'Comet',
    epithet: 'The Modern Vanguard of Bold, Playful Indian Craftsmanship',
    founded: '2023',
    headquarters: 'Bengaluru, India',
    canvasBg: '#1A0B2E',
    surfaceBg: '#261242',
    accentColor: '#D4AF37',
    websiteLabel: 'wearcomet.com',
    websiteUrl: 'https://www.wearcomet.com',
    thesis:
      'Championing India’s new wave of fearless homegrown footwear design, Comet combines whimsical culinary and cultural drop palettes with multi-panel tumbled construction, plush collar architecture, and accessible space-age comfort.',
    websiteDna:
      'Playful "Never Shy, Never Sorry" drop storytelling, vivid layered panel color-blocking, and joyful unboxing culture with extra laces and vault graphics.',
    iconicRoster: [
      { name: 'X Lows (Tiramisu)', year: '2023', highlight: 'Sculpted court silhouette with espresso/cream panels & space-age foam' },
      { name: 'Aeon (Eclipse)', year: '2024', highlight: 'Retro-futuristic mesh runner with layered suede-feel geometry' },
      { name: 'Vault Drops', year: '2024', highlight: 'Limited-batch Indian storytelling editions celebrating craft & festivals' },
    ],
  },
];

export const GLOSSARY_TERMS: { term: string; category: string; definition: string }[] = [
  {
    term: 'Foxing Tape',
    category: 'Sole Architecture',
    definition:
      'A strip of vulcanized rubber wrapped around the lower perimeter of a sneaker where the upper meets the outsole. In Venetian ateliers like Golden Goose, foxing tape is hand-brushed and waxed to achieve bespoke vintage patina.',
  },
  {
    term: 'T-Toe Overlay',
    category: 'Upper Construction',
    definition:
      'A T-shaped suede reinforcement stitched across the toe box—pioneered on the 1950 Adidas Samba—to shield full-grain leather from high-friction abrasion during indoor football pivots.',
  },
  {
    term: 'Encapsulated vs. Visible Air',
    category: 'Midsole Chemistry',
    definition:
      'Pressurized inert gas sealed inside a flexible urethane pouch. Encapsulated Air (Air Jordan 1) sits hidden within a cupsole, whereas Visible Air (Air Max 1) exposes the chamber through a molded polyurethane window.',
  },
  {
    term: 'eTPU (Expanded Thermoplastic Polyurethane)',
    category: 'Midsole Chemistry',
    definition:
      'Thousands of closed-cell thermoplastic pellets steam-fused into an elastic midsole matrix (Adidas Boost), retaining high energy return across extreme ambient temperatures.',
  },
  {
    term: 'Heel-to-Toe Drop',
    category: 'Biomechanics',
    definition:
      'The vertical height difference in millimeters between the heel stack and forefoot stack. Low drops (4–5mm, Samba/Speedcat) emphasize ground feel, while 8–10mm drops assist heel-strike cushioning.',
  },
  {
    term: 'SPI (Stitches Per Inch)',
    category: 'Forensic Craft',
    definition:
      'A forensic metric of leathercraft density measuring lockstitch frequency along panel seams. Higher SPI (10–12) yields tighter luxury tailoring; thicker waxed thread at 7–8 SPI adds artisanal visual texture.',
  },
  {
    term: 'Tumbled Full-Grain Leather',
    category: 'Upper Materials',
    definition:
      'Unabraded top-layer hide mechanically tumbled in wooden drums to relax fibers and produce a supple, naturally pebbled surface grain prized on heritage basketball icons.',
  },
  {
    term: 'Autoclave Vulcanization',
    category: 'Sole Architecture',
    definition:
      'A heat-and-pressure steam curing process that chemically bonds natural rubber outsoles directly to upper foxing, yielding flexible board-feel and classic court durability.',
  },
];

export const SIZING_MATRIX = [
  { uk: '6', usMen: '7', usWomen: '8.5', eu: '40', cm: '25.0' },
  { uk: '7', usMen: '8', usWomen: '9.5', eu: '41', cm: '26.0' },
  { uk: '8', usMen: '9', usWomen: '10.5', eu: '42.5', cm: '27.0' },
  { uk: '9', usMen: '10', usWomen: '11.5', eu: '44', cm: '28.0' },
  { uk: '10', usMen: '11', usWomen: '12.5', eu: '45', cm: '29.0' },
  { uk: '11', usMen: '12', usWomen: '13.5', eu: '46', cm: '30.0' },
];
