export type ProcessStep = {
  index: string;
  name: string;
  text: string;
};

export const processSteps: ProcessStep[] = [
  {
    index: '01',
    name: 'Discovery',
    text: 'Identify pain points and deliverables before any quote. The conversation sets the scope before work begins.',
  },
  {
    index: '02',
    name: 'Strategy',
    text: 'Use the discovery findings to decide what the brand should stand for and what it should leave out.',
  },
  {
    index: '03',
    name: 'Execution',
    text: 'Build the identity, content and search work around that decision. Deliver the agreed scope in stages.',
  },
  {
    index: '04',
    name: 'Refinement',
    text: 'Review the work against the agreed goals, test what was built and refine it before handover.',
  },
];

export const processStageLabels = [
  'Pain points and deliverables',
  'What the brand stands for',
  'Identity, content and search',
  'Review, test and refine',
] as const;

export const processOutputs = [
  'Pain points and deliverables named before any quote.',
  'What the brand stands for and what it leaves out.',
  'The agreed scope, delivered in stages.',
  'Work reviewed, tested and refined before handover.',
] as const;
