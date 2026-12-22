import { processSteps } from './process';

export const ongoingProjects = [
  'Emplowise',
  'Leapskills',
  'Cortex AI',
  'Alfaaz Art',
  'D I S C R E E T',
  'The Creative Nexus',
  'Elite',
] as const;

export const home = {
  meta: {
    title: 'Advegen | Branding agency built on strategy in Pakistan',
    description:
      'Advegen is a creative marketing agency doing branding in Pakistan, working remotely. Check your brand, see what we do and start a conversation.',
    canonical: '/',
  },
  landing: {
    splashLabel: 'Advegen',
    header: {
      cta: { label: 'Get in Touch', href: '/contact/' },
    },
    hero: {
      titlePre: 'Where',
      titleHighlight: 'strategy meets creativity',
      titlePost: 'to build brands that grow',
      lede: 'We turn complex market insights into clear, unforgettable brand systems.',
      railLabel: 'How we work',
      rail: [
        { index: '01', label: 'Discovery first' },
        { index: '02', label: 'Scope to budget' },
        { index: '03', label: 'Branding, SEO and content' },
      ],
    },
    strip: {
      label: 'Five brand filters',
      items: [
        { index: '01', name: 'Strategy', tone: 'royal' },
        { index: '02', name: 'Memorability', tone: 'saffron' },
        { index: '03', name: 'Longevity', tone: 'violet' },
        { index: '04', name: 'Future-oriented', tone: 'soft' },
        { index: '05', name: 'Market-based', tone: 'ink' },
      ],
    },
    manifesto: {
      label: 'Manifesto',
      segments: [
        { text: "We don't just build brands, we ", highlight: false },
        { text: 'build the thinking behind them.', highlight: true },
        {
          text: ' From strategy and positioning to identity and experience, every detail has a purpose. We turn business insights into bold ideas that make brands stand out and stay memorable. Because ',
          highlight: false,
        },
        { text: "great branding isn't just about looking good.", highlight: true },
        { text: " It's about making people look twice.", highlight: false },
      ],
    },
    offers: {
      pre: 'What we',
      highlight: 'offer',
      lede: 'Behind every great brand is a strategy worth believing in. Here is how we bring yours to life.',
      linkLabel: 'Learn more',
    },
    works: {
      pre: 'Selected',
      highlight: 'works',
      tileLabel: 'Project status',
      cta: 'View brands',
    },
    process: {
      pre: 'Our',
      highlight: 'process',
    },
    testimonials: {
      pre: 'What our',
      highlight: 'clients say',
      empty: 'Results are shared only when confirmed.',
    },
    faq: {
      pre: 'Common',
      highlight: 'questions',
      lede: 'These questions help you understand how we work and what to expect.',
    },
    footer: {
      heading: "Let's make your brand grow.",
      cta: { label: 'Start a discovery call', href: '/contact/' },
    },
    theme: {
      group: 'Colour mode',
      light: 'Light',
      dark: 'Dark',
    },
  },
  processSteps,
} as const;
