export const waitlist = {
  meta: {
    title: 'Free landing page waitlist | Advegen branding agency',
    description:
      'Join the waitlist for a free landing page from Advegen, a creative marketing agency doing branding in Pakistan. Waitlist only. No numbers are published.',
    canonical: '/waitlist/',
  },
  hero: {
    label: 'Waitlist',
    heading: 'Free landing page.',
    lede: 'A free landing page offered through the waitlist only.',
  },
  form: {
    label: 'Waitlist',
    heading: 'Join the waitlist.',
    intro: 'Fields marked with an asterisk are required.',
    fields: {
      name: 'Your name',
      email: 'Email address',
      business: 'Business name',
      consent: 'I agree that Advegen may use these details to contact me about the waitlist.',
    },
    submitLabel: 'Join the waitlist',
    action: '/api/waitlist',
    privacy: { label: 'Privacy policy', href: '/privacy/' },
    terms: { label: 'Terms of service', href: '/terms/' },
  },
  statusPanel: {
    label: 'Waitlist status',
    heading: 'Before you join.',
    items: [
      {
        label: 'Offer',
        text: 'A free landing page offered through the waitlist only.',
      },
      {
        label: 'Cost',
        text: 'The waitlist is free to join.',
      },
      {
        label: 'Availability',
        text: 'Availability is confirmed when we respond.',
      },
    ],
  },
  note: 'The waitlist is free to join. Availability is confirmed when we respond.',
} as const;

export const thanks = {
  meta: {
    title: 'Thank you for your message | Advegen branding agency',
    description:
      'Thank you for contacting Advegen. We will review your message and reply to arrange the next step. Return to the homepage or contact page for more.',
    canonical: '/thanks/',
  },
  label: 'Thank you',
  heading: 'Your message has been sent.',
  body: 'We will review your message and reply to arrange the next step.',
  links: [
    { label: 'Return to the homepage', href: '/' },
    { label: 'Back to contact', href: '/contact/' },
  ],
} as const;

export const notFound = {
  meta: {
    title: 'Page not found | Advegen | Branding built on strategy',
    description:
      'The page you requested could not be found. Return to Advegen for branding, SEO and content from a creative marketing agency in Pakistan and working remotely.',
    canonical: '/404',
  },
  label: '404',
  heading: 'Page not found.',
  body: 'The page may have moved, or the address may be wrong. Use the links below to find the right place.',
  links: [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services/' },
    { label: 'Brands', href: '/brands-built-on-strategy/' },
    { label: 'Contact', href: '/contact/' },
  ],
} as const;

export const serverError = {
  meta: {
    title: 'Something went wrong | Advegen | Branding built on strategy',
    description:
      'Something went wrong on the Advegen website. Try again, or return to the homepage for branding, SEO and content from a creative marketing agency in Pakistan.',
    canonical: '/500',
  },
  label: '500',
  heading: 'Something went wrong.',
  body: 'The page did not load. Try again, or return to the homepage.',
  links: [{ label: 'Return to the homepage', href: '/' }],
} as const;

export const easterEgg = {
  meta: {
    title: 'The side door | Advegen | Branding built on strategy',
    description:
      'You found the side door at Advegen. There is nothing hidden here beyond a quiet corner. Return to the homepage or the work page to see the real thing.',
    canonical: '/easter-egg/',
  },
  label: 'Easter egg',
  heading: 'You found the side door.',
  body: 'Nothing hidden here beyond a quiet corner. Return to the work, or start a conversation.',
  links: [
    { label: 'Home', href: '/' },
    { label: 'Brands', href: '/brands-built-on-strategy/' },
  ],
} as const;
