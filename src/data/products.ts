export type ProductCategory =
  | 'All'
  | 'Timepieces'
  | 'Lighting'
  | 'Fragrance'
  | 'Leather Goods'
  | 'Audio & Home'
  | 'Objects & Eyewear';

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  'All',
  'Timepieces',
  'Audio & Home',
  'Objects & Eyewear',
  'Lighting',
  'Fragrance',
  'Leather Goods',
];

export interface ProductVariant {
  name: string;
  swatchHex: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  category: Exclude<ProductCategory, 'All'>;
  editionLabel?: string;
  originalPrice: number;
  price: number;
  rating: number;
  reviewCount: number;
  image?: string;
  svgStudioType?: 'carafe' | 'sconce' | 'atomizer' | 'folio';
  shortTagline: string;
  description: string;
  isFeatured: boolean;
  isNewArrival: boolean;
  inStock: boolean;
  variants: ProductVariant[];
  specs: ProductSpec[];
}

export const HERO_IMAGE = '/src/assets/images/hero_velora_atelier_1797152636829.jpg';

export const PRODUCTS: Product[] = [
  {
    id: 'vanguard-skeleton-tourbillon',
    sku: 'LXR-TM-01',
    name: 'Vanguard Skeleton Tourbillon',
    category: 'Timepieces',
    editionLabel: 'Atelier Exclusive',
    originalPrice: 1450,
    price: 1015,
    rating: 5.0,
    reviewCount: 68,
    image: '/src/assets/images/product_skeleton_watch_1797153082070.jpg',
    shortTagline: 'Openworked brushed titanium bridges with exhibition sapphire caseback.',
    description:
      'Architectural haute horlogerie stripped to pure mechanical kinetic art. The Vanguard Skeleton houses an openworked automatic caliber suspended inside a Grade-5 brushed titanium case with luminous skeletonized hands and vulcanized FKM rubber strap.',
    isFeatured: true,
    isNewArrival: true,
    inStock: true,
    variants: [
      { name: 'Brushed Titanium / Obsidian', swatchHex: '#252627' },
      { name: 'Raw Titanium / Slate', swatchHex: '#7B7D80' },
    ],
    specs: [
      { label: 'Case Diameter', value: '41mm Grade-5 Brushed Titanium' },
      { label: 'Caliber', value: 'Openworked Automatic, 54h Reserve' },
      { label: 'Crystal', value: 'Front & Back Domed Sapphire' },
      { label: 'Water Resistance', value: '100m / 10 ATM' },
    ],
  },
  {
    id: 'aurelia-brass-turntable',
    sku: 'LXR-AU-02',
    name: 'Aurelia Belt-Drive Turntable',
    category: 'Audio & Home',
    editionLabel: 'Collector Run',
    originalPrice: 1180,
    price: 944,
    rating: 4.9,
    reviewCount: 91,
    image: '/src/assets/images/product_brass_turntable_1797153081564.jpg',
    shortTagline: 'Smoked walnut plinth with precision CNC-machined brushed brass tonearm.',
    description:
      'Built for analog purists, the Aurelia Turntable pairs a solid kiln-dried American walnut plinth with a dynamically balanced damped platter and custom unlacquered brass gimbal tonearm. Fitted with an elliptical moving-magnet cartridge ready out of the box.',
    isFeatured: true,
    isNewArrival: true,
    inStock: true,
    variants: [
      { name: 'Smoked Walnut / Brass', swatchHex: '#5D402C' },
      { name: 'Ebonized Ash / Brass', swatchHex: '#23201E' },
    ],
    specs: [
      { label: 'Drive System', value: 'Isolated Optical Belt-Drive (33/45 RPM)' },
      { label: 'Tonearm', value: '9" Machined Solid Brass Gimbal' },
      { label: 'Plinth', value: 'Solid Smoked American Walnut' },
      { label: 'Preamp', value: 'Switchable Class-A Phono Stage' },
    ],
  },
  {
    id: 'nero-carrara-chess',
    sku: 'LXR-OB-03',
    name: 'Nero & Carrara Marble Chess Set',
    category: 'Objects & Eyewear',
    editionLabel: 'Sculptural Edition',
    originalPrice: 490,
    price: 392,
    rating: 4.9,
    reviewCount: 54,
    image: '/src/assets/images/product_marble_chess_1797153081732.jpg',
    shortTagline: 'Honed Nero Marquina and white Carrara marble pieces on beveled travertine.',
    description:
      'Carved from solid Italian stone blocks, every chess piece balances architectural geometry with satisfying mineral heft. Presented on a thick chamfered travertine playing board inlaid with precision-milled blackened brass grid lines.',
    isFeatured: true,
    isNewArrival: true,
    inStock: true,
    variants: [
      { name: 'Travertine / Nero & Carrara', swatchHex: '#D8D0C2' },
      { name: 'Slate / Onyx & Alabaster', swatchHex: '#333436' },
    ],
    specs: [
      { label: 'Board Dimensions', value: '42cm × 42cm × 3cm Chamfered Slab' },
      { label: 'Stone Origins', value: 'Carrara & Nero Marquina, Italy' },
      { label: 'King Height', value: '9.5cm Weighted Felted Base' },
      { label: 'Total Weight', value: '8.2 kg Solid Natural Stone' },
    ],
  },
  {
    id: 'odyssey-lever-espresso',
    sku: 'LXR-AU-04',
    name: 'Odyssey Manual Lever Espresso',
    category: 'Audio & Home',
    editionLabel: 'Barista Atelier',
    originalPrice: 860,
    price: 645,
    rating: 4.9,
    reviewCount: 77,
    image: '/src/assets/images/product_lever_espresso_1797153082146.jpg',
    shortTagline: 'Brushed 304 stainless chassis, analog pressure gauge, and walnut lever.',
    description:
      'Experience tactile pressure profiling without plastic internals. The Odyssey Lever Espresso machine features a saturated 58mm commercial group head, live 16-bar analog dial gauge, and hand-turned walnut handles for café-caliber extractions at home.',
    isFeatured: true,
    isNewArrival: true,
    inStock: true,
    variants: [
      { name: 'Brushed Steel / Walnut', swatchHex: '#A7A9AC' },
      { name: 'Matte Obsidian / Walnut', swatchHex: '#212120' },
    ],
    specs: [
      { label: 'Portafilter', value: '58mm Commercial Stainless Steel' },
      { label: 'Boiler', value: 'PID-Controlled 1.2L Dual-Circuit' },
      { label: 'Touchpoints', value: 'Solid Oiled American Walnut' },
      { label: 'Footprint', value: '24cm W × 32cm D × 38cm H' },
    ],
  },
  {
    id: 'chronos-titanium-watch',
    sku: 'LXR-TM-05',
    name: 'Chronos Titanium Field Watch',
    category: 'Timepieces',
    originalPrice: 640,
    price: 480,
    rating: 4.9,
    reviewCount: 142,
    image: '/src/assets/images/product_chronograph_watch_1797152636846.jpg',
    shortTagline: 'Grade-5 brushed titanium case with Swiss automatic movement.',
    description:
      'Engineered from bead-blasted Grade-5 titanium and fitted with a domed sapphire crystal, the Chronos Field Watch balances featherweight ergonomics with architectural dial clarity. Hand-stitched vegetable-tanned saddle leather ages into a warm patina over years of daily wear.',
    isFeatured: true,
    isNewArrival: false,
    inStock: true,
    variants: [
      { name: 'Obsidian / Saddle Tan', swatchHex: '#2C2825' },
      { name: 'Slate / Charcoal', swatchHex: '#4B5056' },
      { name: 'Sandstone / Espresso', swatchHex: '#8C6239' },
    ],
    specs: [
      { label: 'Case Material', value: 'Grade-5 Brushed Titanium (39mm)' },
      { label: 'Movement', value: 'Swiss Automatic, 42h Reserve' },
      { label: 'Water Resistance', value: '100m / 10 ATM' },
      { label: 'Crystal', value: 'Anti-Reflective Domed Sapphire' },
    ],
  },
  {
    id: 'kanso-titanium-eyewear',
    sku: 'LXR-OB-06',
    name: 'Kanso Japanese Titanium Aviators',
    category: 'Objects & Eyewear',
    editionLabel: 'Sabae Craft',
    originalPrice: 340,
    price: 340,
    rating: 4.8,
    reviewCount: 63,
    image: '/src/assets/images/product_titanium_eyewear_1797153080361.jpg',
    shortTagline: 'Ultra-light beta-titanium frames with warm amber CR-39 polarized lenses.',
    description:
      'Hand-finished in Sabae, Japan across 200 precision steps, Kanso frames weigh just 14 grams while maintaining remarkable tensile resilience. Paired with anti-reflective warm amber mineral lenses offering 100% UVA/UVB clarity.',
    isFeatured: false,
    isNewArrival: true,
    inStock: true,
    variants: [
      { name: 'Brushed Silver / Amber', swatchHex: '#C28B44' },
      { name: 'Antique Gold / Olive', swatchHex: '#8E7948' },
    ],
    specs: [
      { label: 'Frame Material', value: 'Japanese Beta-Titanium (14g)' },
      { label: 'Lenses', value: 'Polarized Amber CR-39 Optical' },
      { label: 'Bridge & Temple', value: '49mm – 21mm – 145mm' },
      { label: 'Included', value: 'Saddle Leather Magnetic Case' },
    ],
  },
  {
    id: 'solstice-crystal-decanter',
    sku: 'LXR-OB-07',
    name: 'Solstice Smoked Crystal Decanter',
    category: 'Objects & Eyewear',
    originalPrice: 295,
    price: 295,
    rating: 4.9,
    reviewCount: 49,
    image: '/src/assets/images/product_crystal_decanter_1797153082912.jpg',
    shortTagline: 'Mouth-blown smoked lead-free crystal vessel with solid brass sphere stopper.',
    description:
      'Mouth-blown into custom fluted molds by Bohemian glassmasters, the Solstice Decanter refracts warm spirit tones through subtle smoked crystal walls. Includes a heavy solid brushed brass sphere stopper and two matching fluted rocks tumblers.',
    isFeatured: false,
    isNewArrival: true,
    inStock: true,
    variants: [
      { name: 'Smoked Crystal + 2 Tumblers', swatchHex: '#5F5B56' },
      { name: 'Clear Crystal + 2 Tumblers', swatchHex: '#DCDAD5' },
    ],
    specs: [
      { label: 'Decanter Volume', value: '850ml Lead-Free Crystal' },
      { label: 'Stopper', value: 'Solid Turned Brushed Brass Sphere' },
      { label: 'Set Includes', value: '1 Decanter + 2 Fluted Tumblers (300ml)' },
      { label: 'Craft', value: 'Mouth-Blown in Bohemia' },
    ],
  },
  {
    id: 'solis-alabaster-lamp',
    sku: 'LXR-LT-08',
    name: 'Solis Alabaster Dome Lamp',
    category: 'Lighting',
    originalPrice: 420,
    price: 336,
    rating: 4.8,
    reviewCount: 98,
    image: '/src/assets/images/product_brass_lamp_1797152637803.jpg',
    shortTagline: 'Spun brushed brass canopy paired with carved Spanish alabaster.',
    description:
      'Solis casts an enveloping 2700K amber glow through a hand-turned Spanish alabaster diffuser nestled beneath a spun brushed brass shade. A weighted plinth and braided linen cord anchor the lamp effortlessly on desks, consoles, and bedside tables.',
    isFeatured: true,
    isNewArrival: false,
    inStock: true,
    variants: [
      { name: 'Brushed Brass', swatchHex: '#B69554' },
      { name: 'Aged Bronze', swatchHex: '#594A3C' },
    ],
    specs: [
      { label: 'Dimensions', value: '28cm W × 34cm H' },
      { label: 'Materials', value: 'Solid Brass & Natural Alabaster' },
      { label: 'Dimming', value: 'Integrated Rotary Brass Dimmer' },
      { label: 'Cord Length', value: '2.2m Braided Raw Linen' },
    ],
  },
  {
    id: 'aurea-parfum-100ml',
    sku: 'LXR-FR-09',
    name: 'Aurea No. 13 Eau de Parfum',
    category: 'Fragrance',
    originalPrice: 210,
    price: 210,
    rating: 4.9,
    reviewCount: 214,
    image: '/src/assets/images/product_amber_fragrance_1797152636949.jpg',
    shortTagline: 'Smoked hinoki, bergamot rind, warm labdanum, and mineral amber.',
    description:
      'Compounded in small batches in Grasse and housed in thick-walled architectural amber glass topped with a carved basalt stone cap. Aurea No. 13 opens with crisp Calabrian bergamot before settling into dry cedarwood, resinous labdanum, and mineral musk.',
    isFeatured: true,
    isNewArrival: false,
    inStock: true,
    variants: [
      { name: '100ml Flacon', swatchHex: '#9A5B13' },
      { name: '50ml Travel Flacon', swatchHex: '#C18135' },
    ],
    specs: [
      { label: 'Concentration', value: '22% Pure Parfum Oil' },
      { label: 'Top Notes', value: 'Calabrian Bergamot, Black Pepper' },
      { label: 'Base Notes', value: 'Hinoki Wood, Labdanum, Vetiver' },
      { label: 'Origin', value: 'Bottled in Grasse, France' },
    ],
  },
  {
    id: 'monolith-hi-fi-speaker',
    sku: 'LXR-AU-10',
    name: 'Monolith Wireless Acoustic Speaker',
    category: 'Audio & Home',
    originalPrice: 580,
    price: 435,
    rating: 4.9,
    reviewCount: 86,
    image: '/src/assets/images/product_acoustic_speaker_1797152637629.jpg',
    shortTagline: '360° room-filling acoustics wrapped in Kvadrat wool and anodized aluminum.',
    description:
      'Machined from a single billet of bead-blasted aluminum and acoustically transparent woven merino wool, Monolith delivers studio-grade spatial clarity at any volume. Supports lossless Wi-Fi AirPlay, Bluetooth 5.3, and multi-room stereo pairing.',
    isFeatured: true,
    isNewArrival: false,
    inStock: true,
    variants: [
      { name: 'Charcoal Wool / Obsidian', swatchHex: '#353534' },
      { name: 'Warm Stone / Silver', swatchHex: '#B8B3AA' },
    ],
    specs: [
      { label: 'Drivers', value: 'Dual 4" Woofers + Silk Dome Tweeter' },
      { label: 'Amplification', value: '180W Class-D Bi-Amped' },
      { label: 'Connectivity', value: 'Wi-Fi 6, AirPlay 2, Bluetooth 5.3, USB-C' },
      { label: 'Weight', value: '3.4 kg Solid Aluminum Chassis' },
    ],
  },
  {
    id: 'sienna-architectural-tote',
    sku: 'LXR-LG-11',
    name: 'Sienna Full-Grain Leather Tote',
    category: 'Leather Goods',
    originalPrice: 520,
    price: 520,
    rating: 4.8,
    reviewCount: 119,
    image: '/src/assets/images/product_leather_tote_1797152637924.jpg',
    shortTagline: 'Vegetable-tanned Tuscan bridle leather with solid cast brass rivets.',
    description:
      'Cut from full-grain vegetable-tanned Tuscan hides that stand upright on their own, the Sienna Tote features a padded 16-inch laptop sleeve, internal brass key clasp, and hand-burnished edges built for decades of daily transit.',
    isFeatured: true,
    isNewArrival: false,
    inStock: true,
    variants: [
      { name: 'Chestnut Saddle', swatchHex: '#7A4928' },
      { name: 'Deep Espresso', swatchHex: '#3B281E' },
    ],
    specs: [
      { label: 'Dimensions', value: '40cm W × 31cm H × 15cm D' },
      { label: 'Leather', value: '2.2mm Full-Grain Tuscan Bridle' },
      { label: 'Hardware', value: 'Unlacquered Sand-Cast Brass' },
      { label: 'Capacity', value: 'Fits up to 16" Laptop + Folio' },
    ],
  },
  {
    id: 'vespera-pourover-carafe',
    sku: 'LXR-AU-12',
    name: 'Vespera Stoneware Pour-Over Set',
    category: 'Audio & Home',
    originalPrice: 165,
    price: 132,
    rating: 4.7,
    reviewCount: 64,
    svgStudioType: 'carafe',
    shortTagline: 'Wheel-thrown stoneware dripper and double-walled thermal carafe.',
    description:
      'Designed in collaboration with Kyoto ceramicists, the Vespera Pour-Over Set pairs a precision-ribbed matte stoneware cone with a matching 650ml thermal server that holds extraction temperature without scorching delicate single-origin notes.',
    isFeatured: false,
    isNewArrival: false,
    inStock: true,
    variants: [
      { name: 'Raw Chalk Glaze', swatchHex: '#E5E0D5' },
      { name: 'Kiln Obsidian', swatchHex: '#262523' },
    ],
    specs: [
      { label: 'Capacity', value: '650ml Server / 1–4 Cups' },
      { label: 'Material', value: 'High-Fire Iron Stoneware' },
      { label: 'Filter Fit', value: 'Standard 02 Conical Paper' },
      { label: 'Care', value: 'Dishwasher Safe Matte Glaze' },
    ],
  },
  {
    id: 'meridian-wall-sconce',
    sku: 'LXR-LT-13',
    name: 'Meridian Architectural Wall Sconce',
    category: 'Lighting',
    originalPrice: 310,
    price: 310,
    rating: 4.8,
    reviewCount: 41,
    svgStudioType: 'sconce',
    shortTagline: 'Articulated blackened steel arm with indirect warm wall wash.',
    description:
      'Minimalist wall-mounted illumination with a 180-degree swiveling shade that casts soft indirect ambient glow across plaster and timber walls. Supports both hardwired architectural installation and discreet plug-in routing.',
    isFeatured: false,
    isNewArrival: false,
    inStock: true,
    variants: [
      { name: 'Blackened Steel', swatchHex: '#232321' },
      { name: 'Satin Nickel', swatchHex: '#A7A6A2' },
    ],
    specs: [
      { label: 'Projection', value: '22cm from Wall Surface' },
      { label: 'Light Source', value: 'Integrated 2700K Warm LED (CRI 95+)' },
      { label: 'Mounting', value: 'Hardwire or Concealed Plug-In' },
      { label: 'Finish', value: 'Hand-Waxed Patinated Steel' },
    ],
  },
  {
    id: 'oud-cedar-atomizer',
    sku: 'LXR-FR-14',
    name: 'Oud & Cedar Travel Atomizer',
    category: 'Fragrance',
    originalPrice: 140,
    price: 98,
    rating: 4.9,
    reviewCount: 73,
    svgStudioType: 'atomizer',
    shortTagline: 'Refillable machined brass pocket case with three 15ml extrait vials.',
    description:
      'Crafted from solid CNC-turned brass with a magnetic click closure, this pocket atomizer protects three 15ml vials of our signature smoky oud, Atlas cedar, and dried fig leaf extrait for seamless carry-on travel.',
    isFeatured: false,
    isNewArrival: false,
    inStock: true,
    variants: [
      { name: 'Brushed Brass', swatchHex: '#BA9B5A' },
      { name: 'Matte Titanium', swatchHex: '#636466' },
    ],
    specs: [
      { label: 'Volume', value: '3 × 15ml Refillable Glass Vials' },
      { label: 'Housing', value: 'Solid Turned Brass Sleeve' },
      { label: 'Scent Profile', value: 'Aged Oud, Atlas Cedar, Fig Leaf' },
      { label: 'Travel Safe', value: 'TSA Carry-On Compliant' },
    ],
  },
  {
    id: 'florentine-leather-folio',
    sku: 'LXR-LG-15',
    name: 'Florentine Document & Tech Folio',
    category: 'Leather Goods',
    originalPrice: 245,
    price: 245,
    rating: 4.7,
    reviewCount: 52,
    svgStudioType: 'folio',
    shortTagline: 'Micro-suede lined zip portfolio for 14-inch devices and notebooks.',
    description:
      'Slim, structured protection tailored from drum-dyed calfskin with an Excella brushed brass zipper. Features internal card pockets, fountain pen loop, and dedicated tablet/laptop compartment lined in soft charcoal micro-suede.',
    isFeatured: false,
    isNewArrival: false,
    inStock: true,
    variants: [
      { name: 'Warm Taupe', swatchHex: '#8E8275' },
      { name: 'Obsidian Black', swatchHex: '#1C1C1B' },
    ],
    specs: [
      { label: 'Dimensions', value: '35cm × 25cm × 2.5cm' },
      { label: 'Zipper', value: 'YKK Excella Polished Brass' },
      { label: 'Lining', value: 'Charcoal Japanese Micro-Suede' },
      { label: 'Compatibility', value: 'Up to 14" Laptops & A4 Pads' },
    ],
  },
];

export function getDiscountPercent(product: Pick<Product, 'originalPrice' | 'price'>): number {
  if (product.price >= product.originalPrice || product.originalPrice <= 0) {
    return 0;
  }
  return Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
}

export function formatCurrency(amount: number): string {
  return `$${amount.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}
