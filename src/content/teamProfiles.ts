export type TeamProfile = {
  slug: string;
  name: string;
  role: string;
  heading: string;
  meta: { title: string; description: string; canonical: string };
  heroLede: string;
  about: { heading: string; paragraphs: string[] };
  bring: { heading: string; items: { title: string; text: string }[] };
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
    heading: 'Meet Muhammad Ali.',
    meta: {
      title: 'Muhammad Ali | Founder of Advegen | Branding agency',
      description:
        'Muhammad Ali is the Founder of Advegen, a creative marketing agency doing branding in Pakistan and working remotely. He leads the agency and its branding work.',
      canonical: '/meet-advegen/muhammad-ali/',
    },
    heroLede:
      'Founder of Advegen, a creative marketing agency doing branding in Pakistan and working remotely. He leads the agency and its branding work.',
    about: {
      heading: 'About Muhammad Ali.',
      paragraphs: [
        'Muhammad Ali is the Founder of Advegen, a creative marketing agency doing branding in Pakistan and working remotely. He leads the agency and its branding work.',
        'The work follows the Pillar Doctrine: break the business down to its pillars, find what is true and durable in it, and rebuild the image around that. The claim comes only when the work can carry it.',
      ],
    },
    bring: {
      heading: 'What I bring to the table.',
      items: [
        {
          title: 'Branding leadership at Advegen.',
          text: 'Leads Advegen as Founder and leads its branding work. Discovery sets the pain points and deliverables before any scope is quoted.',
        },
        {
          title: 'The Pillar Doctrine.',
          text: 'Works from the Pillar Doctrine, testing every position against the five filters. The claim is made only when the work can carry it.',
        },
        {
          title: 'Scope set after discovery.',
          text: 'A discovery call identifies pain points and deliverables first. The scope and quote follow that conversation.',
        },
      ],
    },
    work: {
      heading: 'Selected work, shown with permission.',
      body: 'Selected work appears on the Work page once publication permission is confirmed. No client names, logos or results are shown before then.',
      link: { label: 'View work', href: '/work/' },
    },
    connect: {
      heading: 'Connect with me.',
      body: 'Reach Advegen through the contact page or LinkedIn. The contact page sets out the discovery call and direct lines.',
      links: [
        { label: 'Contact Advegen', href: '/contact/' },
        { label: 'Explore branding', href: '/services/branding/' },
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
    heading: 'Meet Tooba Sheikh.',
    meta: {
      title: 'Tooba Sheikh | Team Manager and SEO lead at Advegen',
      description:
        'Tooba Sheikh is Team Manager at Advegen and leads SEO. Advegen is a creative marketing agency doing branding in Pakistan and working remotely.',
      canonical: '/meet-advegen/tooba-sheikh/',
    },
    heroLede:
      'Team Manager at Advegen and leads the SEO work. Advegen is a creative marketing agency doing branding in Pakistan and working remotely.',
    about: {
      heading: 'About Tooba Sheikh.',
      paragraphs: [
        'Tooba Sheikh is Team Manager at Advegen and leads the SEO work. The agency is a creative marketing agency doing branding, based in Pakistan and working remotely.',
        'SEO engagements start with a discovery call. Pain points and deliverables are identified first, then a scope is quoted to your budget.',
      ],
    },
    bring: {
      heading: 'What I bring to the table.',
      items: [
        {
          title: 'SEO leadership at Advegen.',
          text: 'Leads the SEO service at Advegen. Scope is set on a discovery call around pain points and deliverables.',
        },
        {
          title: 'Team management at Advegen.',
          text: 'Serves as Team Manager at Advegen. The agency core services are Branding, SEO and Content.',
        },
        {
          title: 'Scope set after discovery.',
          text: 'A discovery call identifies pain points and deliverables first. The scope is then quoted in writing, priced to your budget.',
        },
      ],
    },
    work: {
      heading: 'Selected work, shown with permission.',
      body: 'Selected work appears on the Work page once publication permission is confirmed. No client names, logos or results are shown before then.',
      link: { label: 'View work', href: '/work/' },
    },
    connect: {
      heading: 'Connect with me.',
      body: 'Reach Advegen through the contact page or LinkedIn. The contact page sets out the discovery call and direct lines.',
      links: [
        { label: 'Contact Advegen', href: '/contact/' },
        { label: 'Explore SEO', href: '/services/seo/' },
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
    heading: 'Meet Abdul Hadi.',
    meta: {
      title: 'Abdul Hadi | Content Strategist at Advegen on contract',
      description:
        'Abdul Hadi is Content Strategist at Advegen on contract and built the Brandvegen education programme with the Advegen team in Pakistan, working remotely.',
      canonical: '/meet-advegen/abdul-hadi/',
    },
    heroLede:
      'Content Strategist at Advegen on contract and builder of Brandvegen. He built the education programme with the Advegen team.',
    about: {
      heading: 'About Abdul Hadi.',
      paragraphs: [
        'Abdul Hadi is Content Strategist at Advegen on contract. He works on content within the agency core services of Branding, SEO and Content.',
        'He built Brandvegen, the education programme, with the Advegen team. The programme is in preparation and is listed as Cohort in preparation.',
      ],
    },
    bring: {
      heading: 'What I bring to the table.',
      items: [
        {
          title: 'Content strategy at Advegen.',
          text: 'Works as Content Strategist at Advegen on contract. Content work is scoped on a discovery call around pain points and deliverables.',
        },
        {
          title: 'The Brandvegen education programme.',
          text: 'Built the Brandvegen education programme with the Advegen team. The programme covers three stages, from study and application to launch and brand marketing.',
        },
        {
          title: 'Scope set after discovery.',
          text: 'A discovery call identifies pain points and deliverables first. The scope is then quoted in writing, priced to your budget.',
        },
      ],
    },
    work: {
      heading: 'Selected work, shown with permission.',
      body: 'Selected work appears on the Work page once publication permission is confirmed. No client names, logos or results are shown before then.',
      link: { label: 'View work', href: '/work/' },
    },
    connect: {
      heading: 'Connect with me.',
      body: 'Reach Advegen through the contact page or LinkedIn. The contact page sets out the discovery call and direct lines.',
      links: [
        { label: 'Contact Advegen', href: '/contact/' },
        { label: 'Explore content', href: '/services/content/' },
        { label: 'Explore Brandvegen', href: '/brandvegen/' },
        {
          label: 'Advegen on LinkedIn',
          href: 'https://www.linkedin.com/company/advegen',
          external: true,
        },
      ],
    },
  },
};
