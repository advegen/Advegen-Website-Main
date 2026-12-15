export type NavItem = {
  label: string;
  href: string;
};

export type TeamMember = {
  slug: string;
  name: string;
  role: string;
  listed: boolean;
};

export const site = {
  name: 'Advegen',
  tagline: 'Branding built on strategy.',
  description:
    'Advegen is a creative marketing agency doing branding. We break a business down to its pillars and rebuild its image around them.',
  url: 'https://advegen.com',
  locale: 'en-GB',
  phone: '+92 316 2821983',
  phoneHref: '+923162821983',
  whatsapp: 'https://wa.me/923162821983',
  linkedin: 'https://www.linkedin.com/company/advegen',
} as const;

export const primaryNav: NavItem[] = [
  { label: 'Services', href: '/services/' },
  { label: 'Work', href: '/work/' },
  { label: 'Brandvegen', href: '/brandvegen/' },
  { label: 'Meet Advegen', href: '/meet-advegen/' },
  { label: 'Contact', href: '/contact/' },
];

export type SideNavIcon = 'services' | 'work' | 'brandvegen' | 'team' | 'contact';

export type SideNavItem = NavItem & { icon: SideNavIcon };

export const sideNav: SideNavItem[] = [
  { label: 'Services', href: '/services/', icon: 'services' },
  { label: 'Work', href: '/work/', icon: 'work' },
  { label: 'Brandvegen', href: '/brandvegen/', icon: 'brandvegen' },
  { label: 'Meet Advegen', href: '/meet-advegen/', icon: 'team' },
  { label: 'Contact', href: '/contact/', icon: 'contact' },
];

export const footerLegal: NavItem[] = [
  { label: 'Privacy', href: '/privacy/' },
  { label: 'Terms', href: '/terms/' },
];

export const footer = {
  tagline: site.tagline,
  statement: site.description,
  location: 'Pakistan, remote',
  exploreLabel: 'Explore',
  contactLabel: 'Contact',
  socialLabel: 'Social',
  whatsappLabel: 'WhatsApp',
  linkedinLabel: 'LinkedIn',
} as const;

export const team: TeamMember[] = [
  { slug: 'muhammad-ali', name: 'Muhammad Ali', role: 'Founder', listed: true },
  {
    slug: 'tooba-sheikh',
    name: 'Tooba Sheikh',
    role: 'Team Manager, leads SEO',
    listed: true,
  },
  {
    slug: 'abdul-hadi',
    name: 'Abdul Hadi',
    role: 'Content Strategist, contract',
    listed: true,
  },
];
