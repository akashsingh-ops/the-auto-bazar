import {
  EnquiryStatus,
  StockStatus,
  type CarOption,
  type CategoryOption,
  type PartItem,
  type SubmittedEnquiry,
} from '../types';

export const IMG_HERO = '/src/assets/images/hero_auto_parts_1798039592687.jpg';
export const IMG_GLANZA_HEADLIGHT = '/src/assets/images/part_glanza_headlight_1798039593999.jpg';
export const IMG_FRONX_DRL = '/src/assets/images/part_fronx_drl_1798039594164.jpg';
export const IMG_FORTUNER_HEADLIGHT = '/src/assets/images/part_fortuner_headlight_1798039595321.jpg';
export const IMG_TAILLIGHT = '/src/assets/images/part_taillight_assembly_1798039593943.jpg';
export const IMG_BUMPER_GRILLE = '/src/assets/images/part_bumper_grille_1798039594474.jpg';
export const IMG_FOG_LAMPS = '/src/assets/images/cat_fog_lamps_1798040449612.jpg';
export const IMG_SIDE_MIRRORS = '/src/assets/images/cat_side_mirrors_1798040449465.jpg';

// 8 distinct model-accurate unbadged studio car photographs
export const IMG_CAR_FORTUNER = '/src/assets/images/car_fortuner_legender_1798043304367.jpg';
export const IMG_CAR_GLANZA = '/src/assets/images/car_hatchback_glanza_1798040449502.jpg';
export const IMG_CAR_FRONX = '/src/assets/images/car_crossover_fronx_1798040451781.jpg';
export const IMG_CAR_BALENO = '/src/assets/images/car_maruti_baleno_1798043307206.jpg';
export const IMG_CAR_HYCROSS = '/src/assets/images/car_innova_hycross_1798043306154.jpg';
export const IMG_CAR_CRETA = '/src/assets/images/car_hyundai_creta_1798043304309.jpg';
export const IMG_CAR_XUV700 = '/src/assets/images/car_mahindra_xuv700_1798043305765.jpg';
export const IMG_CAR_NEXON = '/src/assets/images/car_tata_nexon_1798043306190.jpg';

export const CATEGORY_ITEMS: CategoryOption[] = [
  { name: 'Headlights', image: IMG_FORTUNER_HEADLIGHT, subtitle: 'Front light' },
  { name: 'DRLs', image: IMG_FRONX_DRL, subtitle: 'Day light' },
  { name: 'Tail Lights', image: IMG_TAILLIGHT, subtitle: 'Back light' },
  { name: 'Grilles & Bumpers', image: IMG_BUMPER_GRILLE, subtitle: 'Front grill' },
  { name: 'Fog Lamps', image: IMG_FOG_LAMPS, subtitle: 'Bumper light' },
  { name: 'Side Mirrors', image: IMG_SIDE_MIRRORS, subtitle: 'Door mirror' },
];

export const CATEGORIES = CATEGORY_ITEMS.map((c) => c.name);
export const CONDITIONS = ['New', 'Used', 'Repaired'] as const;

export const PART_TYPES = [
  'Original Replacement',
  'LED Assembly',
  'Projector Unit',
  'Body Trim',
  'Tail Lamp Unit',
];

