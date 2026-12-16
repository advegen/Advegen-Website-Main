export const searchUi = {
  label: 'Search services and resources',
  placeholder: 'Search services and resources',
  resultsLabel: 'Search results',
  empty: 'No matching services or resources.',
  resultCount: '{count} results.',
} as const;

export const shareUi = {
  copyLabel: 'Copy link',
  shareLabel: 'Share',
  copied: 'Link copied.',
  copyFail: 'Could not copy the link.',
  shareTitle: 'Share this page',
} as const;

export const readingUi = {
  tocLabel: 'On this page',
  tocNavLabel: 'On this page',
  progressLabel: 'Reading progress',
} as const;

export const filterUi = {
  label: 'Filter projects by status',
  all: 'All',
  statusTemplate: 'Showing {shown} of {total} projects.',
} as const;

export const themeUi = {
  label: 'Appearance',
  toDark: 'Switch to dark appearance',
  toLight: 'Switch to light appearance',
  dark: 'Dark',
  light: 'Light',
} as const;

export const commandUi = {
  label: 'Command palette',
  placeholder: 'Search pages, services and actions',
  empty: 'No matching pages or actions.',
  open: 'Open command palette',
  commands: 'Commands',
  close: 'Close',
  pages: 'Pages',
  services: 'Services and resources',
  actions: 'Actions',
  copy: 'Copy page link',
  copyDone: 'Link copied.',
  print: 'Print this page',
  theme: 'Toggle appearance',
  shortcut: 'Ctrl K',
} as const;

export const draftUi = {
  saved: 'Draft saved on this device.',
  restored: 'Draft restored from this session.',
  cleared: 'Draft cleared.',
} as const;
