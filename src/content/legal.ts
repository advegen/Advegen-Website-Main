export type LegalSection = {
  heading: string;
  paragraphs?: string[];
  items?: string[];
};

export type LegalDocument = {
  meta: { title: string; description: string; canonical: string };
  label: string;
  heading: string;
  lastUpdated: string;
  notice: string;
  sections: LegalSection[];
  contact: { heading: string; text: string; links: { label: string; href: string; external?: boolean }[] };
};

const contactLinks = [
  { label: 'Call +92 316 2821983', href: 'tel:+923162821983' },
  { label: 'WhatsApp', href: 'https://wa.me/923162821983', external: true },
  {
    label: 'Advegen on LinkedIn',
    href: 'https://www.linkedin.com/company/advegen',
    external: true,
  },
];

const draftNotice =
  'This page is under legal review and is not yet the final policy. It records confirmed information only.';

export const terms: LegalDocument = {
  meta: {
    title: 'Advegen Terms of Service | Branding, SEO and Content',
    description:
      "Read the terms for using Advegen's website and services, covering discovery calls, quotes, payment, intellectual property and the free landing page waitlist.",
    canonical: '/terms/',
  },
  label: 'Legal',
  heading: 'Terms of service',
  lastUpdated: 'Last updated 15 December 2026',
  notice: draftNotice,
  sections: [
    {
      heading: 'Who we are',
      paragraphs: [
        'Advegen is a creative marketing agency doing branding. We are based in Pakistan and work remotely.',
      ],
    },
    {
      heading: 'What Advegen does',
      paragraphs: ['The core services are Branding, SEO and Content.'],
      items: [
        'On demand work covers content creation, creative work, UI/UX, graphics and video editing.',
        'Content creation is available on demand only and is not covered by the core services.',
        'The site does not list packages, prices or pricing sliders. All work is scoped after a discovery call.',
      ],
    },
    {
      heading: 'Discovery calls and quotations',
      paragraphs: [
        'A discovery call identifies your pain points and the deliverables that address them. After the call we send a written quotation for a scope priced to your budget. A quotation becomes binding only when accepted in writing and, where agreed, after any deposit.',
      ],
    },
    {
      heading: 'Free landing page waitlist',
      paragraphs: [
        'The free landing page is offered through the waitlist only. No numbers or fixed frequency are published. The full terms for this offer will appear here after legal review.',
      ],
    },
    {
      heading: 'Contact',
      paragraphs: ['Questions about these terms can be sent through the channels below.'],
    },
  ],
  contact: {
    heading: 'Questions about these terms',
    text: 'Reach Advegen through any of these channels.',
    links: contactLinks,
  },
};

export const privacy: LegalDocument = {
  meta: {
    title: 'Advegen Privacy Policy | How we collect and handle data',
    description:
      'Learn how Advegen collects, uses, stores and protects personal data from contact forms, WhatsApp messages, enquiries and the free landing page waitlist.',
    canonical: '/privacy/',
  },
  label: 'Legal',
  heading: 'Privacy policy',
  lastUpdated: 'Last updated 15 December 2026',
  notice: draftNotice,
  sections: [
    {
      heading: 'Who we are',
      paragraphs: [
        'Advegen is a creative marketing agency doing branding, based in Pakistan and working remotely.',
      ],
    },
    {
      heading: 'Personal data we receive',
      paragraphs: [
        'When you send a message through the contact form, WhatsApp or LinkedIn, we receive the details you choose to share so we can reply and arrange a discovery call.',
        'We do not knowingly collect special category data. Please do not send it to us. We do not sell personal data.',
      ],
    },
    {
      heading: 'Analytics and cookies',
      paragraphs: [
        'As at the date of this draft, the site does not run advertising or tracking cookies. Any analytics setup requires approval and will be described here before it is enabled.',
      ],
    },
    {
      heading: 'Your questions and choices',
      paragraphs: [
        'You can ask to see, correct or delete the personal data you have shared with Advegen. Contact us through the channels below to make a request.',
      ],
    },
    {
      heading: 'Contact',
      paragraphs: ['Privacy questions and requests can be sent through the channels below.'],
    },
  ],
  contact: {
    heading: 'Privacy questions',
    text: 'Reach Advegen through any of these channels.',
    links: contactLinks,
  },
};