export const PARTS: PartItem[] = [
  {
    id: 'glanza-top-headlight',
    sku: 'AB-TOY-GLZ-HL01',
    name: 'Glanza Top Model LED Headlight Assembly',
    category: 'Headlights',
    partType: 'Projector Unit',
    conditionType: 'Used',
    condition: 'Used · Clean glass & strong locks',
    price: 14000,
    mrp: 36000,
    stock: StockStatus.InStock,
    stockNote: 'Ready to send from Delhi',
    side: 'Choose Driver, Passenger, or Pair',
    warrantyNote: '7-day fit check',
    description:
      'Original LED front headlight for Toyota Glanza top model. Clear glass, intact fitting locks, and working DRL strip. Checked before packing.',
    images: [IMG_GLANZA_HEADLIGHT, IMG_HERO],
    fitment: [
      { brand: 'Toyota', model: 'Glanza', yearFrom: 2022, yearTo: 2026, trim: 'V / G Top Model (LED)' },
      { brand: 'Maruti Suzuki', model: 'Baleno', yearFrom: 2022, yearTo: 2026, trim: 'Alpha / Zeta (LED)' },
    ],
    variants: [
      { id: 'rh', label: 'Right (Driver side)', skuSuffix: '-RH', price: 14000, mrp: 36000 },
      { id: 'lh', label: 'Left (Passenger side)', skuSuffix: '-LH', price: 14000, mrp: 36000 },
      { id: 'pair', label: 'Pair (Left + Right)', skuSuffix: '-SET', price: 27000, mrp: 72000 },
    ],
    addedAt: '2026-12-22',
    isLatest: true,
  },
  {
    id: 'fronx-drl-unit',
    sku: 'AB-MAR-FRX-DRL01',
    name: 'Fronx Tri-Crystal LED DRL Unit',
    category: 'DRLs',
    partType: 'LED Assembly',
    conditionType: 'New',
    condition: 'New · Original unused piece',
    price: 7000,
    mrp: 14400,
    stock: StockStatus.InStock,
    stockNote: 'Both sides ready',
    side: 'Choose Driver, Passenger, or Pair',
    warrantyNote: '7-day fit check',
    description:
      'Original front day light (DRL) unit for Maruti Suzuki Fronx. Direct wire plug fit with strong black body and neat fitting points.',
    images: [IMG_FRONX_DRL, IMG_HERO],
    fitment: [
      { brand: 'Maruti Suzuki', model: 'Fronx', yearFrom: 2023, yearTo: 2026, trim: 'Zeta / Alpha / Delta+' },
    ],
    variants: [
      { id: 'rh', label: 'Right (Driver side)', skuSuffix: '-RH', price: 7000, mrp: 14400 },
      { id: 'lh', label: 'Left (Passenger side)', skuSuffix: '-LH', price: 7000, mrp: 14400 },
      { id: 'pair', label: 'Pair (Left + Right)', skuSuffix: '-SET', price: 13500, mrp: 28800 },
    ],
    addedAt: '2026-12-21',
    isLatest: true,
  },
  {
    id: 'fortuner-legender-headlight',
    sku: 'AB-TOY-FTL-HL02',
    name: 'Fortuner Legender Bi-Beam LED Headlight',
    category: 'Headlights',
    partType: 'Projector Unit',
    conditionType: 'Used',
    condition: 'Used · Clean dark housing',
    price: 30000,
    mrp: 212000,
    stock: StockStatus.Limited,
    stockNote: 'Only 2 pieces left',
    side: 'Choose Driver or Passenger side',
    warrantyNote: '7-day fit check',
    description:
      'Original LED front headlight with L-shape DRL strip for Toyota Fortuner Legender. Clean dark bezel with back caps and intact fitting locks.',
    images: [IMG_FORTUNER_HEADLIGHT, IMG_HERO],
    fitment: [
      { brand: 'Toyota', model: 'Fortuner Legender', yearFrom: 2022, yearTo: 2026, trim: '4x2 / 4x4 AT Legender' },
    ],
    variants: [
      { id: 'rh', label: 'Right (Driver side)', skuSuffix: '-RH', price: 30000, mrp: 212000 },
      { id: 'lh', label: 'Left (Passenger side)', skuSuffix: '-LH', price: 30000, mrp: 212000 },
    ],
    addedAt: '2026-12-20',
    isLatest: true,
  },
  {
    id: 'fortuner-led-taillamp',
    sku: 'AB-TOY-FTL-TL04',
    name: 'Fortuner Legender Smoked LED Tail Lamp Assembly',
    category: 'Tail Lights',
    partType: 'Tail Lamp Unit',
    conditionType: 'Repaired',
    condition: 'Repaired · Scratch-free glass',
    price: 11500,
    mrp: 38500,
    stock: StockStatus.InStock,
    stockNote: 'Ready to pack',
    side: 'Choose Driver or Passenger side',
    warrantyNote: '7-day fit check',
    description:
      'Outer rear back light (LED tail lamp) with bright white reverse strip. Direct fit for Fortuner Legender rear side panel.',
    images: [IMG_TAILLIGHT],
    fitment: [
      { brand: 'Toyota', model: 'Fortuner Legender', yearFrom: 2022, yearTo: 2026, trim: 'All Legender Trims' },
    ],
    variants: [
      { id: 'outer-rh', label: 'Right (Driver side)', skuSuffix: '-ORH', price: 11500, mrp: 38500 },
      { id: 'outer-lh', label: 'Left (Passenger side)', skuSuffix: '-OLH', price: 11500, mrp: 38500 },
    ],
    addedAt: '2026-12-19',
    isLatest: true,
  },
  {
    id: 'hycross-front-grille',
    sku: 'AB-TOY-HYC-GR01',
    name: 'Innova Hycross Front Chrome Honeycomb Grille',
    category: 'Grilles & Bumpers',
    partType: 'Body Trim',
    conditionType: 'New',
    condition: 'New · Original unused piece',
    price: 9800,
    mrp: 24500,
    stock: StockStatus.InStock,
    stockNote: 'In stock',
    warrantyNote: '7-day fit check',
    description:
      'Upper front chrome grill (jaali) with intact lock clips for Toyota Innova Hycross. Camera slot ready on ZX / ZX(O) models.',
    images: [IMG_BUMPER_GRILLE],
    fitment: [
      { brand: 'Toyota', model: 'Innova Hycross', yearFrom: 2023, yearTo: 2026, trim: 'GX / VX / ZX / ZX(O)' },
    ],
    addedAt: '2026-12-18',
    isLatest: true,
  },
  {
    id: 'creta-projector-headlight',
    sku: 'AB-HYU-CRT-HL07',
    name: 'Creta Trio-Beam LED Headlight Assembly with Integrated Daytime Running Light Module',
    category: 'Headlights',
    partType: 'LED Assembly',
    conditionType: 'Used',
    condition: 'Used · Clean glass',
    price: 16500,
    mrp: 42000,
    stock: StockStatus.InStock,
    stockNote: 'In stock',
    side: 'Choose Driver or Passenger side',
    warrantyNote: '7-day fit check',
    description:
      'Front LED headlight unit for Hyundai Creta top models. Clean front glass and intact bumper fitting locks.',
    images: [IMG_GLANZA_HEADLIGHT],
    fitment: [
      { brand: 'Hyundai', model: 'Creta', yearFrom: 2020, yearTo: 2025, trim: 'SX / SX(O) Turbo & Diesel' },
    ],
    variants: [
      { id: 'rh', label: 'Right (Driver side)', skuSuffix: '-RH', price: 16500, mrp: 42000 },
      { id: 'lh', label: 'Left (Passenger side)', skuSuffix: '-LH', price: 16500, mrp: 42000 },
    ],
    addedAt: '2026-12-17',
    isLatest: true,
  },
  {
    id: 'xuv700-led-drl',
    sku: 'AB-MAH-XUV-DRL02',
    name: 'XUV700 Booster LED Headlight & DRL Unit',
    category: 'Headlights',
    partType: 'Projector Unit',
    conditionType: 'Repaired',
    condition: 'Repaired · Small bracket mark',
    price: 19500,
    mrp: 54000,
    stock: StockStatus.Limited,
    stockNote: 'Only 1 piece left',
    side: 'Left (Passenger side)',
    warrantyNote: '7-day fit check',
    description:
      'Full LED front headlight with DRL light guide for Mahindra XUV700 AX5 and AX7. Clean glass and working wire socket.',
    images: [IMG_FORTUNER_HEADLIGHT],
    fitment: [
      { brand: 'Mahindra', model: 'XUV700', yearFrom: 2021, yearTo: 2026, trim: 'AX5 / AX7 / AX7L' },
    ],
    addedAt: '2026-12-16',
  },
  {
    id: 'nexon-led-taillight',
    sku: 'AB-TAT-NXN-TL03',
    name: 'Nexon Connected LED Tail Lamp Outer Unit',
    category: 'Tail Lights',
    partType: 'Tail Lamp Unit',
    conditionType: 'New',
    condition: 'New · Original unused piece',
    price: 6200,
    mrp: 15800,
    stock: StockStatus.InStock,
    stockNote: 'In stock',
    warrantyNote: '7-day fit check',
    description:
      'Dark red outer back light (tail lamp) for Tata Nexon facelift. Wire socket included for easy direct fit.',
    images: [IMG_TAILLIGHT],
    fitment: [
      { brand: 'Tata', model: 'Nexon', yearFrom: 2023, yearTo: 2026, trim: 'Creative / Fearless' },
    ],
    addedAt: '2026-12-15',
  },
  {
    id: 'fronx-fog-bezel',
    sku: 'AB-MAR-FRX-FG02',
    name: 'Fronx Front Bumper Grille & Fog Lamp Bezel',
    category: 'Grilles & Bumpers',
    partType: 'Body Trim',
    conditionType: 'Used',
    condition: 'Used · Clean finish',
    price: 4200,
    mrp: 10900,
    stock: StockStatus.OutOfStock,
    stockNote: 'Out of stock — ask on WhatsApp for next stock',
    warrantyNote: '7-day fit check',
    description:
      'Front chrome lower bumper grill and fog light cover panel for Maruti Suzuki Fronx. All snap locks checked.',
    images: [IMG_BUMPER_GRILLE],
    fitment: [
      { brand: 'Maruti Suzuki', model: 'Fronx', yearFrom: 2023, yearTo: 2026, trim: 'All Variants' },
    ],
    addedAt: '2026-12-14',
  },
  {
    id: 'baleno-fog-lamp',
    sku: 'AB-MAR-BLN-FG05',
    name: 'Baleno LED Projector Fog Lamp Assembly',
    category: 'Fog Lamps',
    partType: 'Original Replacement',
    conditionType: 'New',
    condition: 'New · Pair in box',
    price: 3800,
    mrp: 8600,
    stock: StockStatus.InStock,
    stockNote: 'In stock',
    warrantyNote: '7-day fit check',
    description:
      'Direct-fit lower bumper fog light pair for Maruti Suzuki Baleno and Toyota Glanza. Sealed metal back body.',
    images: [IMG_FOG_LAMPS],
    fitment: [
      { brand: 'Maruti Suzuki', model: 'Baleno', yearFrom: 2022, yearTo: 2026, trim: 'Zeta / Alpha' },
      { brand: 'Toyota', model: 'Glanza', yearFrom: 2022, yearTo: 2026, trim: 'G / V' },
    ],
    addedAt: '2026-12-13',
  },
  {
    id: 'glanza-side-mirror',
    sku: 'AB-TOY-GLZ-ORVM1',
    name: 'Glanza Auto-Fold ORVM Side Mirror (Right)',
    category: 'Side Mirrors',
    partType: 'Original Replacement',
    conditionType: 'Used',
    condition: 'Used · Ready to paint cap',
    price: 4900,
    mrp: 12200,
    stock: StockStatus.InStock,
    stockNote: 'Photo bhejein? Ask on WhatsApp for live video',
    warrantyNote: '7-day fit check',
    description:
      'Power-fold right (driver side) door mirror with indicator light strip. Cap is ready to paint in your car colour.',
    images: [], // Intentional missing-photo state sample
    fitment: [
      { brand: 'Toyota', model: 'Glanza', yearFrom: 2022, yearTo: 2026, trim: 'G / V' },
    ],
    addedAt: '2026-12-12',
  },
  {
    id: 'fortuner-lower-grille',
    sku: 'AB-TOY-FTL-FG09',
    name: 'Fortuner Legender LED Fog Lamp Pair & Housing',
    category: 'Fog Lamps',
    partType: 'LED Assembly',
    conditionType: 'Used',
    condition: 'Used · Gloss black trim',
    price: 8500,
    mrp: 22400,
    stock: StockStatus.InStock,
    stockNote: 'In stock',
    warrantyNote: '7-day fit check',
    description:
      'Matched bumper fog light pair with gloss black cover for Toyota Fortuner Legender. Strong lock tabs ready to fit.',
    images: [IMG_FOG_LAMPS],
    fitment: [
      { brand: 'Toyota', model: 'Fortuner Legender', yearFrom: 2022, yearTo: 2026, trim: '4x2 / 4x4 AT' },
    ],
    addedAt: '2026-12-11',
  },
  {
    id: 'hycross-led-headlight',
    sku: 'AB-TOY-HYC-HL03',
    name: 'Innova Hycross Tri-LED Headlight Unit',
    category: 'Headlights',
    partType: 'LED Assembly',
    conditionType: 'New',
    condition: 'New · Original unused piece',
    price: 21500,
    mrp: 58000,
    stock: StockStatus.InStock,
    stockNote: 'Both sides ready',
    side: 'Choose Driver or Passenger side',
    warrantyNote: '7-day fit check',
    description:
      'Wide LED front headlight for Toyota Innova Hycross VX and ZX. Clear glass with intact locks and rear cap.',
    images: [IMG_GLANZA_HEADLIGHT],
    fitment: [
      { brand: 'Toyota', model: 'Innova Hycross', yearFrom: 2023, yearTo: 2026, trim: 'VX / ZX / ZX(O)' },
    ],
    variants: [
      { id: 'rh', label: 'Right (Driver side)', skuSuffix: '-RH', price: 21500, mrp: 58000 },
      { id: 'lh', label: 'Left (Passenger side)', skuSuffix: '-LH', price: 21500, mrp: 58000 },
    ],
    addedAt: '2026-12-10',
  },
  {
    id: 'hycross-tail-lamp',
    sku: 'AB-TOY-HYC-TL02',
    name: 'Innova Hycross LED Tail Light Outer Lamp',
    category: 'Tail Lights',
    partType: 'Tail Lamp Unit',
    conditionType: 'Used',
    condition: 'Used · Clean red glass',
    price: 7800,
    mrp: 19400,
    stock: StockStatus.InStock,
    stockNote: 'In stock',
    warrantyNote: '7-day fit check',
    description:
      'Original outer back light for Innova Hycross. Checked brake light and indicator strip.',
    images: [IMG_TAILLIGHT],
    fitment: [
      { brand: 'Toyota', model: 'Innova Hycross', yearFrom: 2023, yearTo: 2026, trim: 'All Variants' },
    ],
    addedAt: '2026-12-09',
  },
  {
    id: 'creta-front-grille',
    sku: 'AB-HYU-CRT-GR04',
    name: 'Creta Gloss Black Front Grille',
    category: 'Grilles & Bumpers',
    partType: 'Body Trim',
    conditionType: 'New',
    condition: 'New · Ready to fit',
    price: 7200,
    mrp: 17500,
    stock: StockStatus.InStock,
    stockNote: 'In stock',
    warrantyNote: '7-day fit check',
    description:
      'Dark gloss front grill (jaali) for Hyundai Creta facelift with clean snap clips and center badge slot.',
    images: [IMG_BUMPER_GRILLE],
    fitment: [
      { brand: 'Hyundai', model: 'Creta', yearFrom: 2024, yearTo: 2026, trim: 'S(O) / SX / SX(O)' },
    ],
    addedAt: '2026-12-08',
  },
  {
    id: 'creta-side-mirror',
    sku: 'AB-HYU-CRT-ORVM2',
    name: 'Creta Auto-Fold ORVM with LED Indicator',
    category: 'Side Mirrors',
    partType: 'Original Replacement',
    conditionType: 'Repaired',
    condition: 'Repaired · Smooth fold motor',
    price: 5400,
    mrp: 13800,
    stock: StockStatus.InStock,
    stockNote: 'Both sides ready',
    warrantyNote: '7-day fit check',
    description:
      'Power-fold side door mirror with indicator light for Hyundai Creta. Tested fold motor before packing.',
    images: [IMG_SIDE_MIRRORS],
    fitment: [
      { brand: 'Hyundai', model: 'Creta', yearFrom: 2020, yearTo: 2025, trim: 'SX / SX(O)' },
    ],
    variants: [
      { id: 'rh', label: 'Right (Driver side)', skuSuffix: '-RH', price: 5400, mrp: 13800 },
      { id: 'lh', label: 'Left (Passenger side)', skuSuffix: '-LH', price: 5400, mrp: 13800 },
    ],
    addedAt: '2026-12-07',
  },
  {
    id: 'xuv700-tail-lamp',
    sku: 'AB-MAH-XUV-TL05',
    name: 'XUV700 Arrowhead LED Tail Lamp Assembly',
    category: 'Tail Lights',
    partType: 'Tail Lamp Unit',
    conditionType: 'Used',
    condition: 'Used · Intact plug',
    price: 8900,
    mrp: 24200,
    stock: StockStatus.InStock,
    stockNote: 'In stock',
    warrantyNote: '7-day fit check',
    description:
      'Rear LED back light assembly for Mahindra XUV700. Deep red lens with no cracks or water marks.',
    images: [IMG_TAILLIGHT],
    fitment: [
      { brand: 'Mahindra', model: 'XUV700', yearFrom: 2021, yearTo: 2026, trim: 'MX / AX3 / AX5 / AX7' },
    ],
    addedAt: '2026-12-06',
  },
  {
    id: 'xuv700-side-mirror',
    sku: 'AB-MAH-XUV-ORVM1',
    name: 'XUV700 Camera-Ready Power-Fold Side Mirror',
    category: 'Side Mirrors',
    partType: 'Original Replacement',
    conditionType: 'Used',
    condition: 'Used · Clean glass',
    price: 6800,
    mrp: 18500,
    stock: StockStatus.Limited,
    stockNote: 'Only 1 driver-side unit left',
    warrantyNote: '7-day fit check',
    description:
      'Electric-fold side door mirror with 360 camera mount for XUV700 AX7L.',
    images: [IMG_SIDE_MIRRORS],
    fitment: [
      { brand: 'Mahindra', model: 'XUV700', yearFrom: 2021, yearTo: 2026, trim: 'AX7 / AX7L' },
    ],
    addedAt: '2026-12-05',
  },
  {
    id: 'nexon-drl-brow',
    sku: 'AB-TAT-NXN-DRL04',
    name: 'Nexon Upper LED DRL Brow Light Module',
    category: 'DRLs',
    partType: 'LED Assembly',
    conditionType: 'New',
    condition: 'New · Sealed factory piece',
    price: 5200,
    mrp: 12900,
    stock: StockStatus.InStock,
    stockNote: 'In stock',
    warrantyNote: '7-day fit check',
    description:
      'Upper front day light (DRL) strip with moving turn indicator for Tata Nexon facelift.',
    images: [IMG_FRONX_DRL],
    fitment: [
      { brand: 'Tata', model: 'Nexon', yearFrom: 2023, yearTo: 2026, trim: 'Pure / Creative / Fearless' },
    ],
    variants: [
      { id: 'rh', label: 'Right (Driver side)', skuSuffix: '-RH', price: 5200, mrp: 12900 },
      { id: 'lh', label: 'Left (Passenger side)', skuSuffix: '-LH', price: 5200, mrp: 12900 },
      { id: 'pair', label: 'Pair (Left + Right)', skuSuffix: '-SET', price: 9900, mrp: 25800 },
    ],
    addedAt: '2026-12-04',
  },
  {
    id: 'nexon-fog-lamp',
    sku: 'AB-TAT-NXN-FG03',
    name: 'Nexon Cornering Projector Fog Lamp Kit',
    category: 'Fog Lamps',
    partType: 'Projector Unit',
    conditionType: 'Repaired',
    condition: 'Repaired · Clean glass',
    price: 4100,
    mrp: 10200,
    stock: StockStatus.InStock,
    stockNote: 'In stock',
    warrantyNote: '7-day fit check',
    description:
      'Lower bumper fog light kit made for Tata Nexon Creative+ and Fearless models.',
    images: [IMG_FOG_LAMPS],
    fitment: [
      { brand: 'Tata', model: 'Nexon', yearFrom: 2023, yearTo: 2026, trim: 'Creative+ / Fearless' },
    ],
    addedAt: '2026-12-03',
  },
  {
    id: 'baleno-tail-lamp',
    sku: 'AB-MAR-BLN-TL06',
    name: 'Baleno Split LED Tail Light Assembly',
    category: 'Tail Lights',
    partType: 'Tail Lamp Unit',
    conditionType: 'Used',
    condition: 'Used · Clean glass & plug',
    price: 4600,
    mrp: 11800,
    stock: StockStatus.InStock,
    stockNote: 'Both sides ready',
    warrantyNote: '7-day fit check',
    description:
      'Three-block LED back light unit matching Maruti Suzuki Baleno and Toyota Glanza.',
    images: [IMG_TAILLIGHT],
    fitment: [
      { brand: 'Maruti Suzuki', model: 'Baleno', yearFrom: 2022, yearTo: 2026, trim: 'Delta / Zeta / Alpha' },
      { brand: 'Toyota', model: 'Glanza', yearFrom: 2022, yearTo: 2026, trim: 'S / G / V' },
    ],
    addedAt: '2026-12-02',
  },
  {
    id: 'fronx-side-mirror',
    sku: 'AB-MAR-FRX-ORVM3',
    name: 'Fronx Electric-Fold Side Mirror (Left)',
    category: 'Side Mirrors',
    partType: 'Original Replacement',
    conditionType: 'New',
    condition: 'New · Ready to paint cap',
    price: 4700,
    mrp: 11400,
    stock: StockStatus.InStock,
    stockNote: 'In stock',
    warrantyNote: '7-day fit check',
    description:
      'Power-fold left (passenger side) door mirror with indicator light strip for Maruti Suzuki Fronx.',
    images: [IMG_SIDE_MIRRORS],
    fitment: [
      { brand: 'Maruti Suzuki', model: 'Fronx', yearFrom: 2023, yearTo: 2026, trim: 'Delta+ / Zeta / Alpha' },
    ],
    addedAt: '2026-12-01',
  },
];

