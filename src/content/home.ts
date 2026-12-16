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
    hero: {
      kicker: 'Advegen',
      questionLead: 'Is your brand',
      questionAccent: 'working?',
      primaryCta: { label: 'Check your brand', href: '/brand-analyzer/' },
      secondaryLink: { label: 'What we do', href: '/services/' },
    },
    theme: {
      group: 'Colour mode',
      light: 'Light',
      dark: 'Dark',
    },
  },
  processSteps,
} as const;
