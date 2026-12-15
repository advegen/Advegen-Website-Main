import { onDemandLine, serviceCards } from './services';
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
    items: serviceCards,
    onDemand: onDemandLine,
  },
  selectedWork: {
    label: 'Work',
    heading: 'Selected work.',
    body: 'Projects appear on the Work page once publication permission is confirmed.',
    link: { label: 'View work', href: '/work/' },
  },
  process: {
    label: 'Process',
    heading: 'How the work moves.',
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
} as const;
