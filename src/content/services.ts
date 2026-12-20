export const serviceCards = [
  {
    index: '01',
    slug: 'branding',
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
    slug: 'seo',
    name: 'SEO',
    summary:
      'SEO work led by the Advegen team. Scope is set on a discovery call and quoted to your budget.',
    points: [
      'Technical and on-page audit',
      'Keyword and search intent strategy',
      'Ongoing optimisation and reporting',
    ],
  },
  {
    index: '03',
    slug: 'content',
    name: 'Content',
    summary:
      'Content work led by the Advegen team. Scope is set on a discovery call and quoted to your budget.',
    points: [
      'Brand voice and messaging direction',
      'Editorial calendar and campaign copy',
      'Conversion-focused web and social content',
    ],
  },
] as const;

export const onDemand = {
  label: 'On demand',
  heading: 'Content creation and creative work on demand.',
  body: 'We also do content creation and creative work on demand, alongside UI/UX, graphics and video editing. Scope is set on a discovery call and quoted to your budget.',
  items: ['Content creation', 'Creative work', 'UI/UX', 'Graphics', 'Video editing'],
  quote: {
    text: 'It is not enough to be busy; so are the ants. The question is: what are we busy about?',
    author: 'Henry David Thoreau',
  },
} as const;

export const servicesPage = {
  meta: {
    title: 'Services | Branding, SEO and content | Advegen Pakistan',
    description:
      'Advegen offers branding, SEO and content remotely from Pakistan. Core services are Branding, SEO and Content, with content creation and creative work on demand.',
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
