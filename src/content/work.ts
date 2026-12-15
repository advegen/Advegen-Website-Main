export const work = {
  meta: {
    title: 'Branding portfolio and selected work | Advegen Pakistan',
    description:
      'Selected work from Advegen, a creative marketing agency doing branding in Pakistan. Projects are published once publication permission is confirmed.',
    canonical: '/work/',
  },
  hero: {
    label: 'Work',
    heading: 'Selected work, shown with permission.',
    lede: 'Projects from Advegen, a creative marketing agency doing branding in Pakistan and working remotely. Work appears only once publication permission is confirmed.',
  },
  featured: {
    label: 'Featured projects',
    heading: 'Projects with permission.',
    body: 'Projects appear here once publication permission is confirmed. No client names, logos or results are shown before then.',
    link: { label: 'Start a conversation', href: '/contact/' },
  },
  principles: {
    label: 'Publication',
    heading: 'Permission comes before proof.',
    paragraphs: [
      'Projects appear here only after publication permission is confirmed. No client names, logos, images or results are shown before then.',
      'That rule protects every brand we work with, and it keeps this page free of filler. When permission is cleared, the work will be shown properly.',
    ],
  },
  extra: {
    label: 'Extra shots',
    heading: 'Images and outtakes.',
    body: 'Extra images are added only when rights are cleared. They appear alongside the projects once permission is confirmed.',
  },
  faq: {
    label: 'FAQ',
    heading: 'Questions and answers.',
    items: [
      {
        question: 'Why are projects not listed yet?',
        answer:
          'Publication permission is confirmed per project before any name, logo, image or result appears. Nothing is published ahead of that.',
      },
      {
        question: 'What will appear on this page?',
        answer:
          'Cleared projects will appear with the details we have permission to share. Extra images are added only when rights are cleared.',
      },
    ],
  },
  cta: {
    label: 'Next step',
    heading: 'Tell us about the business.',
    body: 'A discovery call identifies pain points and deliverables first. We then quote a scope priced to your budget.',
    action: { label: 'Start a conversation', href: '/contact/' },
  },
} as const;
