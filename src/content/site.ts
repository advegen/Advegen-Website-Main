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
    'Advegen is a creative marketing agency doing branding in Pakistan, working remotely. Branding, SEO and Content, with UI/UX, graphics and video editing on demand.',
  url: 'https://advegen.com',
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
    label: 'Workspace',
    items: [
      { label: 'Home', href: '/', icon: 'home' },
      { label: 'Why us', href: '/why-work-with-us/', icon: 'why' },
      {
        label: 'Services',
        href: '/services/',
        icon: 'services',
        cycle: ['Services', 'What we do'],
      },
      { label: 'Brands', href: '/brands-built-on-strategy/', icon: 'brands' },
      { label: 'Team', href: '/team/', icon: 'team' },
      { label: 'Brandvegen', href: '/brandvegen/', icon: 'brandvegen' },
    ],
  },
  {
    label: 'Method',
    items: [
      { label: 'Process', href: '/process/', icon: 'process' },
      { label: "Who it's for", href: '/who-we-work-with/', icon: 'who' },
      { label: 'Partners', href: '/partners/', icon: 'partners' },
    ],
  },
  {
    label: 'Tools',
    items: [
      { label: 'Brand Analyzer', href: '/brand-analyzer/', icon: 'analyzer' },
      { label: 'Resources', href: '/resources/', icon: 'resources' },
    ],
  },
  {
    label: 'Contact',
    items: [{ label: 'Contact', href: '/contact/', icon: 'contact' }],
  },
];

export const sideNav: readonly SideNavItem[] = sideNavGroups.flatMap((group) => group.items);

export const footerMain: readonly NavItem[] = [
  { label: 'Why us', href: '/why-work-with-us/' },
  { label: 'What we do', href: '/services/' },
  { label: 'Brands', href: '/brands-built-on-strategy/' },
  { label: 'Team', href: '/team/' },
  { label: 'Brandvegen', href: '/brandvegen/' },
  { label: 'Process', href: '/process/' },
  { label: "Who it's for", href: '/who-we-work-with/' },
  { label: 'Partners', href: '/partners/' },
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
