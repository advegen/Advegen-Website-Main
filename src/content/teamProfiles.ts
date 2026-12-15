export type TeamProfile = {
  slug: string;
  name: string;
  role: string;
  meta: { title: string; description: string; canonical: string };
  heroLede: string;
  about: { heading: string; paragraphs: string[] };
  bring: { heading: string; items: string[] };
  work: { heading: string; body: string; link: { label: string; href: string } };
  connect: {
    heading: string;
    body: string;
    links: { label: string; href: string; external?: boolean }[];
  };
};

export const teamProfiles: Record<'muhammad-ali' | 'tooba-sheikh' | 'abdul-hadi', TeamProfile> = {
  'muhammad-ali': {
    slug: 'muhammad-ali',
    name: 'Muhammad Ali',
    role: 'Founder',
    meta: {
      title: 'Muhammad Ali | Founder of Advegen | Branding agency',
      description:
        'Muhammad Ali is the Founder of Advegen, a creative marketing agency doing branding in Pakistan and working remotely. He leads the agency and its branding work.',
      canonical: '/meet-advegen/muhammad-ali/',
    },
    heroLede:
      'Founder of Advegen, a creative marketing agency doing branding in Pakistan and working remotely.',
    about: {
      heading: 'About Muhammad Ali.',
      paragraphs: [
        'Muhammad Ali is the Founder of Advegen. Advegen is a creative marketing agency doing branding, based in Pakistan and working remotely.',
        'The work follows the Pillar Doctrine: break the business down to its pillars, find what is true and durable in it, and rebuild the image around that.',
      ],
    },
    bring: {
      heading: 'What I bring to the table.',
      items: [
        'Leads Advegen as Founder.',
        'Works from the Pillar Doctrine, making the claim only when the work can carry it.',
      ],
    },
    work: {
      heading: 'Selected work.',
      body: 'Selected work appears on the Work page once publication permission is confirmed.',
      link: { label: 'View work', href: '/work/' },
    },
    connect: {
      heading: 'Connect with me.',
      body: 'Reach Advegen through the contact page or LinkedIn.',
      links: [
        { label: 'Contact Advegen', href: '/contact/' },
        {
          label: 'Advegen on LinkedIn',
          href: 'https://www.linkedin.com/company/advegen',
          external: true,
        },
      ],
    },
  },
  'tooba-sheikh': {
    slug: 'tooba-sheikh',
    name: 'Tooba Sheikh',
    role: 'Team Manager, leads SEO',
    meta: {
      title: 'Tooba Sheikh | Team Manager and SEO lead at Advegen',
      description:
        'Tooba Sheikh is Team Manager at Advegen and leads SEO. Advegen is a creative marketing agency doing branding in Pakistan and working remotely.',
      canonical: '/meet-advegen/tooba-sheikh/',
    },
    heroLede: 'Team Manager at Advegen and leads the SEO work.',
    about: {
      heading: 'About Tooba Sheikh.',
      paragraphs: [
        'Tooba Sheikh is Team Manager at Advegen and leads SEO.',
        'Advegen is a creative marketing agency doing branding, based in Pakistan and working remotely.',
      ],
    },
    bring: {
      heading: 'What I bring to the table.',
      items: [
        'Leads the SEO service at Advegen.',
        'Serves as Team Manager at Advegen.',
      ],
    },
    work: {
      heading: 'Selected work.',
      body: 'Selected work appears on the Work page once publication permission is confirmed.',
      link: { label: 'View work', href: '/work/' },
    },
    connect: {
      heading: 'Connect with me.',
      body: 'Reach Advegen through the contact page or LinkedIn.',
      links: [
        { label: 'Contact Advegen', href: '/contact/' },
        {
          label: 'Advegen on LinkedIn',
          href: 'https://www.linkedin.com/company/advegen',
          external: true,
        },
      ],
    },
  },
  'abdul-hadi': {
    slug: 'abdul-hadi',
    name: 'Abdul Hadi',
    role: 'Content Strategist, contract',
    meta: {
      title: 'Abdul Hadi | Content Strategist at Advegen on contract',
      description:
        'Abdul Hadi is Content Strategist at Advegen on contract and built the Brandvegen education programme with the Advegen team in Pakistan, working remotely.',
      canonical: '/meet-advegen/abdul-hadi/',
    },
    heroLede: 'Content Strategist at Advegen on contract, and builder of Brandvegen.',
    about: {
      heading: 'About Abdul Hadi.',
      paragraphs: [
        'Abdul Hadi is Content Strategist at Advegen on contract.',
        'He built Brandvegen, the education programme, with the Advegen team.',
      ],
    },
    bring: {
      heading: 'What I bring to the table.',
      items: [
        'Works as Content Strategist at Advegen on contract.',
        'Built the Brandvegen education programme with the Advegen team.',
      ],
    },
    work: {
      heading: 'Selected work.',
      body: 'Selected work appears on the Work page once publication permission is confirmed.',
      link: { label: 'View work', href: '/work/' },
    },
    connect: {
      heading: 'Connect with me.',
      body: 'Reach Advegen through the contact page or LinkedIn.',
      links: [
        { label: 'Contact Advegen', href: '/contact/' },
        {
          label: 'Advegen on LinkedIn',
          href: 'https://www.linkedin.com/company/advegen',
          external: true,
        },
      ],
    },
  },
};
