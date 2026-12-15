import { site } from '../content/site';
import type { TeamProfile } from '../content/teamProfiles';

export type SchemaNode = Record<string, unknown>;

const organizationId = `${site.url}/#organization`;

function absoluteUrl(path: string): string {
  return new URL(path, site.url).toString();
}

export function organizationSchema(): SchemaNode {
  const founderUrl = absoluteUrl('/meet-advegen/muhammad-ali/');
  return {
    '@type': 'Organization',
    '@id': organizationId,
    name: site.name,
    url: `${site.url}/`,
    description: site.description,
    slogan: site.tagline,
    telephone: site.phone,
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'PK',
    },
    sameAs: [site.linkedin],
    founder: {
      '@type': 'Person',
      '@id': `${founderUrl}#person`,
      name: 'Muhammad Ali',
      jobTitle: 'Founder',
      url: founderUrl,
    },
  };
}

export function serviceSchema(input: {
  name: string;
  description: string;
  path: string;
}): SchemaNode {
  const url = absoluteUrl(input.path);
  return {
    '@type': 'Service',
    '@id': `${url}#service`,
    name: input.name,
    serviceType: input.name,
    description: input.description,
    url,
    provider: { '@id': organizationId },
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]): SchemaNode {
  const url = absoluteUrl(items[items.length - 1].path);
  return {
    '@type': 'BreadcrumbList',
    '@id': `${url}#breadcrumb`,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function personSchema(profile: TeamProfile): SchemaNode {
  const url = absoluteUrl(profile.meta.canonical);
  return {
    '@type': 'Person',
    '@id': `${url}#person`,
    name: profile.name,
    jobTitle: profile.role,
    description: profile.heroLede,
    url,
    worksFor: { '@id': organizationId },
  };
}

export function profilePageSchema(profile: TeamProfile): SchemaNode {
  const url = absoluteUrl(profile.meta.canonical);
  return {
    '@type': 'ProfilePage',
    '@id': `${url}#profilepage`,
    url,
    name: profile.meta.title,
    description: profile.meta.description,
    mainEntity: { '@id': `${url}#person` },
  };
}

export function teamProfilePageSchema(
  description: string,
  profiles: TeamProfile[],
): SchemaNode {
  const url = absoluteUrl('/meet-advegen/');
  return {
    '@type': 'ProfilePage',
    '@id': `${url}#profilepage`,
    url,
    name: 'Meet Advegen team',
    description,
    mainEntity: profiles.map(personSchema),
  };
}
