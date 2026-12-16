import { resourcesPage } from './pages';
import { serviceCards, onDemand } from './services';
import { sideNav, secondaryNavGroups } from './site';

export type SearchEntry = {
  title: string;
  type: 'Service' | 'Resource' | 'Page' | 'Action';
  href: string;
  description: string;
  keywords: string;
};

export const serviceResourceIndex: SearchEntry[] = [
  ...serviceCards.map((service) => ({
    title: service.name,
    type: 'Service' as const,
    href: `/services/#service-${service.slug}`,
    description: service.summary,
    keywords: [service.name, service.points.join(' '), 'service', 'core'].join(' '),
  })),
  {
    title: 'On demand',
    type: 'Service',
    href: '/services/#service-on-demand',
    description: onDemand.body,
    keywords: [onDemand.heading, onDemand.items.join(' '), 'service'].join(' '),
  },
  ...resourcesPage.categories.map((category) => ({
    title: category.title,
    type: 'Resource' as const,
    href: `/resources/#resource-${category.slug}`,
    description: category.text,
    keywords: [category.title, category.text, 'resource', 'library'].join(' '),
  })),
  {
    title: 'Brand Analyzer',
    type: 'Resource',
    href: '/brand-analyzer/',
    description: 'Local gap check for links, logo and brand kit. Twelve checks on your device.',
    keywords: 'brand analyzer tool gap check logo links brand kit local',
  },
];

export const commandPages: SearchEntry[] = [
  ...sideNav.map((item) => ({
    title: item.label,
    type: 'Page' as const,
    href: item.href,
    description: `Go to ${item.label}.`,
    keywords: `${item.label} ${item.href} page`,
  })),
  ...secondaryNavGroups.flatMap((group) =>
    group.items.map((item) => ({
      title: item.label,
      type: 'Page' as const,
      href: item.href,
      description: `Go to ${item.label}.`,
      keywords: `${item.label} ${item.href} ${group.label} page`,
    })),
  ),
];
