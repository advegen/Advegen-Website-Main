export type ProcessStep = {
  index: string;
  name: string;
  text: string;
};

export const processSteps: ProcessStep[] = [
  {
    index: '01',
    name: 'Discovery',
    text: 'Identify pain points and deliverables first. The conversation sets the scope before any quote.',
  },
  {
    index: '02',
    name: 'Strategy',
    text: 'Break the business down to its pillars and decide what is true and durable enough to build on.',
  },
  {
    index: '03',
    name: 'Execution',
    text: 'Rebuild the image around those pillars. Make the claim only when the work can carry it.',
  },
  {
    index: '04',
    name: 'Refinement',
    text: 'Test the work against the five filters: strategy, memorability, longevity, future-oriented and market-based. Then refine.',
  },
];
