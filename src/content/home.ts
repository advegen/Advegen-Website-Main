export const home = {
  meta: {
    title: 'Advegen | Branding agency in Pakistan built on strategy',
    description:
      'Advegen is a creative marketing agency doing branding in Pakistan, working remotely. We break a business down to its pillars and rebuild its image.',
    canonical: '/',
  },
  hero: {
    label: 'Creative marketing agency doing branding',
    heading: 'Branding built on',
    headingAccent: 'strategy.',
    lede: 'Advegen is a creative marketing agency doing branding in Pakistan, working remotely. We break a business down to its pillars and rebuild its image around them.',
    primaryCta: { label: 'Start a conversation', href: '/contact/' },
    secondaryLink: { label: 'See services', href: '/services/' },
    panel: {
      label: 'Five filters',
      caption: 'Every position is tested against all five.',
      items: [
        'Strategy',
        'Memorability',
        'Longevity',
        'Future-oriented',
        'Market-based',
      ],
    },
  },
  problem: {
    label: 'Our approach',
    heading: 'Most brands start with a message.',
    paragraphs: [
      'Most brands start with a message and hope the business catches up. We work the other way.',
      'We break your business down to its pillars, find what is true and durable in it, and rebuild the image around that.',
    ],
    accent: 'Only then do we make the claim.',
    closing: 'By then the claim is not bold. It is backed.',
  },
  services: {
    label: 'What we do',
    heading: 'Three core services.',
    items: [
      {
        index: '01',
        name: 'Branding',
        summary:
          'Brand intelligence and audit, brand strategy development, and complete brand transformation.',
        href: '/services/branding/',
        linkLabel: 'Explore branding',
      },
      {
        index: '02',
        name: 'SEO',
        summary: 'Tooba Sheikh leads the SEO work at Advegen.',
        href: '/services/seo/',
        linkLabel: 'Explore SEO',
      },
      {
        index: '03',
        name: 'Content',
        summary:
          'Content work with Abdul Hadi, Content Strategist at Advegen on contract.',
        href: '/services/content/',
        linkLabel: 'Explore content',
      },
    ],
    onDemand:
      'On demand: UI/UX, graphics and video editing. Content Creation is on demand and not included as a core service.',
  },
} as const;
