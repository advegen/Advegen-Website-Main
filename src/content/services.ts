export const serviceCards = [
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
] as const;

export const onDemandLine =
  'On demand: UI/UX, graphics and video editing. Content Creation is on demand and not included as a core service.';

const pillarParagraphs = [
  'Most brands start with a message and hope the business catches up. We work the other way.',
  'We break your business down to its pillars, find what is true and durable in it, and rebuild the image around that. Only then do we make the claim. By then the claim is not bold. It is backed.',
];

const sharedFaq = [
  {
    question: 'How is a project priced?',
    answer:
      'A discovery call identifies pain points and deliverables first. We then quote a scope priced to your budget. Fixed packages are not published on the site.',
  },
  {
    question: 'What is the process?',
    answer:
      'Discovery, Strategy, Execution and Refinement. Each stage builds on the one before it.',
  },
];

export const servicesOverview = {
  meta: {
    title: 'Branding, SEO and content services | Advegen Pakistan',
    description:
      'Advegen offers three core services in Pakistan, working remotely: Branding, SEO and Content. On demand work covers UI/UX, graphics and video editing.',
    canonical: '/services/',
  },
  hero: {
    label: 'Services',
    heading: 'Branding, SEO and content.',
    lede: 'Three core services from a creative marketing agency doing branding, based in Pakistan and working remotely.',
  },
  list: {
    label: 'Services',
    heading: 'Choose a service.',
  },
  onDemand: onDemandLine,
} as const;

export type ServiceDetailRecord = {
  meta: { title: string; description: string; canonical: string };
  hero: { label: string; heading: string; lede: string };
  problem: { label: string; heading: string; paragraphs: string[] };
  approach: { label: string; heading: string; paragraphs: string[] };
  receives: { label: string; heading: string; paragraphs: string[] };
  related: { label: string; heading: string; body: string };
  faq: { label: string; heading: string; items: { question: string; answer: string }[] };
};

export const serviceDetails: Record<'branding' | 'seo' | 'content', ServiceDetailRecord> = {
  branding: {
    meta: {
      title: 'Branding services in Pakistan | Advegen branding agency',
      description:
        'Branding services from Advegen in Pakistan, working remotely. Engagements cover brand intelligence and audit, brand strategy and complete brand transformation.',
      canonical: '/services/branding/',
    },
    hero: {
      label: 'Service',
      heading: 'Branding.',
      lede: 'Brand intelligence and audit, brand strategy development, and complete brand transformation.',
    },
    problem: {
      label: 'Problem',
      heading: 'A message without a foundation.',
      paragraphs: [
        'A brand that starts with a message before the business is understood has nothing solid to stand on.',
        'Without an audit of the business, the market and the evidence, a claim is only a hope.',
      ],
    },
    approach: {
      label: 'Approach',
      heading: 'The Pillar Doctrine.',
      paragraphs: pillarParagraphs,
    },
    receives: {
      label: 'What you receive',
      heading: 'Scope, set after discovery.',
      paragraphs: [
        'Branding engagements cover brand intelligence and audit, brand strategy development, or complete brand transformation.',
        'The engagement is scoped on a discovery call around your pain points, deliverables and budget, then quoted in writing.',
      ],
    },
    related: {
      label: 'Related work',
      heading: 'Work with cleared rights.',
      body: 'Related projects appear when publication permission is confirmed.',
    },
    faq: {
      label: 'FAQ',
      heading: 'Questions and answers.',
      items: [
        {
          question: 'What branding engagements does Advegen offer?',
          answer:
            'Brand intelligence and audit, brand strategy development, and complete brand transformation.',
        },
        ...sharedFaq,
        {
          question: 'How do I start a branding project?',
          answer:
            'Use the contact page, WhatsApp or LinkedIn. We arrange a discovery call to identify pain points and deliverables first.',
        },
      ],
    },
  },
  seo: {
    meta: {
      title: 'SEO services in Pakistan | Advegen creative agency',
      description:
        'SEO services from Advegen, led by Tooba Sheikh, who leads SEO at the agency. Scope is set on a discovery call around pain points, deliverables and budget.',
      canonical: '/services/seo/',
    },
    hero: {
      label: 'Service',
      heading: 'SEO.',
      lede: 'SEO work led by Tooba Sheikh, who leads SEO at Advegen.',
    },
    problem: {
      label: 'Problem',
      heading: 'Search work without a foundation.',
      paragraphs: [
        'Search work without a clear view of the business starts in the wrong place.',
        'A list of keywords is not a position. The business, the market and the evidence come first.',
      ],
    },
    approach: {
      label: 'Approach',
      heading: 'The Pillar Doctrine.',
      paragraphs: pillarParagraphs,
    },
    receives: {
      label: 'What you receive',
      heading: 'Scope, set after discovery.',
      paragraphs: [
        'SEO work is led by Tooba Sheikh, who leads SEO at Advegen.',
        'The scope is defined on a discovery call around your pain points, deliverables and budget, then quoted in writing.',
      ],
    },
    related: {
      label: 'Related work',
      heading: 'Work with cleared rights.',
      body: 'Related projects appear when publication permission is confirmed.',
    },
    faq: {
      label: 'FAQ',
      heading: 'Questions and answers.',
      items: [
        {
          question: 'Who leads SEO at Advegen?',
          answer: 'Tooba Sheikh is Team Manager at Advegen and leads the SEO work.',
        },
        ...sharedFaq,
        {
          question: 'How do I start an SEO project?',
          answer:
            'Use the contact page, WhatsApp or LinkedIn. We arrange a discovery call to identify pain points and deliverables first.',
        },
      ],
    },
  },
  content: {
    meta: {
      title: 'Content services in Pakistan | Advegen content strategist',
      description:
        'Content services from Advegen with Abdul Hadi, Content Strategist on contract. Scope is set on a discovery call around pain points, deliverables and budget.',
      canonical: '/services/content/',
    },
    hero: {
      label: 'Service',
      heading: 'Content.',
      lede: 'Content work with Abdul Hadi, Content Strategist at Advegen on contract.',
    },
    problem: {
      label: 'Problem',
      heading: 'Content without a foundation.',
      paragraphs: [
        'Content written before the business is understood rarely carries weight.',
        'The subject comes from the business. The words come after the evidence.',
      ],
    },
    approach: {
      label: 'Approach',
      heading: 'The Pillar Doctrine.',
      paragraphs: pillarParagraphs,
    },
    receives: {
      label: 'What you receive',
      heading: 'Scope, set after discovery.',
      paragraphs: [
        'Content work is carried out with Abdul Hadi, Content Strategist at Advegen on contract.',
        'The scope is defined on a discovery call around your pain points, deliverables and budget, then quoted in writing.',
      ],
    },
    related: {
      label: 'Related work',
      heading: 'Work with cleared rights.',
      body: 'Related projects appear when publication permission is confirmed.',
    },
    faq: {
      label: 'FAQ',
      heading: 'Questions and answers.',
      items: [
        {
          question: 'Who handles content at Advegen?',
          answer:
            'Abdul Hadi is Content Strategist at Advegen on contract and built the Brandvegen education programme with the Advegen team.',
        },
        ...sharedFaq,
        {
          question: 'How do I start a content project?',
          answer:
            'Use the contact page, WhatsApp or LinkedIn. We arrange a discovery call to identify pain points and deliverables first.',
        },
      ],
    },
  },
};
