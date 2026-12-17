export const formMessages = {
  errors: {
    checkForm: 'Check the form and try again.',
    name: 'Enter your name.',
    email: 'Enter a valid email address.',
    business: 'Enter the business name.',
    website: 'Enter a full website address starting with http:// or https://.',
    briefUrl: 'Enter a full brief link starting with https://.',
    painPoints: 'Describe the pain points you want to address.',
    deliverables: 'Describe the deliverables you need.',
    budget: 'Enter a budget range.',
    consent: 'Confirm consent to use your details.',
    tooLarge: 'The submission is too large. Try again.',
    invalidRequest: 'The form could not be read. Reload the page and try again.',
    origin: 'The form could not be verified. Reload the page and try again.',
    spam: 'Your message could not be sent. Try again, or contact Advegen directly.',
    rateLimit: 'Too many attempts. Wait a minute and try again, or contact Advegen directly.',
    provider: 'The form could not send your message right now. Contact Advegen directly instead.',
    server: 'The form could not send your message. Try again, or contact Advegen directly.',
  },
  success: {
    contact:
      'Thank you. Your message has been sent. We will review it and reply to arrange the next step.',
    waitlist:
      'Thank you. Your details have been added to the waitlist. We will contact you about the waitlist.',
  },
  fallback: {
    intro: 'Reach Advegen through these channels.',
    links: [
      { label: 'Call +92 316 2821983', href: 'tel:+923162821983' },
      { label: 'WhatsApp', href: 'https://wa.me/923162821983' },
      { label: 'Contact page', href: '/contact/' },
    ],
  },
  htmlError: {
    title: 'Message not sent',
    heading: 'Message not sent.',
    backContact: 'Back to the contact form',
    backWaitlist: 'Back to the waitlist form',
  },
} as const;
