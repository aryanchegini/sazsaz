// The five steps of a repair. Shared so the two places that show them can't
// drift: the repairs page renders `desc`, the homepage summary renders `brief`.

export interface RepairStep {
  step: string;
  title: string;
  brief: string; // one line — the homepage summary
  desc: string;  // the full explanation — the repairs page
}

export const repairProcess: RepairStep[] = [
  {
    step: '1',
    title: 'Get in touch',
    brief: 'Send a few clear photographs, including any damaged areas.',
    desc: 'Send a few clear photographs, including any damaged areas. Photos help me understand the nature of the repair, but they are not enough for a final quotation.',
  },
  {
    step: '2',
    title: 'Inspection',
    brief: 'Every instrument is seen in person before any work begins.',
    desc: 'Every instrument is seen in person before any work begins, so I can assess the full extent of the damage, find any hidden issues, and choose the right method.',
  },
  {
    step: '3',
    title: 'Quotation',
    brief: 'A fixed price and a completion date. Nothing begins until you approve it.',
    desc: 'You then get a fixed price, an estimated completion date, and a clear explanation of the proposed repair. Nothing begins until you approve it.',
  },
  {
    step: '4',
    title: 'Professional repair',
    brief: 'Traditional lutherie techniques and appropriate materials throughout.',
    desc: 'Repairs use appropriate materials and traditional lutherie techniques wherever possible, with care and respect for the instrument.',
  },
  {
    step: '5',
    title: 'Final setup',
    brief: 'Checked, adjusted and tested before you collect it.',
    desc: 'Before collection the instrument is checked, adjusted and tested, so it is comfortable to play and performing at its best.',
  },
];
