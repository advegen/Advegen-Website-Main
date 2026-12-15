export const serviceCards = [
  {
    index: '01',
    name: 'Branding',
    summary:
      'Brand intelligence and audit, brand strategy development, and complete brand transformation.',
    points: [
      'Brand intelligence and audit',
      'Brand strategy development',
      'Complete brand transformation',
    ],
  },
  {
    index: '02',
    name: 'SEO',
    summary:
      'SEO work led by Tooba Sheikh, Team Manager at Advegen. Scope is set on a discovery call and quoted to your budget.',
    points: [
      'Led by Tooba Sheikh',
      'Scope set after discovery',
      'Quote priced to your budget',
    ],
  },
  {
    index: '03',
    name: 'Content',
    summary:
      'Content work with Abdul Hadi, Content Strategist at Advegen on contract. Scope is set on a discovery call and quoted to your budget.',
    points: [
      'With Abdul Hadi, Content Strategist',
      'Scope set after discovery',
      'Quote priced to your budget',
    ],
  },
] as const;

export const onDemand = {
  label: 'On demand',
  heading: 'Extra skills when needed.',
  body: 'UI/UX, graphics and video editing are available on demand. Content Creation is on demand and is not covered as a core service.',
  items: ['UI/UX', 'Graphics', 'Video editing'],
} as const;

export const servicesPage = {
  meta: {
    title: 'Services | Branding, SEO and content | Advegen Pakistan',
    description:
      'Advegen offers branding, SEO and content from Pakistan, working remotely. Branding, SEO and Content are core services. UI/UX, graphics and video are on demand.',
    canonical: '/services/',
  },
  hero: {
    label: 'Services',
    heading: 'What we do.',
    lede: 'Branding, SEO and Content are the three core services. Every engagement starts with a discovery call and a scope priced to your budget.',
  },
  list: {
    label: 'Core services',
    heading: 'Three core services.',
  },
  cta: {
    label: 'Next step',
    heading: 'Tell us what you need.',
    body: 'A discovery call identifies pain points and deliverables first. We then quote a scope priced to your budget.',
    action: { label: 'Start a conversation', href: '/contact/' },
  },
} as const;
