import type { BlogPostPreview, CatalogueItem, TileCollection } from '@/lib/schemas/content';

export const homeHeroData = {
  badge: 'Ceramic City, Gujarat · Since 2001',
  headline: 'Leading Ceramic Tile Experts',
  description:
    'Architectural porcelain slabs and tactile ceramic surfaces crafted with 25 years of manufacturing mastery for visionary homes, hotels, and commercial landmarks.',
  primaryCta: {
    label: 'Explore Collections',
    href: '/gallery',
  },
  secondaryCta: {
    label: 'Download Catalogue',
    href: '/catalogue',
  },
  heroImage: {
    src: '/images/home/hero-interior.jpg',
    alt: 'Luxury minimalist architectural living room featuring large-format Signova porcelain floor tiles',
  },
  medallionImage: {
    src: '/images/tiles/marque-carving.jpg',
    alt: 'Close-up of Marque Carving tactile porcelain surface',
  },
  specPill: {
    dimensions: '600×1200 MM',
    material: 'Rectified Porcelain',
  },
} as const;

export const homeStatsData = [
  { value: '25+', label: 'Years of Ceramic Mastery' },
  { value: '450+', label: 'Curated Tile Designs' },
  { value: '350+', label: 'Authorized Dealers' },
  { value: '18+', label: 'Export Countries' },
] as const;

export const homeAboutData = {
  eyebrow: 'About Signova',
  headline: '25 Years of Craftsmanship Inspired by Nature',
  description:
    'Headquartered in Gujarat’s Ceramic City, Signova Tiles unites creative design with precision kiln engineering. From serene residential interiors to high-traffic commercial lobbies, every tile is built for lasting beauty.',
  ctaLabel: 'Discover Our Story',
  ctaHref: '/about',
  image: {
    src: '/images/home/about-craft.jpg',
    alt: 'Curated Signova ceramic and porcelain tile slabs in natural studio light',
  },
} as const;

export const homeCollectionsData: TileCollection[] = [
  {
    id: 'marque-carving',
    name: 'Marque Carving',
    description: 'Sunken mineral veining with tactile carved relief',
    image: '/images/tiles/marque-carving.jpg',
    alt: 'Marque Carving porcelain tile with subtle veined stone relief',
    shape: 'angle',
    featured: true,
    href: '/gallery',
  },
  {
    id: 'rock-matt',
    name: 'Rock Matt',
    description: 'Zero-glare architectural stone',
    image: '/images/tiles/rock-matt.jpg',
    alt: 'Rock Matt dark slate-charcoal ceramic tile',
    shape: 'leaf',
    featured: false,
    href: '/gallery',
  },
  {
    id: 'silk-smooth',
    name: 'Silk Smooth',
    description: 'Soft satin mineral sheen',
    image: '/images/tiles/silk-smooth.jpg',
    alt: 'Silk Smooth warm alabaster porcelain tile',
    shape: 'arch',
    featured: false,
    href: '/gallery',
  },
  {
    id: 'wood',
    name: 'Wood',
    description: 'Warm timber-grain planks',
    image: '/images/tiles/wood.jpg',
    alt: 'Wood-look porcelain plank tiles in natural oak grain',
    shape: 'circle',
    featured: false,
    href: '/gallery',
  },
  {
    id: 'continuity',
    name: 'Continuity',
    description: 'Seamless indoor-outdoor flow',
    image: '/images/tiles/continuity.jpg',
    alt: 'Continuity seamless indoor-to-outdoor concrete-look porcelain tiles',
    shape: 'leaf',
    featured: false,
    href: '/gallery',
  },
  {
    id: 'high-gloss',
    name: 'High Gloss',
    description: 'Luminous mirror-polished slabs',
    image: '/images/tiles/high-gloss.jpg',
    alt: 'High Gloss polished Calacatta marble-look porcelain tiles',
    shape: 'arch',
    featured: false,
    href: '/gallery',
  },
  {
    id: 'mountain',
    name: 'Mountain',
    description: 'Heavy-duty exterior stone relief',
    image: '/images/tiles/mountain.jpg',
    alt: 'Mountain rugged textured quartzite porcelain tile',
    shape: 'angle',
    featured: false,
    href: '/gallery',
  },
];

export const homeWhySignovaData = {
  eyebrow: 'Why Signova',
  headline: 'Design Beyond Limits, Quality Beyond Expectations',
  pillars: [
    {
      id: 'stepwise',
      icon: 'droplets' as const,
      title: 'StepWise Non-Slip',
      description:
        'Engineered micro-traction glaze delivers superior wet and dry slip resistance while preserving a smooth, cleanable surface.',
    },
    {
      id: 'digital-print',
      icon: 'factory' as const,
      title: 'Digital Scanning & Print',
      description:
        'High-definition digital scanning and multi-channel ceramic printing capture authentic stone veining and natural wood depth.',
    },
    {
      id: 'design-expertise',
      icon: 'compass' as const,
      title: 'Design Expertise',
      description:
        'Our surface specialists advise architects and homeowners on color, format, and texture harmonization for every project.',
    },
    {
      id: 'quality-reliability',
      icon: 'badge-check' as const,
      title: 'Quality & Reliability',
      description:
        '25 years of strict kiln calibration, dimensional accuracy, and dependable pan-India and export fulfillment.',
    },
  ],
} as const;

