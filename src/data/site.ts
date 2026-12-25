export interface NavItem {
  label: string;
  href: string;
}

export const siteConfig = {
  name: 'Signova Tiles',
  tagline: 'Leading Ceramic Tile Experts',
  description:
    'Architectural porcelain slabs and tactile ceramic surfaces crafted with 25 years of manufacturing mastery in Ceramic City, Gujarat, India.',
  locationShort: 'Ceramic City, Gujarat · India',
  logo: {
    src: '/images/brand/signova-logo.png',
    alt: 'Signova Tiles',
  },
  phones: ['+91 6358097600', '+91 82388 44499'],
  whatsappUrl: 'https://wa.me/916358097600',
  emails: ['info@signovatiles.com', 'pravin@signovatiles.com'],
  address:
    'Ceramic City, Dalpur, Katwad Road, Near Ahmedabad, Ta. Prantij, Dist. Sabarkantha 383120, Gujarat',
  copyright: '© 2026 Signova Tiles. All rights reserved.',
  navItems: [
    { label: 'Home', href: '/' },
    { label: 'About Us', href: '/about' },
    { label: 'Gallery', href: '/gallery' },
    { label: 'Catalogue', href: '/catalogue' },
    { label: 'Tiles Adhesive', href: '/tiles-adhesive' },
    { label: 'Blog', href: '/blog' },
    { label: 'Contact Us', href: '/contact' },
    { label: 'Career', href: '/career' },
  ] satisfies NavItem[],
  visualizerCta: {
    label: 'Try Tile Visualizer',
    href: '/visualizer',
  },
  socials: [
    { label: 'Signova Tiles on Instagram', href: '#instagram', id: 'instagram' as const },
    { label: 'Signova Tiles on X', href: '#x', id: 'x' as const },
    { label: 'Signova Tiles on LinkedIn', href: '#linkedin', id: 'linkedin' as const },
  ],
} as const;
