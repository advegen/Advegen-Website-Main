import { fiveFilters } from './services';

export const about = {
  meta: {
    title: 'Meet the Advegen team | Branding agency in Pakistan',
    description:
      'Meet Advegen, a creative marketing agency doing branding in Pakistan and working remotely. Team, values and the way the Pillar Doctrine shapes the work.',
    canonical: '/meet-advegen/',
  },
  hero: {
    label: 'About',
    heading: 'Meet the Advegen team.',
    lede: 'A creative marketing agency doing branding, based in Pakistan and working remotely. The team works from the Pillar Doctrine and five filters.',
  },
  story: {
    label: 'Story',
    heading: 'A creative marketing agency doing branding.',
    paragraphs: [
      'Advegen is a creative marketing agency doing branding. We are based in Pakistan and work remotely.',
      'The work follows the Pillar Doctrine. We break a business down to its pillars, find what is true and durable in it, and rebuild the image around that. The claim comes only when the work can carry it.',
    ],
  },
  doctrine: {
    label: 'Guiding philosophy',
    heading: 'The Pillar Doctrine.',
    paragraphs: [
      'Most brands start with a message and hope the business catches up. We break the business down to its pillars first, then rebuild the image around what is true and durable.',
      'Every position is tested against five filters before it moves forward. The claim is made only when the work can carry it.',
    ],
    filtersLabel: 'Five filters',
    filters: fiveFilters,
  },
  team: {
    label: 'Team',
    heading: 'The people behind the work.',
    intro: 'Core team members at Advegen.',
    note: 'Arsal Haider Jaffri and Saad are Co-Founders and listed as honourable mentions.',
    profileLabel: 'View profile',
  },
  values: {
    label: 'Values',
    heading: 'How we work.',
    items: [
      {
        name: 'Strategy first',
        text: 'Break the business down before proposing a message or an image. The order matters because the claim depends on it.',
      },
      {
        name: 'Evidence before claims',
        text: 'Make the claim only when the work can carry it. Evidence comes before the words.',
      },
      {
        name: 'Clarity',
        text: 'Explain rather than complicate, in plain language. A position should be easy to repeat and easy to defend.',
      },
      {
        name: 'Reliability',
        text: 'Communicate early, own mistakes and agree a practical next step. The work stays clear from discovery to refinement.',
      },
    ],
  },
  why: {
    label: 'Why Advegen',
    heading: 'What guides the work.',
    items: [
      {
        index: '01',
        name: 'The Pillar Doctrine',
        text: 'Every position is tested against five filters: strategy, memorability, longevity, future-oriented and market-based. The filters decide what moves forward.',
      },
      {
        index: '02',
        name: 'Three core services',
        text: 'Branding, SEO and Content are the core services. UI/UX, graphics and video editing are available on demand.',
      },
      {
        index: '03',
        name: 'Scope after discovery',
        text: 'A discovery call identifies pain points and deliverables first. We then quote a scope priced to your budget.',
      },
    ],
  },
  process: {
    label: 'Process',
    heading: 'How the work moves.',
    intro: 'Four stages move the work from first conversation to refinement. Each stage builds on the one before it.',
  },
  cta: {
    label: 'Next step',
    heading: 'Tell us about the business.',
    body: 'A discovery call identifies pain points and deliverables first. We then quote a scope priced to your budget.',
    action: { label: 'Start a conversation', href: '/contact/' },
  },
} as const;