function countPartsForModel(model: string): number {
  return PARTS.filter((p) => p.fitment.some((f) => f.model === model)).length;
}

export const CAR_CATALOGUE: CarOption[] = [
  {
    brand: 'Toyota',
    model: 'Fortuner Legender',
    yearsLabel: '2022–2026',
    years: [2022, 2023, 2024, 2025, 2026],
    partCount: countPartsForModel('Fortuner Legender'),
    image: IMG_CAR_FORTUNER,
  },
  {
    brand: 'Toyota',
    model: 'Glanza',
    yearsLabel: '2022–2026',
    years: [2022, 2023, 2024, 2025, 2026],
    partCount: countPartsForModel('Glanza'),
    image: IMG_CAR_GLANZA,
  },
  {
    brand: 'Maruti Suzuki',
    model: 'Fronx',
    yearsLabel: '2023–2026',
    years: [2023, 2024, 2025, 2026],
    partCount: countPartsForModel('Fronx'),
    image: IMG_CAR_FRONX,
  },
  {
    brand: 'Maruti Suzuki',
    model: 'Baleno',
    yearsLabel: '2022–2026',
    years: [2022, 2023, 2024, 2025, 2026],
    partCount: countPartsForModel('Baleno'),
    image: IMG_CAR_BALENO,
  },
  {
    brand: 'Toyota',
    model: 'Innova Hycross',
    yearsLabel: '2023–2026',
    years: [2023, 2024, 2025, 2026],
    partCount: countPartsForModel('Innova Hycross'),
    image: IMG_CAR_HYCROSS,
  },
  {
    brand: 'Hyundai',
    model: 'Creta',
    yearsLabel: '2020–2026',
    years: [2020, 2021, 2022, 2023, 2024, 2025, 2026],
    partCount: countPartsForModel('Creta'),
    image: IMG_CAR_CRETA,
  },
  {
    brand: 'Mahindra',
    model: 'XUV700',
    yearsLabel: '2021–2026',
    years: [2021, 2022, 2023, 2024, 2025, 2026],
    partCount: countPartsForModel('XUV700'),
    image: IMG_CAR_XUV700,
  },
  {
    brand: 'Tata',
    model: 'Nexon',
    yearsLabel: '2023–2026',
    years: [2023, 2024, 2025, 2026],
    partCount: countPartsForModel('Nexon'),
    image: IMG_CAR_NEXON,
  },
];

