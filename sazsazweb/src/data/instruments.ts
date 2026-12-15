export type InstrumentFamily = 'tar' | 'setar' | 'tanbur' | 'santur' | 'tonbak' | 'daf' | 'saz' | 'kamancheh' | 'other';
export type InstrumentStatus = 'available' | 'reserved' | 'sold';

export interface Instrument {
  title: string;
  slug: string;
  family: InstrumentFamily;
  /** Case, strings, etc. Listed under `family` and under Accessories. */
  isAccessory?: boolean;
  status: InstrumentStatus;
  shortDescription: string;
  price?: number;
  /** Units in stock; absent or 1 means a one-off piece. */
  quantity?: number;
  description: string;
  specs: {
    /** Country of manufacture, e.g. "Türkiye". */
    origin?: string;
    body?: string;
    neck?: string;
    face?: string;
    maker?: string;
    condition?: string;
    includes?: string;
  };
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  photos?: any[];
  audioClip?: string;
  demoVideo?: string;
  soldYear?: number;
  publishedAt: string;
}

// One sample instrument kept for layout testing — real data comes from Sanity
export const instruments: Instrument[] = [
  {
    title: 'Mulberry tar with walnut neck',
    slug: 'mulberry-tar-walnut-neck',
    family: 'tar',
    status: 'available',
    shortDescription: 'Mulberry body · walnut neck',
    description: 'A short paragraph about this piece: where it came from, what was done to it, who it would suit.',
    specs: {
      body: 'Mulberry',
      neck: 'Walnut',
      face: 'Lambskin',
      maker: 'Tehran workshop, c. 1995',
      condition: 'Fully restored 2025',
      includes: 'Hard case',
    },
    publishedAt: '2025-01-10',
  },
  {
    title: 'Mulberry setar with walnut neck',
    slug: 'mulberry-setar-walnut-neck',
    family: 'setar',
    status: 'sold',
    soldYear: 2024,
    shortDescription: 'Mulberry body · walnut neck',
    description: 'A short paragraph about this piece: where it came from, what was done to it, who it would suit.',
    specs: {
      body: 'Mulberry',
      neck: 'Walnut',
      face: 'Lambskin',
      maker: 'Tehran workshop, c. 1995',
      condition: 'Fully restored 2025',
      includes: 'Hard case',
    },
    publishedAt: '2025-01-10',
  },
  {
    title: 'Long-neck saz (bağlama)',
    slug: 'long-neck-saz-baglama',
    family: 'saz',
    status: 'available',
    shortDescription: 'Mulberry body · professionally set up',
    description: 'A short paragraph about this piece: where it came from, what was done to it, who it would suit.',
    specs: {
      body: 'Mulberry',
      neck: 'Beech',
      condition: 'Inspected and set up in workshop',
      includes: 'Quality strings fitted',
    },
    publishedAt: '2025-01-12',
  },
];

export const availableInstruments = instruments.filter((i) => i.status === 'available');
export const pastInstruments = instruments.filter((i) => i.status === 'sold');
