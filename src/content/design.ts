import design from './design.json';

export const designIdentity = design;

const layoutVars: ReadonlyArray<readonly [keyof typeof design.layout, string]> = [
  ['shellMax', '--shell-max'],
  ['shellPad', '--shell-pad'],
  ['shellGap', '--shell-gap'],
  ['sidebarWidth', '--side-w'],
  ['sidebarTop', '--side-top'],
  ['sidebarHeight', '--side-h'],
];

export function designRootVariables(): Record<string, string> {
  const vars: Record<string, string> = {};

  for (const [key, value] of Object.entries(design.colors)) vars[`--${key}`] = value;
  const themes = design.themes as unknown as Record<string, unknown>;
  const defaults = themes[String(themes.default)] as Record<string, string>;
  for (const [key, value] of Object.entries(defaults)) vars[`--${key}`] = value;
  vars[design.fonts.display.var] = design.fonts.display.stack;
  vars[design.fonts.body.var] = design.fonts.body.stack;

  for (const [key, value] of Object.entries(design.radii)) vars[`--radius-${key}`] = value;
  for (const [key, value] of Object.entries(design.spacing)) vars[`--${key}`] = value;

  for (const [key, name] of layoutVars) vars[name] = design.layout[key];

  vars['--motion-reveal'] = `${design.motion.reveal.duration} ${design.motion.reveal.easing}`;
  vars['--motion-hover'] = design.motion.hover;
  vars['--motion-fast'] = design.motion.fast;

  return vars;
}

export function designRootCss(): string {
  const entries = Object.entries(designRootVariables())
    .map(([name, value]) => `${name}:${value}`)
    .join(';');
  return `:root{${entries}}`;
}
