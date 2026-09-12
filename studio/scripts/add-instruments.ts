// One-off: create the four listings Ostad sent on 6 Sep 2026, with photos from
// assets/new instruments/. Run from studio/:
//
//   npx sanity exec scripts/add-instruments.ts --with-user-token
//
// Safe to re-run: documents are created with fixed _ids, so a second run
// overwrites rather than duplicates.

import { createReadStream } from 'node:fs';
import { basename, join } from 'node:path';
import { getCliClient } from 'sanity/cli';

const client = getCliClient({ apiVersion: '2024-01-01' });
const PHOTOS = join(process.cwd(), '..', 'assets', 'new instruments');
const file = (stamp: string) => join(PHOTOS, `WhatsApp Image 2026-09-06 at 20.31.${stamp}.jpeg`);

const listings = [
  {
    _id: 'instrument-tanbur-hossein-yari',
    title: 'Tanbur by Hossein Yari',
    slug: 'tanbur-hossein-yari',
    family: 'tanbur',
    shortDescription: 'Walnut bowl and neck · one-piece bowl',
    description:
      'A carefully made Persian tanbur by Hossein Yari, with a traditional one-piece bowl carved on the Asadollah Gahvareh mould. The bowl and neck are walnut, which gives the instrument a naturally warm, rich appearance and a balanced tonal character. A one-piece bowl is a particularly desirable feature for players who want a traditionally built instrument with a strong connection to Persian tanbur craftsmanship. It has a distinctive traditional character and suits both experienced players and musicians who value the heritage of Persian string instruments. Comes with a soft case.',
    specs: {
      body: 'Walnut, one-piece bowl (Asadollah Gahvareh mould)',
      neck: 'Walnut',
      maker: 'Hossein Yari',
      condition: 'New',
      includes: 'Soft case',
    },
    photos: ['42 (3)', '42 (4)', '43 (3)', '42 (8)'],
  },
  {
    _id: 'instrument-setar-mahmoudi',
    title: 'Setar by Mahmoudi',
    slug: 'setar-mahmoudi',
    family: 'setar',
    shortDescription: 'Mulberry bowl · walnut neck · professional finish',
    description:
      'A beautifully finished Persian setar by Mahmoudi, combining carefully selected materials with precise construction and an elegant professional finish. The bowl is mulberry, paired with a walnut neck, and the instrument has been built with accurate measurements and clean workmanship, so it is comfortable and well balanced in the hands. Its clear, articulate sound makes it particularly enjoyable for traditional Persian music, whether for learning, regular practice or performance. The finish highlights the natural character of the wood while keeping a refined overall appearance. Comes with a hard case.',
    specs: {
      body: 'Mulberry',
      neck: 'Walnut',
      maker: 'Mahmoudi',
      condition: 'New',
      includes: 'Hard case',
    },
    photos: ['42', '41', '41 (5)', '41 (9)', '41 (1)'],
  },
  {
    _id: 'instrument-isfahan-tonbak-mehdi',
    title: 'Isfahan Tonbak by Mehdi',
    slug: 'isfahan-tonbak-mehdi',
    family: 'tonbak',
    shortDescription: 'Mulberry body · calfskin head · 28 cm',
    description:
      'A traditional Isfahan-style tonbak by Mehdi, with a carefully shaped mulberry body and a natural calfskin head. Mulberry is a well-established choice for Persian percussion, valued for its strength, resonance and attractive natural grain. The 28 cm head gives a versatile playing surface suited to the full range of traditional Persian rhythms and techniques, and the calfskin gives a responsive feel and the characteristic tonal possibilities of traditional tonbak playing. Comes with a protective case.',
    specs: {
      body: 'Mulberry',
      face: 'Calfskin, 28 cm',
      maker: 'Mehdi',
      condition: 'New',
      includes: 'Protective case',
    },
    photos: ['42 (9)'],
  },
  {
    _id: 'instrument-walnut-santur-9-bridges',
    title: 'Walnut Santur, 9 Bridges',
    slug: 'walnut-santur-9-bridges',
    family: 'santur',
    shortDescription: 'Walnut body · 9 kharak · mallets and tuning wrench',
    description:
      'A beautifully made Persian santur with a walnut body, built for a clear, full and resonant sound. The nine-kharak layout gives the traditional range and arrangement expected of a Persian santur, and the walnut gives it a warm, visually distinctive character. It comes with everything needed to start playing and looking after the instrument: two sets of mallets and a tuning wrench, plus a hard case for far better protection in storage and transport.',
    specs: {
      body: 'Walnut',
      condition: 'New',
      includes: 'Hard case, 2 sets of mallets, tuning wrench',
    },
    photos: ['38', '39', '38 (2)', '39 (3)', '39 (1)'],
  },
];

async function uploadPhoto(stamp: string) {
  const path = file(stamp);
  const asset = await client.assets.upload('image', createReadStream(path), {
    filename: basename(path),
  });
  return {
    _type: 'image',
    _key: asset._id.slice(-12),
    asset: { _type: 'reference', _ref: asset._id },
  };
}

async function main() {
  for (const l of listings) {
    console.log(`\n${l.title}: uploading ${l.photos.length} photo(s)…`);
    const photos = [];
    for (const stamp of l.photos) photos.push(await uploadPhoto(stamp));
    const doc = {
      _id: l._id,
      _type: 'instrument',
      title: l.title,
      slug: { _type: 'slug', current: l.slug },
      family: l.family,
      status: 'available',
      shortDescription: l.shortDescription,
      description: l.description,
      specs: l.specs,
      photos,
      publishedAt: new Date().toISOString(),
    };
    await client.createOrReplace(doc);
    console.log(`  created ${l._id}`);
  }
  console.log('\nDone.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
