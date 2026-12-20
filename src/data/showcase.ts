export interface ShowcasePiece {
  id: string;
  index: string;
  name: string;
  frenchTag: string;
  category: string;
  image: string;
  glow: string;
  accent: string;
  metal: string;
  stone: string;
  carat: string;
  origin: string;
  note: string;
  specs: {
    brilliance: number;
    clarity: number;
    rarity: number;
  };
}

export interface WorldCard {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  pieceCount: string;
  image: string;
  span: string;
  tag: string;
  description: string;
}

export interface LookbookFrame {
  id: string;
  title: string;
  caption: string;
  edition: string;
  image: string;
  aspect: string;
  offsetClass?: string;
}

export const VAULT_PIECES: ShowcasePiece[] = [
  {
    id: 'solaire-collar',
    index: '01',
    name: 'L’Aurore Rivière Collar',
    frenchTag: 'Haute Joaillerie',
    category: 'Necklaces',
    image: '/images/collar.webp',
    glow: 'rgba(176, 132, 255, 0.42)',
    accent: '#C9B1FF',
    metal: '950 Platinum & Lilac Rhodium',
    stone: 'Pear-Cut D-Flawless Diamonds',
    carat: '14.8 ct total',
    origin: 'Place Vendôme Atelier',
    note: 'Articulated across 48 hand-tensioned links so every prism catches candlelight along the collarbone like liquid silk.',
    specs: { brilliance: 98, clarity: 96, rarity: 99 },
  },
  {
    id: 'celeste-ring',
    index: '02',
    name: 'Solstice Cathedral Ring',
    frenchTag: 'Solitaire Archive',
    category: 'Rings',
    image: '/images/ring.webp',
    glow: 'rgba(229, 179, 255, 0.46)',
    accent: '#E8C5FF',
    metal: '18k Rose-Pearl Gold',
    stone: 'Oval Brilliant Diamond & Pavé',
    carat: '3.2 ct center',
    origin: 'Geneva Setting House',
    note: 'Suspended inside an invisible gallery of sculpted arches, engineered to float light directly through the pavilion.',
    specs: { brilliance: 97, clarity: 99, rarity: 95 },
  },
  {
    id: 'nocturne-drops',
    index: '03',
    name: 'Vespera Tear Earrings',
    frenchTag: 'Lumière Duo',
    category: 'Earrings',
    image: '/images/earrings.webp',
    glow: 'rgba(154, 198, 255, 0.40)',
    accent: '#BFD4FF',
    metal: 'Brushed Silver-Platinum',
    stone: 'Matched Teardrop Halo Diamonds',
    carat: '5.4 ct pair',
    origin: 'Parisian High Bench',
    note: 'Micro-hinged halos that sway on an 11-degree pendulum arc, turning every turn of the head into a violet flash.',
    specs: { brilliance: 99, clarity: 95, rarity: 94 },
  },
  {
    id: 'eclipse-cuff',
    index: '04',
    name: 'Sérénade Tension Cuff',
    frenchTag: 'Sculptural Form',
    category: 'Bracelets',
    image: '/images/cuff.webp',
    glow: 'rgba(244, 190, 224, 0.42)',
    accent: '#F5C4E1',
    metal: 'Hand-Hammered 18k Moonlight Gold',
    stone: 'Flush-Set Amethyst & Diamond Dust',
    carat: '2.1 ct accents',
    origin: 'Milanese Atelier',
    note: 'Forged from a single ribbon of alloy and quenched for a mirror satin skin that warms effortlessly to the wrist.',
    specs: { brilliance: 93, clarity: 94, rarity: 97 },
  },
];

