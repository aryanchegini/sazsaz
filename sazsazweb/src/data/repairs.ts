export interface RepairJob {
  title: string;
  year: number;
  description?: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  beforeImage?: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  afterImage?: any;
}

// TODO: pending content from Ostad — replace with real repair jobs
export const mockRepairs: RepairJob[] = [
  { title: 'Tar · skin replaced, finish restored', year: 2024 },
  { title: 'Setar · pegbox crack, full setup',     year: 2024 },
  { title: 'Kamancheh · skin & bridge',            year: 2023 },
  { title: 'Tonbak · body crack repair',           year: 2023 },
];
