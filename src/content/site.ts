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
    'Advegen is a creative marketing agency doing branding in Pakistan, working remotely. Branding, SEO and Content, with content creation, creative work, UI/UX, graphics and video editing on demand.',
  url: import.meta.env.SITE_URL || 'https://advegen.vercel.app',
  locale: 'en-GB',
  phone: '+92 316 2821983',
  phoneHref: '+923162821983',
  whatsapp: 'https://wa.me/923162821983',
  linkedin: 'https://www.linkedin.com/company/advegen',
} as const;

export type SideNavIcon =
  | 'home'
  | 'why'
  | 'services'
  | 'brands'
  | 'brandvegen'
  | 'team'
  | 'process'
  | 'who'
  | 'partners'
  | 'analyzer'
  | 'resources'
  | 'contact';

export type SideNavItem = NavItem & {
  icon: SideNavIcon;
  cycle?: readonly [string, string];
};

export type SideNavGroup = {
  label: string;
  items: readonly SideNavItem[];
};

export const sideNavGroups: readonly SideNavGroup[] = [
  {
    label: 'OS',
    items: [
      { label: 'Home', href: '/', icon: 'home' },
      { label: 'What we do', href: '/services/', icon: 'services' },
      { label: 'Team', href: '/team/', icon: 'team' },
      { label: 'Brands', href: '/brands-built-on-strategy/', icon: 'brands' },
      { label: 'Future', href: '/who-we-work-with/', icon: 'who' },
      { label: 'Partners', href: '/partners/', icon: 'partners' },
      { label: 'Contact', href: '/contact/', icon: 'contact' },
    ],
  },
];

export const sideNav: readonly SideNavItem[] = sideNavGroups.flatMap((group) => group.items);

export const secondaryNavGroups: readonly SideNavGroup[] = [
  {
    label: 'Method',
    items: [
      { label: 'Why us', href: '/why-work-with-us/', icon: 'why' },
      { label: 'Process', href: '/process/', icon: 'process' },
      { label: "Who it's for", href: '/who-we-work-with/', icon: 'who' },
    ],
  },
  {
    label: 'Studio',
    items: [
      { label: 'Partners', href: '/partners/', icon: 'partners' },
      { label: 'Resources', href: '/resources/', icon: 'resources' },
    ],
  },
];

export const footerMain: readonly NavItem[] = [
  { label: 'What we do', href: '/services/' },
  { label: 'Brands', href: '/brands-built-on-strategy/' },
  { label: 'Team', href: '/team/' },
  { label: 'Brandvegen', href: '/brandvegen/' },
  { label: 'Brand Analyzer', href: '/brand-analyzer/' },
  { label: 'Contact', href: '/contact/' },
];

export const footerItems: readonly NavItem[] = [
  { label: 'Brand Analyzer', href: '/brand-analyzer/' },
  { label: 'Resources', href: '/resources/' },
  { label: 'Privacy policy', href: '/privacy/' },
  { label: 'Terms of service', href: '/terms/' },
];

export const footerLegal: readonly NavItem[] = [
  { label: 'Privacy policy', href: '/privacy/' },
  { label: 'Terms of service', href: '/terms/' },
];

export const footer = {
  location: 'Pakistan, remote',
  exploreLabel: 'Explore',
  moreLabel: 'More',
  contactLabel: 'Contact',
  socialLabel: 'Social',
  whatsappLabel: 'WhatsApp',
  linkedinLabel: 'LinkedIn',
  liveLabel: 'Live',
  analyzerLabel: 'Brand Analyzer',
} as const;

export const partners = [
  'Arch Design',
  'Ark Media',
  'Abdul Hadi Lakhpatwala',
  'Alfaaz Art',
] as const;

export const team: TeamMember[] = [
  { slug: 'muhammad-ali', name: 'Muhammad Ali', role: 'Founder', listed: true },
  { slug: 'tooba-sheikh', name: 'Tooba Sheikh', role: 'Team Manager & SEO Lead', listed: true },
  { slug: 'abdul-hadi', name: 'Abdul Hadi', role: 'Content Strategist', listed: true },
  { slug: 'syed-imad-alam', name: 'Syed Imad Alam', role: 'Social Media Strategist', listed: true },
  { slug: 'awais-fahad', name: 'Awais Fahad', role: 'Brand Designer', listed: true },
  { slug: 'uzair-ahmad', name: 'Uzair Ahmad', role: 'AI Automation Expert', listed: true },
  { slug: 'kanza', name: 'Kanza', role: 'UI/UX, SEO & Web Developer', listed: true },
  { slug: 'fatima', name: 'Fatima', role: 'UI/UX & Research', listed: true },
];