export const PRISM_WORLDS: WorldCard[] = [
  {
    id: 'bridal-light',
    index: '01',
    title: 'Bridal Luminance',
    subtitle: 'Architectural solitaires & silk-set halos',
    pieceCount: '18 Studies',
    image: '/images/vespera-bridal.jpg',
    span: 'lg:col-span-7',
    tag: 'Signature',
    description:
      'Cathedral prongs stripped back to whisper-thin filaments so every diamond appears held solely by tension and light.',
  },
  {
    id: 'high-gemstones',
    index: '02',
    title: 'Chromatic Vault',
    subtitle: 'Rare violet, ice & nocturnal stones',
    pieceCount: '12 Studies',
    image: '/images/vespera-gemstones.jpg',
    span: 'lg:col-span-5',
    tag: 'Limited',
    description:
      'Unheated gemstones selected exclusively under northern twilight for hypnotic pleochroism and internal fire.',
  },
  {
    id: 'sculptural-metals',
    index: '03',
    title: 'Sculpted Ribbon',
    subtitle: 'Fluid cuffs, arches & kinetic links',
    pieceCount: '14 Studies',
    image: '/images/vespera-sculptural.jpg',
    span: 'lg:col-span-4',
    tag: 'Archive',
    description:
      'Molten gold and platinum shaped around the cadence of draped silk rather than rigid geometric templates.',
  },
  {
    id: 'demi-fine',
    index: '04',
    title: 'Éclat Everyday',
    subtitle: 'Weightless sparkle for dawn to dusk',
    pieceCount: '22 Studies',
    image: '/images/vespera-demifine.jpg',
    span: 'lg:col-span-4',
    tag: 'New Season',
    description:
      'Feather-light talismans and stackable luminous bands crafted for quiet daily radiance.',
  },
  {
    id: 'maison-craft',
    index: '05',
    title: 'The High Bench',
    subtitle: 'Where wax, fire & loupe meet',
    pieceCount: 'Atelier Film',
    image: '/images/vespera-atelier.jpg',
    span: 'lg:col-span-4',
    tag: 'Craft',
    description:
      'Over 160 hand-finished hours reside inside a single collar before its mirror polish is sealed inside velvet.',
  },
];

export const LOOKBOOK_FRAMES: LookbookFrame[] = [
  {
    id: 'lb-hand',
    title: 'Grace in Motion',
    caption: 'A quiet study of pavé reflection against cool pearl light.',
    edition: 'PLATE I · PARIS',
    image: '/images/hand.webp',
    aspect: 'aspect-[4/5]',
    offsetClass: 'md:mt-0',
  },
  {
    id: 'lb-eclat',
    title: 'Prism Resonance',
    caption: 'Layered silhouettes calibrated for multi-angle dispersion.',
    edition: 'PLATE II · GENEVA',
    image: '/images/eclat.webp',
    aspect: 'aspect-[4/5]',
    offsetClass: 'md:mt-16',
  },
  {
    id: 'lb-gifting',
    title: 'The Velvet Ritual',
    caption: 'Presentation coffrets draped in pressed lilac satin and silver foil.',
    edition: 'PLATE III · COFFRET',
    image: '/images/gifting.webp',
    aspect: 'aspect-[4/5]',
    offsetClass: 'md:mt-6',
  },
  {
    id: 'lb-vespera-hero',
    title: 'Evening Solitaire',
    caption: 'Where architectural clarity meets hypnotic dusk shadow.',
    edition: 'PLATE IV · NOCTURNE',
    image: '/images/vespera-hero.jpg',
    aspect: 'aspect-[16/10]',
    offsetClass: 'md:col-span-2',
  },
  {
    id: 'lb-atelier',
    title: 'Hands of the Maison',
    caption: 'Hand-engraving, micro-setting, and silk-wheel polishing by master bench jewelers.',
    edition: 'PLATE V · ATELIER',
    image: '/images/atelier.webp',
    aspect: 'aspect-[16/10]',
    offsetClass: 'md:col-span-1',
  },
];

export const MARQUEE_ITEMS = [
  'HAUTE JOAILLERIE',
  'SCULPTED IN SILK & LIGHT',
  'PLACE VENDÔME SPIRIT',
  'D-FLAWLESS DISPERSION',
  'IRIDESCENT PLATINUM',
  'NOCTURNE COLLECTION 2026',
  'HAND-TENSIONED SETTINGS',
  'BESPOKE ATELIER EDITIONS',
];