export const homeVisualizerData = {
  eyebrow: 'Interactive 3D Room Studio',
  headline: 'See Signova Surfaces in Your Room',
  description:
    'Switch floor and wall tiles in real time across living rooms, kitchens, baths, and outdoor patios before you place an order.',
  ctaLabel: 'Open 3D Tile Visualizer',
  ctaHref: '/visualizer',
  image: {
    src: '/images/home/visualizer-room.jpg',
    alt: '3D room preview showing changeable Signova floor tiles',
  },
} as const;

export const homeTrustedPartners = [
  { name: 'AARAV INFRA', variant: 'headline' as const },
  { name: 'STUDIO VASTU', variant: 'body-widest' as const },
  { name: 'Saffron Hotels', variant: 'headline-tight' as const },
  { name: 'KSHITIJ BUILD', variant: 'body-wider' as const },
  { name: 'Atelier Narmada', variant: 'headline-tight' as const },
  { name: 'GULF STONE CO.', variant: 'body-widest' as const },
] as const;

export const homeCataloguesData: CatalogueItem[] = [
  {
    id: 'parking-600x600',
    specTag: '600×600 MM · 12 MM',
    title: '600×600 Parking Tiles',
    description: 'High-load outdoor and driveway tiles engineered for heavy vehicular traffic.',
    sizeLabel: 'Download PDF (14 MB)',
    href: '/catalogue',
  },
  {
    id: 'glossy-600x1200',
    specTag: '600×1200 MM · GLOSSY',
    title: '600×1200 Glossy',
    description: 'Mirror-finish glazed vitrified slabs featuring marble and onyx surfaces.',
    sizeLabel: 'Download PDF (22 MB)',
    href: '/catalogue',
  },
  {
    id: 'marco-600x1200',
    specTag: '600×1200 MM · MARCO',
    title: 'Marco 600×1200',
    description: 'Signature designer edition combining stone realism and bookmatch layouts.',
    sizeLabel: 'Download PDF (19 MB)',
    href: '/catalogue',
  },
  {
    id: 'matt-carving-600x1200',
    specTag: '600×1200 MM · MATT',
    title: '600×1200 Matt & Carving',
    description: 'Tactile carved veining and zero-glare StepWise matt architectural surfaces.',
    sizeLabel: 'Download PDF (24 MB)',
    href: '/catalogue',
  },
];

export const homeAdhesiveData = {
  eyebrow: 'Installation Systems',
  headline: 'Signova Polymer-Modified Tiles Adhesive',
  description:
    'Formulated for low-porosity 600×1200 mm vitrified slabs, exterior stone cladding, and commercial floors—ensuring zero hollowness and lasting structural bond strength.',
  ctaLabel: 'Explore Tiles Adhesive',
  ctaHref: '/tiles-adhesive',
  image: {
    src: '/images/home/adhesive-mortar.jpg',
    alt: 'Polymer-modified Signova tile adhesive mortar applied with a notched trowel',
  },
} as const;

export const homeBlogPostsData: BlogPostPreview[] = [
  {
    id: 'choosing-best-ceramic-tiles',
    category: 'Design Guide',
    date: 'Sep 20, 2024',
    title: 'A Complete Guide To Choosing The Best Ceramic Tiles',
    image: '/images/home/blog-choosing-tiles.jpg',
    alt: 'Architectural ceramic tile swatches on a drafting table',
    shape: 'leaf',
    href: '/blog',
  },
  {
    id: 'stepwise-non-slip-glaze',
    category: 'Technology',
    date: 'Nov 12, 2025',
    title: 'Inside StepWise Non-Slip Glaze Technology',
    image: '/images/home/blog-stepwise.jpg',
    alt: 'Anti-slip matte outdoor ceramic tiles with water droplets',
    shape: 'arch',
    href: '/blog',
  },
  {
    id: 'specifying-600x1200-slabs',
    category: 'Architecture',
    date: 'Jan 08, 2026',
    title: 'Specifying 600×1200 Slabs for Minimalist Spaces',
    image: '/images/tiles/continuity.jpg',
    alt: 'Large-format 600x1200 porcelain floor slabs in a modern residence',
    shape: 'leaf',
    href: '/blog',
  },
];

export const homeTradeCtaData = {
  eyebrow: 'Trade & Distribution',
  headline: 'Become an Authorized Signova Dealer or Distributor',
  description:
    'Join our network of 350+ dealers and export partners. Get showroom display kits, priority dispatch from Gujarat, and architectural specification support.',
  ctaLabel: 'Open Dealer Enquiry',
  ctaHref: '/contact',
} as const;
