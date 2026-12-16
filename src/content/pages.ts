import { partners, team } from './site';
import { processSteps } from './process';

export type Card = { title: string; text: string };

export const whyWorkWithUs = {
  meta: {
    title: 'Why work with Advegen | Branding built on strategy',
    description:
      'Why brands work with Advegen: discovery comes first, scope fits your budget, and branding, SEO and Content stay clear from first call to delivery.',
    canonical: '/why-work-with-us/',
  },
  hero: {
    label: 'Why us',
    heading: 'Why work with us.',
    lede: 'A creative marketing agency doing branding in Pakistan, working remotely. The work starts with discovery and stays clear from first call to delivery.',
  },
  section: { label: 'Reasons', heading: 'Four clear reasons.' },
  reasons: [
    {
      title: 'Discovery comes first.',
      text: 'A discovery call identifies pain points and deliverables before any quote. Scope follows the conversation, not a fixed package.',
    },
    {
      title: 'Scope fits the budget.',
      text: 'We quote a scope priced to your budget after discovery. No packages or pricing sliders are published on the site.',
    },
    {
      title: 'Strategy leads the work.',
      text: 'Branding, SEO and Content are built around the business, its market and its evidence. The image follows the strategy.',
    },
    {
      title: 'A small, direct team.',
      text: 'Work with Muhammad Ali, Tooba Sheikh and Abdul Hadi. The team is based in Pakistan and works remotely.',
    },
  ],
  cta: {
    label: 'Next step',
    heading: 'Tell us about the business.',
    body: 'A discovery call identifies pain points and deliverables first. We then quote a scope priced to your budget.',
    action: { label: 'Start a conversation', href: '/contact/' },
  },
} as const;

export const brandsPage = {
  meta: {
    title: 'Brands built on strategy | Advegen work and status',
    description:
      'Brands built on strategy by Advegen. See the current status of Emplowise, Brandvegen, AWS Community Day Karachi 2026 and the next open project.',
    canonical: '/brands-built-on-strategy/',
  },
  hero: {
    label: 'Brands',
    heading: 'Brands built on strategy.',
    lede: 'Projects appear here with their current status. More work is published only when publication permission is confirmed.',
  },
  section: { label: 'Project status', heading: 'Current work and status.' },
  projects: [
    {
      name: 'Emplowise',
      status: 'In progress',
      note: 'Current status is recorded as In progress.',
      href: undefined,
    },
    {
      name: 'Brandvegen',
      status: 'Cohort in preparation',
      note: 'An education programme built by Abdul Hadi with the Advegen team.',
      href: '/brandvegen/',
      linkLabel: 'View Brandvegen',
    },
    {
      name: 'AWS Community Day Karachi 2026',
      status: 'Completed community project',
      note: 'A completed community project.',
      href: undefined,
    },
    {
      name: 'Next project',
      status: 'Open',
      note: 'The next project slot is open for a discovery call.',
      href: undefined,
    },
  ],
  filter: {
    label: 'Filter projects by status',
    all: 'All',
    statusTemplate: 'Showing {shown} of {total} projects.',
  },
  note: 'No client names, logos or results are shown before publication permission is confirmed.',
  cta: {
    label: 'Next step',
    heading: 'Tell us about the business.',
    body: 'A discovery call identifies pain points and deliverables first. We then quote a scope priced to your budget.',
    action: { label: 'Start a conversation', href: '/contact/' },
  },
} as const;

export const teamPage = {
  meta: {
    title: 'Meet the Advegen team | Branding, SEO and content work',
    description:
      'Meet the Advegen team: Muhammad Ali, Founder, Tooba Sheikh, Team Manager who leads SEO, and Abdul Hadi, Content Strategist on contract in Pakistan.',
    canonical: '/team/',
  },
  hero: {
    label: 'Team',
    heading: 'Meet the team.',
    lede: 'The core team leads branding, SEO and content at Advegen. Advegen is based in Pakistan and works remotely.',
  },
  section: {
    label: 'Core team',
    heading: 'The people behind the work.',
    profileLabel: 'View profile',
    note: 'Arsal Haider Jaffri and Saad are Co-Founders and listed as honourable mentions.',
  },
  members: team,
  cta: {
    label: 'Next step',
    heading: 'Tell us about the business.',
    body: 'A discovery call identifies pain points and deliverables first. We then quote a scope priced to your budget.',
    action: { label: 'Start a conversation', href: '/contact/' },
  },
} as const;

export const processPage = {
  meta: {
    title: 'Advegen process | Discovery to refinement in four stages',
    description:
      'The Advegen process moves through four stages: Discovery, Strategy, Execution and Refinement. Each stage builds on the one before it with clear scope.',
    canonical: '/process/',
  },
  hero: {
    label: 'Process',
    heading: 'How the work moves.',
    lede: 'Four stages move the work from first conversation to refinement. Each stage builds on the one before it.',
  },
  steps: processSteps,
  cta: {
    label: 'Next step',
    heading: 'Tell us about the business.',
    body: 'A discovery call identifies pain points and deliverables first. We then quote a scope priced to your budget.',
    action: { label: 'Start a conversation', href: '/contact/' },
  },
} as const;

