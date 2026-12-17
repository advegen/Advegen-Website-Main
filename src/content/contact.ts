export const contact = {
  meta: {
    title: 'Contact Advegen | Creative marketing agency in Pakistan',
    description:
      'Contact Advegen by form, WhatsApp, phone or LinkedIn. A discovery call identifies pain points and deliverables, then we quote a scope priced to your budget.',
    canonical: '/contact/',
  },
  hero: {
    label: 'Contact',
    heading: 'Tell us about the business.',
    lede: 'A discovery call identifies pain points and deliverables first. We then quote a scope priced to your budget.',
  },
  form: {
    label: 'Contact form',
    heading: 'Send the details.',
    intro: 'Fields marked with an asterisk are required.',
    fields: {
      name: 'Your name',
      email: 'Email address',
      business: 'Business name',
      website: 'Website',
      externalBriefUrl: 'External brief link',
      painPoints: 'Pain points',
      deliverables: 'Deliverables you need',
      budget: 'Budget range',
      consent:
        'I agree that Advegen may use these details to reply to my enquiry.',
    },
    websiteOptional: 'Optional',
    submitLabel: 'Send message',
    action: '/api/contact',
    privacy: { label: 'Privacy policy', href: '/privacy/' },
    serviceContext: 'Enquiry about {service}.',
  },
  statusPanel: {
    label: 'Contact status',
    heading: 'Before you send.',
    items: [
      {
        label: 'Project slot',
        chip: 'Open',
        text: 'The next project slot is open for a discovery call.',
      },
      {
        label: 'Location',
        text: 'Advegen is based in Pakistan and works remotely.',
      },
      {
        label: 'After you write',
        text: 'We review the message and reply to arrange a discovery call.',
      },
    ],
  },
  steps: {
    label: 'What happens next',
    heading: 'From message to scope.',
    items: [
      {
        index: '01',
        name: 'Send the details.',
        text: 'Share the business, pain points, deliverables and a budget range. The website field is optional.',
      },
      {
        index: '02',
        name: 'Book a discovery call.',
        text: 'We review the message and reply to arrange a discovery call. The call identifies pain points and deliverables first.',
      },
      {
        index: '03',
        name: 'Review the scope.',
        text: 'We then quote a scope priced to your budget. Fixed packages are not published on the site.',
      },
    ],
  },
  social: {
    label: 'Social',
    heading: 'Reach us directly.',
    intro: 'Reach Advegen by phone, WhatsApp or LinkedIn.',
    links: [
      { label: 'Call +92 316 2821983', href: 'tel:+923162821983', external: false },
      { label: 'WhatsApp', href: 'https://wa.me/923162821983', external: true },
      {
        label: 'Advegen on LinkedIn',
        href: 'https://www.linkedin.com/company/advegen',
        external: true,
      },
    ],
  },
  faq: {
    label: 'FAQ',
    heading: 'Questions and answers.',
    items: [
      {
        question: 'What happens after I send a message?',
        answer:
          'We review the details and reply to arrange a discovery call. The call identifies pain points and deliverables before any quote.',
      },
      {
        question: 'What should I include in the form?',
        answer:
          'The business, the pain points you want to address, the deliverables you need and a budget range. The website field is optional.',
      },
      {
        question: 'Do you publish packages?',
        answer:
          'Fixed packages and prices are not published on the site. A discovery call identifies pain points and deliverables first, then we quote a scope priced to your budget.',
      },
      {
        question: 'Where does Advegen work?',
        answer: 'Advegen is based in Pakistan and works remotely.',
      },
      {
        question: 'How can I reach Advegen directly?',
        answer:
          'Call or message +92 316 2821983, use WhatsApp, or connect on LinkedIn.',
      },
    ],
  },
} as const;
