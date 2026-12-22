export type TeamSlug =
  | 'muhammad-ali'
  | 'tooba-sheikh'
  | 'abdul-hadi'
  | 'fatima'
  | 'kanza'
  | 'awais-fahad'
  | 'uzair-ahmad'
  | 'syed-imad-alam';

export type TeamProfile = {
  slug: TeamSlug;
  name: string;
  role: string;
  focusAreas?: string[];
  archetype?: string;
  tagline?: string;
  bio?: string;
  links?: {
    linkedin?: string;
    behance?: string;
  };
  heading: string;
  meta: { title: string; description: string; canonical: string };
  heroLede: string;
  card: {
    label: string;
    facts: { label: string; value: string }[];
    focus: string[];
  };
  about: { heading: string; paragraphs: string[] };
  bring: { heading: string; items: { title: string; text: string }[] };
  connect: {
    heading: string;
    body: string;
    links: { label: string; href: string; external?: boolean }[];
  };
};

type TeamProfileSeed = {
  slug: TeamSlug;
  name: string;
  role: string;
  focusAreas?: string[];
  archetype?: string;
  tagline?: string;
  bio: string;
  links?: {
    linkedin?: string;
    behance?: string;
  };
};

function createProfile(seed: TeamProfileSeed): TeamProfile {
  const { slug, name, role, archetype, tagline, bio, links } = seed;
  const focusAreas = seed.focusAreas ?? [];
  const lede = `${name} is ${role} at Advegen. Advegen is a creative marketing agency doing branding in Pakistan and working remotely.`;
  const focusLabel = focusAreas.join(', ');
  return {
    slug,
    name,
    role,
    focusAreas,
    archetype,
    tagline,
    bio,
    links,
    heading: `Meet ${name}.`,
    meta: {
      title: `${name} | Team at Advegen | Branding agency`,
      description: lede,
      canonical: `/team/${slug}/`,
    },
    heroLede: lede,
    card: {
      label: 'Team profile',
      facts: [
        { label: 'Role', value: role },
        { label: 'Archetype', value: archetype ?? 'Team member' },
        { label: 'Team', value: 'Advegen' },
      ],
      focus: focusAreas,
    },
    about: {
      heading: `About ${name}.`,
      paragraphs: [
        bio,
        'The agency core services are Branding, SEO and Content. Engagements start with a discovery call to identify pain points and deliverables before any scope is quoted.',
      ],
    },
    bring: {
      heading: 'What I bring to the table.',
      items: [
        {
          title: archetype ? `${archetype}.` : 'Team membership.',
          text: focusLabel
            ? `${name} works as ${role} at Advegen, focused on ${focusLabel}.`
            : `${name} works as ${role} at Advegen.`,
        },
        {
          title: 'Scope set after discovery.',
          text: 'A discovery call identifies pain points and deliverables first. The scope is then quoted in writing, priced to your budget.',
        },
        {
          title: 'Pakistan, remote.',
          text: 'The Advegen team is based in Pakistan and works remotely.',
        },
      ],
    },
    connect: {
      heading: 'Connect with me.',
      body: 'Reach Advegen through the contact page, WhatsApp or LinkedIn.',
      links: [
        { label: 'Contact Advegen', href: '/contact/' },
        { label: 'What we do', href: '/services/' },
        ...(links?.linkedin
          ? [{ label: `${name} on LinkedIn`, href: links.linkedin, external: true }]
          : []),
        ...(links?.behance
          ? [{ label: `${name} on Behance`, href: links.behance, external: true }]
          : []),
        {
          label: 'Advegen on LinkedIn',
          href: 'https://www.linkedin.com/company/advegen',
          external: true,
        },
      ],
    },
  };
}