export const INITIAL_PAST_ENQUIRIES: SubmittedEnquiry[] = [
  {
    number: 'AB-1002',
    date: '2026-12-14',
    status: EnquiryStatus.Confirmed,
    customerName: 'Rohan Sharma',
    phone: '+91 98100 22334',
    carBrand: 'Toyota',
    carModel: 'Glanza',
    carYear: '2024',
    message: 'Need right-side unit urgently for workshop delivery in Noida.',
    items: [
      {
        partId: 'glanza-top-headlight',
        name: 'Glanza Top Model LED Headlight Assembly (Right (Driver side))',
        sku: 'AB-TOY-GLZ-HL01-RH',
        price: 14000,
        quantity: 1,
        fitLabel: 'Toyota Glanza (2022–2026)',
      },
    ],
    estimatedTotal: 14000,
  },
  {
    number: 'AB-1001',
    date: '2026-11-29',
    status: EnquiryStatus.Closed,
    customerName: 'Rohan Sharma',
    phone: '+91 98100 22334',
    carBrand: 'Maruti Suzuki',
    carModel: 'Fronx',
    carYear: '2025',
    message: 'Please share pair pricing for left and right DRL units.',
    items: [
      {
        partId: 'fronx-drl-unit',
        name: 'Fronx Tri-Crystal LED DRL Unit (Pair (Left + Right))',
        sku: 'AB-MAR-FRX-DRL01-SET',
        price: 13500,
        quantity: 1,
        fitLabel: 'Maruti Suzuki Fronx (2023–2026)',
      },
    ],
    estimatedTotal: 13500,
  },
];

export function getUniqueBrands(): string[] {
  return Array.from(new Set(CAR_CATALOGUE.map((c) => c.brand))).sort();
}

export function getModelsForBrand(brand: string): CarOption[] {
  if (!brand) return CAR_CATALOGUE;
  return CAR_CATALOGUE.filter((c) => c.brand === brand);
}

export function getYearsForSelection(brand: string, model: string): number[] {
  const match = CAR_CATALOGUE.find((c) => c.brand === brand && c.model === model);
  if (match) return match.years;
  const set = new Set<number>();
  CAR_CATALOGUE.filter((c) => !brand || c.brand === brand).forEach((c) =>
    c.years.forEach((y) => set.add(y))
  );
  return Array.from(set).sort((a, b) => b - a);
}
