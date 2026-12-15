export const fiveFilters = [
  'Strategy',
  'Memorability',
  'Longevity',
  'Future-oriented',
  'Market-based',
] as const;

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
    href: '/services/branding/',
    linkLabel: 'Explore branding',
  },
  {
    index: '02',
    name: 'SEO',
    summary:
      'SEO work led by Tooba Sheikh, Team Manager at Advegen. Scope is set on a discovery call and quoted to your budget.',
    points: ['Led by Tooba Sheikh', 'Scope set after discovery', 'Quote priced to your budget'],
    href: '/services/seo/',
    linkLabel: 'Explore SEO',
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
    href: '/services/content/',
    linkLabel: 'Explore content',
  },
] as const;

export const onDemandLine =
  'On demand: UI/UX, graphics and video editing. Content Creation is on demand and not included as a core service.';

export const onDemand = {
  label: 'On demand',
  heading: 'Extra skills when needed.',
  body: 'UI/UX, graphics and video editing are available on demand. Content Creation is on demand and is not covered as a core service.',
  items: ['UI/UX', 'Graphics', 'Video editing'],
} as const;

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
  {
    question: 'What are the five filters?',
    answer:
      'Strategy, memorability, longevity, future-oriented and market-based. Every position is tested against all five before it moves forward.',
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
    lede: 'Three core services from a creative marketing agency doing branding, based in Pakistan and working remotely. Every engagement starts with a discovery call and a scope priced to your budget.',
  },
  list: {
    label: 'Services',
    heading: 'Choose a service.',
  },
  onDemand,
  process: {
    label: 'How we work',
    heading: 'From discovery to refinement.',
    intro: 'Every service follows the same four stages. Scope, deliverables and budget are agreed before the quote is written.',
  },
  faq: {
    label: 'FAQ',
    heading: 'Questions and answers.',
    items: [
      {
        question: 'Which services are core?',
        answer:
          'Branding, SEO and Content are the three core services. On-demand work covers UI/UX, graphics and video editing.',
      },
      {
        question: 'Is Content Creation included?',
        answer:
          'Content Creation is on demand and is not covered as a core service. It sits outside the core Content service.',
      },
      {
        question: 'How is scope set?',
        answer:
          'A discovery call identifies pain points and deliverables first. We then quote a scope priced to your budget.',
      },
      {
        question: 'Where does Advegen work?',
        answer: 'Advegen is based in Pakistan and works remotely.',
      },
    ],
  },
  cta: {
    label: 'Next step',
    heading: 'Tell us what you need.',
    body: 'A discovery call identifies pain points and deliverables first. We then quote a scope priced to your budget.',
    action: { label: 'Start a conversation', href: '/contact/' },
  },
} as const;