export const teamProfiles: Record<TeamSlug, TeamProfile> = {
  fatima: createProfile({
    slug: 'fatima',
    name: 'Fatima',
    role: 'UI/UX and Research',
    focusAreas: ['UI/UX', 'Research', 'Website Maker & Keeper'],
    archetype: 'The Doer',
    tagline: 'Ideas only count once they work.',
    bio: "How many good insights have to die inside a slide deck before someone actually builds the fix? I watch how real people move, hesitate, and click, then test solutions instead of debating opinions. My edge is closing the gap between insight and interface, shipping digital work with zero dead weight. Advegen's website maker and keeper. Ideas only count once they work.",
  }),
  kanza: createProfile({
    slug: 'kanza',
    name: 'Kanza',
    // Role pending final owner confirmation.
    role: 'UI/UX, SEO and Web Developer',
    focusAreas: ['UI/UX', 'SEO', 'Website Development'],
    archetype: 'The All-Rounder',
    tagline: 'Pretty, fast, and discoverable.',
    bio: 'What good is a sharp design if nobody finds it, or clean code if nobody stays on the page? I jump from layout hierarchy to search intent to clean front-end builds, treating every page as a live experiment. My edge is wiring how a brand looks directly to whether the market finds it. Pretty, fast, and discoverable.',
  }),
  'awais-fahad': createProfile({
    slug: 'awais-fahad',
    name: 'Awais Fahad',
    role: 'Brand Designer',
    focusAreas: ['Brand Design'],
    archetype: 'The Disruptor',
    tagline: 'If it looks familiar, I start over.',
    links: {
      linkedin: 'https://www.linkedin.com/in/awaisfahad',
      behance: 'https://www.behance.net/awaisfahad',
    },
    bio: "If I swapped your logo with your closest competitor's, would your customers even notice? I tear down lazy category habits, test bolder forms, and push type until a mark refuses to blend in. My edge is creative nerve anchored in market relevance, building identities that earn attention on sight. If it looks familiar, I start over.",
  }),
  'uzair-ahmad': createProfile({
    slug: 'uzair-ahmad',
    name: 'Uzair Ahmad',
    role: 'AI Automation Expert',
    focusAreas: ['Face of Advegen', 'Voice of Advegen', 'AI Automation'],
    archetype: 'The Leader',
    tagline: 'I carry the message and automate the drag.',
    bio: 'How much of your best thinking is quietly getting swallowed by repetitive work? I front the camera as the agency voice while wiring AI automation through daily workflows. My edge is expressive leadership paired with practical systems that free the team to think bigger. I carry the message and automate the drag.',
  }),
  'syed-imad-alam': createProfile({
    slug: 'syed-imad-alam',
    name: 'Syed Imad Alam',
    role: 'Social Media Strategist',
    focusAreas: ['Content', 'Research', 'Social Media Strategy'],
    archetype: 'The Scribe',
    tagline: 'Others talk in circles; I write the verdict and deliver.',
    bio: 'When everyone in the meeting agrees on the vibe and nobody writes down the call, who actually owns the decision? I listen, document what matters, and cut through ambiguity with steady leadership and sharp managerial grip. My edge is mapping research into structured content and social strategy that keeps teams aligned when the call gets tough. Others talk in circles; I write the verdict and deliver.',
  }),
  'muhammad-ali': createProfile({
    slug: 'muhammad-ali',
    name: 'Muhammad Ali',
    role: 'Founder',
    archetype: 'The Visionary',
    tagline: 'If the brief feels safe, I break it first.',
    bio: 'If your brand only makes sense right now, what happens when the market moves next year? While the market copies last quarter, I am already sketching the architecture that still holds five years out. My edge is raw creative instinct wired to hard commercial logic, turning bold ambition into structure. If the brief feels safe, I break it first.',
  }),
  'tooba-sheikh': createProfile({
    slug: 'tooba-sheikh',
    name: 'Tooba Sheikh',
    role: 'Team Manager and SEO Lead',
    archetype: 'The Manager',
    tagline: 'Chaos stays on the board; work ships on time.',
    bio: 'Who keeps the wheels on when a creative experiment hits a real deadline? I track every moving part across the team while reading search signals closely enough to separate momentum from noise. My edge is pairing creative breathing room with calm operational discipline that compounds over time. Chaos stays on the board; work ships on time.',
  }),
  'abdul-hadi': createProfile({
    slug: 'abdul-hadi',
    name: 'Abdul Hadi',
    role: 'Content Strategist',
    archetype: 'The Strategist',
    tagline: 'Clever fades; clear strategy wins.',
    bio: 'Before you chase more reach, have you actually earned the right to be listened to? Before a single headline lands, I stress-test positioning, spot the market gap, and strip the story down to its spine. My edge is turning experimental thought into content systems built to outlast a single campaign. Clever fades; clear strategy wins.',
  }),
};
