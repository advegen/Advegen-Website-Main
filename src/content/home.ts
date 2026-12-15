import { fiveFilters, onDemandLine, serviceCards } from './services';
import { processSteps } from './process';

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
    signals: ['Based in Pakistan', 'Working remotely', 'Three core services'],
    hook: {
      label: 'The Pillar Doctrine',
      quote: 'The claim comes only when the work can carry it.',
      note: 'Break the business down to its pillars first. Rebuild the image around what is true and durable.',
    },
  },
  marquee: {
    items: fiveFilters,
  },
  burningQuestion: {
    label: 'The burning question',
    heading: 'Start with a better question.',
    question: 'What is the business actually built on?',
    body: 'Most brands answer with a tagline, a colour or a campaign. We answer with the business itself: its offer, its market, its evidence and the work it can stand behind.',
    answerLabel: 'Our answer',
    answer:
      'Break the business down to its pillars, then rebuild the image around what is true and durable. Make the claim only when the work can carry it.',
  },
  problem: {
    label: 'Our approach',
    heading: 'Most brands start with a message.',
    paragraphs: [
      'Most brands start with a message and hope the business catches up. We work the other way.',
      'We break your business down to its pillars, find what is true and durable in it, and rebuild the image around that. The claim comes only when the work can carry it.',
    ],
    accent: 'Only then do we make the claim.',
    closing: 'By then the claim is not bold. It is backed.',
  },
  services: {
    label: 'What we do',
    heading: 'Three core services.',
    items: serviceCards,
    onDemand: onDemandLine,
  },
  selectedWork: {
    label: 'Work',
    heading: 'Work shown with permission.',
    body: 'Projects appear on the Work page once publication permission is confirmed. No client names, logos or results are shown before then.',
    link: { label: 'View work', href: '/work/' },
  },
  team: {
    label: 'Team',
    heading: 'The people behind the work.',
    body: 'Advegen is led by Muhammad Ali, with Tooba Sheikh and Abdul Hadi on the core team. Each profile sets out the role and the work.',
    note: 'Arsal Haider Jaffri and Saad are Co-Founders and listed as honourable mentions.',
    link: { label: 'Meet Advegen', href: '/meet-advegen/' },
  },
  process: {
    label: 'Process',
    heading: 'How the work moves.',
    intro: 'Four stages move the work from first conversation to refinement. Each stage builds on the one before it.',
    items: processSteps,
  },
  faq: {
    label: 'FAQ',
    heading: 'Questions and answers.',
    items: [
      {
        question: 'What does Advegen do?',
        answer:
          'Advegen is a creative marketing agency doing branding, based in Pakistan and working remotely. The core services are Branding, SEO and Content.',
      },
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
      {
        question: 'Where is Advegen based?',
        answer:
          'Advegen is based in Pakistan and works remotely. The team works through discovery calls and written scope.',
      },
      {
        question: 'How do I get in touch?',
        answer:
          'Use the contact page, WhatsApp or LinkedIn. The phone number is +92 316 2821983.',
      },
    ],
  },
  finalCta: {
    label: 'Next step',
    heading: 'Tell us about the business.',
    body: 'A discovery call identifies pain points and deliverables first. We then quote a scope priced to your budget.',
    cta: { label: 'Start a conversation', href: '/contact/' },
  },
  landing: {
    header: {
      location: 'Pakistan, remote',
      themeGroup: 'Colour mode',
      light: 'Light',
      dark: 'Dark',
    },
    hero: {
      kickerBrand: 'Advegen',
      label: 'The Pillar Doctrine',
      questionLead: 'What is the business',
      questionAccent: 'actually',
      questionTail: 'built on?',
      lede: 'Most brands start with a message and hope the business catches up. We break the business down to its pillars, find what is true and durable in it, and rebuild the image around that.',
      primaryCta: { label: 'Start a conversation', href: '/contact/' },
      secondaryLink: { label: 'See the method', href: '#method' },
    },
    doctrine: {
      label: 'Why strategy comes first',
      heading: 'Strategy carries the claim.',
      quote: 'The claim comes only when the work can carry it.',
      paragraphs: [
        'Most brands start with a message and hope the business catches up. We work the other way.',
        'We break the business down to its pillars, find what is true and durable in it, and rebuild the image around that. Only then do we make the claim.',
      ],
      claimLabel: 'The claim',
      pillarLabels: [
        'Strategy',
        'Memorability',
        'Longevity',
        'Future-oriented',
        'Market-based',
      ],
    },
    filters: {
      label: 'The five filters',
      heading: 'Every position must pass all five.',
      intro:
        'Strategy, memorability, longevity, future-oriented and market-based. Every position is tested against all five before it moves forward.',
      items: [
        {
          index: '01',
          name: 'Strategy',
          text: 'Makes a trade-off. If nothing is given up, it is not strategy.',
        },
        {
          index: '02',
          name: 'Memorability',
          text: 'Recalled without the logo, through distinctive assets and mental availability.',
        },
        {
          index: '03',
          name: 'Longevity',
          text: 'Still true in five years, and still worth saying.',
        },
        {
          index: '04',
          name: 'Future-oriented',
          text: 'Holds as the category moves and leaves room to grow.',
        },
        {
          index: '05',
          name: 'Market-based',
          text: 'Confirmed by buyer behaviour, not by the brief.',
        },
      ],
    },
    process: {
      label: 'The process',
      heading: 'From discovery to refinement.',
      intro:
        'Discovery, Strategy, Execution and Refinement. Each stage builds on the one before it.',
    },
    finalCta: {
      label: 'The next step',
      note: 'Break the business down to its pillars first.',
      heading: 'Tell us about the business.',
      body: 'A discovery call identifies pain points and deliverables first. We then quote a scope priced to your budget.',
      cta: { label: 'Start a conversation', href: '/contact/' },
    },
    footer: {
      navLabel: 'Footer',
      location: 'Pakistan, remote',
    },
  },
} as const;
