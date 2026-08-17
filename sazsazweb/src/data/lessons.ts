// Lesson facts shared by the homepage summary and the lessons page, so the two
// can't drift apart.

export interface InstrumentTaught {
  en: string;
  fa: string;
}

// Ordered as Ostad teaches them. The first four are covered by the standard
// fees; santur and tonbak are arranged directly — see the note on /lessons.
export const instrumentsTaught: InstrumentTaught[] = [
  { en: 'Tar',     fa: 'تار' },
  { en: 'Setar',   fa: 'سه‌تار' },
  { en: 'Bağlama', fa: 'ساز' },
  { en: 'Daf',     fa: 'دف' },
  { en: 'Tonbak',  fa: 'تنبک' },
  { en: 'Santur',  fa: 'سنتور' },
];

export const lessonFees = [
  { label: 'Single lesson · 1 hour', price: '£40' },
  { label: 'Block of 4 lessons',     price: '£120' },
];