export const whoWeWorkWith = {
  meta: {
    title: 'Who we work with | Advegen brand, SEO and content clients',
    description:
      'Who Advegen works with: businesses building a brand, teams ready for a discovery call, and clients needing Branding, SEO or Content from a small remote team.',
    canonical: '/who-we-work-with/',
  },
  hero: {
    label: "Who it's for",
    heading: 'Who we want to work with.',
    lede: 'We work with brands that need a clear foundation before they make a bigger claim.',
  },
  section: { label: 'Fit', heading: 'Where we do our best work.' },
  items: [
    {
      title: 'Businesses building a brand.',
      text: 'Teams that need a brand built on the business, the market and the evidence before they say more.',
    },
    {
      title: 'Teams ready for a discovery call.',
      text: 'Owners who can name the pain points and the deliverables they need. We then quote a scope priced to their budget.',
    },
    {
      title: 'Brands needing a core service.',
      text: 'Engagements start with Branding, SEO or Content. On-demand work covers content creation, creative work, UI/UX, graphics and video editing.',
    },
    {
      title: 'Education and community partners.',
      text: 'Work includes community projects such as AWS Community Day Karachi 2026 and the Brandvegen education programme.',
    },
  ],
  cta: {
    label: 'Next step',
    heading: 'Tell us about the business.',
    body: 'A discovery call identifies pain points and deliverables first. We then quote a scope priced to your budget.',
    action: { label: 'Start a conversation', href: '/contact/' },
  },
} as const;

export const partnersPage = {
  meta: {
    title: 'Partners | Arch Design, Ark Media and Alfaaz Art | Advegen',
    description:
      'The partners listed with Advegen are Arch Design, Ark Media, Abdul Hadi Lakhpatwala and Alfaaz Art. These are the names the agency works alongside.',
    canonical: '/partners/',
  },
  hero: {
    label: 'Partners',
    heading: 'Partners and collaborators.',
    lede: 'The partners listed with Advegen are Arch Design, Ark Media, Abdul Hadi Lakhpatwala and Alfaaz Art. These are the names the agency works alongside.',
  },
  listLabel: 'Current partners',
  listHeading: 'Names we work alongside.',
  items: partners,
} as const;

export const resourcesPage = {
  meta: {
    title: 'Resources | Advegen playbooks, tools and frameworks',
    description:
      'Resources from Advegen include playbooks, internal documents, tools and frameworks that help clients, other agencies and others. Files are added when cleared.',
    canonical: '/resources/',
  },
  hero: {
    label: 'Resources',
    heading: 'Playbooks, tools and frameworks.',
    lede: 'Resources from Advegen include playbooks, internal documents, tools and frameworks. They are shared to help clients, other agencies and other people.',
  },
  section: { label: 'Library', heading: 'What lives here.' },
  categories: [
    {
      slug: 'playbooks',
      title: 'Playbooks',
      text: 'Step-by-step guides for branding, SEO and content work.',
    },
    {
      slug: 'documents',
      title: 'Internal documents',
      text: 'Working documents shared for clients, other agencies and other people.',
    },
    {
      slug: 'tools',
      title: 'Tools',
      text: 'Practical tools built to make brand and marketing decisions easier.',
    },
    {
      slug: 'frameworks',
      title: 'Frameworks',
      text: 'Structured thinking that supports the way Advegen approaches brand work.',
    },
  ],
  note: 'Resource files are added when they are cleared for publication.',
} as const;

export const analyzerPage = {
  meta: {
    title: 'Advegen Brand Analyzer | Logo, link and brand kit gaps',
    description:
      'Add your links, logo and brand kit files to the Advegen Brand Analyzer and see the gaps on your device. Nothing is uploaded, stored or sent.',
    canonical: '/brand-analyzer/',
  },
  hero: {
    label: 'Brand Analyzer',
    heading: 'Brand gap check.',
    lede: 'Add your links, logo and brand kit files. The check looks for gaps against a practical brand baseline, on your device.',
  },
  tool: {
    intro: 'Add links, a logo file and brand kit files. The check reads them on this device.',
    groups: [
      { id: 'links', title: 'Link check', total: 4 },
      { id: 'logo', title: 'Logo check', total: 3 },
      { id: 'kit', title: 'Brand kit check', total: 5 },
    ],
    resultLabel: 'Your gaps',
    resultHeading: 'What is missing.',
    resultEmpty:
      'No gaps found in the supplied materials. Review the details with care before the next step.',
    resultStart: 'Add links, a logo or brand kit files to see gaps.',
    resultIntro: 'Gaps found in the supplied materials:',
    countTemplate: '{covered} of {total} checks covered.',
    resetLabel: 'Clear materials',
    copyLabel: 'Copy gaps',
    exportLabel: 'Download gaps',
    exportTitle: 'Brand gap check',
    exportDone: 'Gap list downloaded.',
    exportFail: 'Could not download the list.',
    copyTitle: 'Brand gap check',
    copyDone: 'Gaps copied.',
    copyFail: 'Could not copy. Select the gap list and copy it manually.',
    privacyNote: 'Files and links stay on this device.',
    limitNote:
      'Links are checked for format and presence. Linked pages are not opened. Files are read on your device only.',
  },
  cta: {
    label: 'Next step',
    heading: 'Talk through the gaps.',
    body: 'A discovery call identifies pain points and deliverables first. We then quote a scope priced to your budget.',
    action: { label: 'Start a conversation', href: '/contact/' },
  },
} as const;