export type ServiceDetailRecord = {
  meta: { title: string; description: string; canonical: string };
  hero: { label: string; heading: string; lede: string };
  glance: { label: string; items: { label: string; value: string }[] };
  problem: { label: string; heading: string; paragraphs: string[] };
  approach: {
    label: string;
    heading: string;
    paragraphs: string[];
    filtersLabel: string;
    filters: readonly string[];
  };
  receives: {
    label: string;
    heading: string;
    intro: string;
    items: { title: string; text: string }[];
    notice?: string;
  };
  lead: {
    label: string;
    heading: string;
    body: string;
    link: { label: string; href: string };
  };
  process: { label: string; heading: string; intro: string };
  related: { label: string; heading: string; body: string };
  faq: { label: string; heading: string; items: { question: string; answer: string }[] };
  cta: {
    label: string;
    heading: string;
    body: string;
    action: { label: string; href: string };
  };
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
      heading: 'Branding services built on strategy.',
      lede: 'Brand intelligence and audit, brand strategy development, and complete brand transformation. Each engagement is scoped on a discovery call and quoted to your budget.',
    },
    glance: {
      label: 'At a glance',
      items: [
        { label: 'Core service', value: 'Branding' },
        { label: 'Engagements', value: 'Audit, strategy and transformation' },
        { label: 'Lead', value: 'Muhammad Ali, Founder' },
        { label: 'Scope', value: 'Set on a discovery call' },
      ],
    },
    problem: {
      label: 'Problem',
      heading: 'A message without a foundation.',
      paragraphs: [
        'A brand that starts with a message before the business is understood has nothing solid to stand on. Without an audit of the business, the market and the evidence, a claim is only a hope.',
        'That is why we look at the business before we look at the image. The work starts with what is true and durable, not with a slogan.',
      ],
    },
    approach: {
      label: 'Approach',
      heading: 'The Pillar Doctrine.',
      paragraphs: [
        'Most brands start with a message and hope the business catches up. We work the other way.',
        'We break your business down to its pillars, find what is true and durable in it, and rebuild the image around that. The claim comes only when the work can carry it.',
      ],
      filtersLabel: 'Five filters',
      filters: fiveFilters,
    },
    receives: {
      label: 'What you receive',
      heading: 'Scope, set after discovery.',
      intro:
        'Branding engagements cover three forms of work. The right one is agreed on the discovery call, then quoted in writing.',
      items: [
        {
          title: 'Brand intelligence and audit',
          text: 'A close look at the business, the market and the evidence before any direction is set. This is the starting point for every branding engagement.',
        },
        {
          title: 'Brand strategy development',
          text: 'A strategy built on the pillars of the business and tested against the five filters. It sets the position before the image is rebuilt.',
        },
        {
          title: 'Complete brand transformation',
          text: 'A full rebuild of the image around the business. The claim is made only when the work can carry it.',
        },
      ],
    },
    lead: {
      label: 'Lead',
      heading: 'Led by Muhammad Ali.',
      body: 'Muhammad Ali is Founder of Advegen and leads the agency and its branding work. The work follows the Pillar Doctrine and the five filters.',
      link: { label: 'View profile', href: '/meet-advegen/muhammad-ali/' },
    },
    process: {
      label: 'Process',
      heading: 'Discovery to refinement.',
      intro: 'Four stages move the work from first conversation to refinement. Each stage builds on the one before it.',
    },
    related: {
      label: 'Related work',
      heading: 'Work with cleared rights.',
      body: 'Related projects appear when publication permission is confirmed. No client names, logos or results are shown before then.',
    },
    faq: {
      label: 'FAQ',
      heading: 'Questions and answers.',
      items: [
        {
          question: 'What branding engagements does Advegen offer?',
          answer:
            'Brand intelligence and audit, brand strategy development, and complete brand transformation. The right engagement is agreed on a discovery call.',
        },
        ...sharedFaq,
        {
          question: 'How do I start a branding project?',
          answer:
            'Use the contact page, WhatsApp or LinkedIn. We arrange a discovery call to identify pain points and deliverables first.',
        },
      ],
    },
    cta: {
      label: 'Next step',
      heading: 'Tell us about the business.',
      body: 'A discovery call identifies pain points and deliverables first. We then quote a scope priced to your budget.',
      action: { label: 'Start a conversation', href: '/contact/' },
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
      heading: 'SEO services built on strategy.',
      lede: 'SEO work led by Tooba Sheikh, who leads SEO at Advegen. Scope is set on a discovery call around pain points, deliverables and budget.',
    },
    glance: {
      label: 'At a glance',
      items: [
        { label: 'Core service', value: 'SEO' },
        { label: 'Lead', value: 'Tooba Sheikh, Team Manager' },
        { label: 'Scope', value: 'Set on a discovery call' },
        { label: 'Quote', value: 'Priced to your budget' },
      ],
    },
    problem: {
      label: 'Problem',
      heading: 'Search work without a foundation.',
      paragraphs: [
        'Search work without a clear view of the business starts in the wrong place. A list of keywords is not a position.',
        'The business, the market and the evidence come first. The scope is then built around the pain points and deliverables you name on the discovery call.',
      ],
    },
    approach: {
      label: 'Approach',
      heading: 'The Pillar Doctrine.',
      paragraphs: [
        'Most brands start with a message and hope the business catches up. We work the other way.',
        'We break your business down to its pillars, find what is true and durable in it, and rebuild the image around that. The claim comes only when the work can carry it.',
      ],
      filtersLabel: 'Five filters',
      filters: fiveFilters,
    },
    receives: {
      label: 'What you receive',
      heading: 'Scope, set after discovery.',
      intro:
        'SEO work is led by Tooba Sheikh and scoped around your pain points and deliverables. The quote is written after the discovery call.',
      items: [
        {
          title: 'Led by Tooba Sheikh',
          text: 'Tooba Sheikh is Team Manager at Advegen and leads the SEO work. The SEO service sits within the three core services at Advegen.',
        },
        {
          title: 'Scope set after discovery',
          text: 'A discovery call identifies pain points and deliverables first. The scope is then written around that conversation.',
        },
        {
          title: 'Quote priced to budget',
          text: 'The scope is quoted in writing and priced to your budget. Fixed packages are not published on the site.',
        },
      ],
    },
    lead: {
      label: 'Lead',
      heading: 'Led by Tooba Sheikh.',
      body: 'Tooba Sheikh is Team Manager at Advegen and leads the SEO work. Her profile sets out her role and how to connect.',
      link: { label: 'View profile', href: '/meet-advegen/tooba-sheikh/' },
    },
    process: {
      label: 'Process',
      heading: 'Discovery to refinement.',
      intro: 'Four stages move the work from first conversation to refinement. Each stage builds on the one before it.',
    },
    related: {
      label: 'Related work',
      heading: 'Work with cleared rights.',
      body: 'Related projects appear when publication permission is confirmed. No client names, logos or results are shown before then.',
    },
    faq: {
      label: 'FAQ',
      heading: 'Questions and answers.',
      items: [
        {
          question: 'Who leads SEO at Advegen?',
          answer:
            'Tooba Sheikh is Team Manager at Advegen and leads the SEO work. She is part of the core team listed on Meet Advegen.',
        },
        ...sharedFaq,
        {
          question: 'How do I start an SEO project?',
          answer:
            'Use the contact page, WhatsApp or LinkedIn. We arrange a discovery call to identify pain points and deliverables first.',
        },
      ],
    },
    cta: {
      label: 'Next step',
      heading: 'Tell us about the business.',
      body: 'A discovery call identifies pain points and deliverables first. We then quote a scope priced to your budget.',
      action: { label: 'Start a conversation', href: '/contact/' },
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
      heading: 'Content services built on strategy.',
      lede: 'Content work with Abdul Hadi, Content Strategist at Advegen on contract. Scope is set on a discovery call around pain points, deliverables and budget.',
    },
    glance: {
      label: 'At a glance',
      items: [
        { label: 'Core service', value: 'Content' },
        { label: 'Lead', value: 'Abdul Hadi, Content Strategist' },
        { label: 'Scope', value: 'Set on a discovery call' },
        { label: 'Quote', value: 'Priced to your budget' },
      ],
    },
    problem: {
      label: 'Problem',
      heading: 'Content without a foundation.',
      paragraphs: [
        'Content written before the business is understood rarely carries weight. The subject comes from the business, and the words come after the evidence.',
        'The Pillar Doctrine sets the order: break the business down first, then shape the message around what is true and durable.',
      ],
    },
    approach: {
      label: 'Approach',
      heading: 'The Pillar Doctrine.',
      paragraphs: [
        'Most brands start with a message and hope the business catches up. We work the other way.',
        'We break your business down to its pillars, find what is true and durable in it, and rebuild the image around that. The claim comes only when the work can carry it.',
      ],
      filtersLabel: 'Five filters',
      filters: fiveFilters,
    },
    receives: {
      label: 'What you receive',
      heading: 'Scope, set after discovery.',
      intro:
        'Content work is carried out with Abdul Hadi, Content Strategist at Advegen on contract. The scope is defined around your pain points, deliverables and budget.',
      items: [
        {
          title: 'With Abdul Hadi',
          text: 'Abdul Hadi is Content Strategist at Advegen on contract. He built the Brandvegen education programme with the Advegen team.',
        },
        {
          title: 'Scope set after discovery',
          text: 'A discovery call identifies pain points and deliverables first. The scope is then written around that conversation.',
        },
        {
          title: 'Quote priced to budget',
          text: 'The scope is quoted in writing and priced to your budget. Fixed packages are not published on the site.',
        },
      ],
      notice: 'Content Creation is on demand and is not covered as a core service.',
    },
    lead: {
      label: 'Lead',
      heading: 'With Abdul Hadi.',
      body: 'Abdul Hadi is Content Strategist at Advegen on contract and built Brandvegen with the Advegen team. His profile sets out his role and how to connect.',
      link: { label: 'View profile', href: '/meet-advegen/abdul-hadi/' },
    },
    process: {
      label: 'Process',
      heading: 'Discovery to refinement.',
      intro: 'Four stages move the work from first conversation to refinement. Each stage builds on the one before it.',
    },
    related: {
      label: 'Related work',
      heading: 'Work with cleared rights.',
      body: 'Related projects appear when publication permission is confirmed. No client names, logos or results are shown before then.',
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
        {
          question: 'Is Content Creation covered?',
          answer:
            'Content Creation is on demand and is not covered as a core service. The core services remain Branding, SEO and Content.',
        },
        ...sharedFaq,
        {
          question: 'How do I start a content project?',
          answer:
            'Use the contact page, WhatsApp or LinkedIn. We arrange a discovery call to identify pain points and deliverables first.',
        },
      ],
    },
    cta: {
      label: 'Next step',
      heading: 'Tell us about the business.',
      body: 'A discovery call identifies pain points and deliverables first. We then quote a scope priced to your budget.',
      action: { label: 'Start a conversation', href: '/contact/' },
    },
  },
};
