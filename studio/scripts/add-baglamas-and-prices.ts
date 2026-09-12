// One-off: Ostad's September 2026 price list and the five bağlamas, with photos
// from assets/catalogue/waiting/. Run from studio/:
//
//   npx sanity exec scripts/add-baglamas-and-prices.ts --with-user-token
//
// Re-runnable: bağlamas use fixed _ids (createOrReplace), prices are patches.

import { createReadStream } from 'node:fs';
import { basename, join } from 'node:path';
import { getCliClient } from 'sanity/cli';

const client = getCliClient({ apiVersion: '2024-01-01' });
const PHOTOS = join(process.cwd(), '..', 'assets', 'catalogue', 'waiting');

// Prices for listings already in Sanity. The santur has no price yet, so it
// shows "Enquire for price" until Ostad adds one in the studio.
const prices: Record<string, number> = {
  'instrument-tanbur-hossein-yari': 450,
  'instrument-setar-mahmoudi': 475,
  'instrument-isfahan-tonbak-mehdi': 445,
};

// Photo → listing mapping from Ostad: first photo = No. 5, second = No. 4, and
// so on down to fifth = No. 1.
const prepared =
  'Inspected and professionally prepared in my workshop before sale: strings replaced, tuning pegs checked and adjusted, and the instrument fully tuned and tested.';

const baglamas = [
  {
    _id: 'instrument-baglama-short-neck-walnut',
    title: 'Short-Neck Walnut Bağlama',
    slug: 'short-neck-walnut-baglama',
    price: 310,
    shortDescription: 'Walnut body · rosewood pegs · short neck',
    description: `A beautifully presented short-neck bağlama with a walnut body and rosewood tuning pegs. ${prepared} The walnut body gives it a distinctive natural appearance, and the rosewood pegs a traditional, elegant finish. A good choice for players looking for a well-prepared short-neck bağlama with a classic appearance and a comfortable playing setup.`,
    specs: {
      body: 'Walnut',
      neck: 'Short neck, rosewood tuning pegs',
      condition: 'Inspected and set up in workshop, new strings fitted',
      includes: 'Soft case, quality strings and pick wallet',
    },
    photo: 'fifth baglama.jpeg',
  },
  {
    _id: 'instrument-baglama-short-neck-mulberry',
    title: 'Short-Neck Mulberry Bağlama',
    slug: 'short-neck-mulberry-baglama',
    price: 310,
    shortDescription: 'Mulberry body · short neck',
    description: `A Turkish short-neck bağlama with a traditional mulberry body. ${prepared} Mulberry is a traditional choice for Turkish bağlamas and gives the instrument a distinctive natural character and appearance. Suitable for players looking for a traditional short-neck instrument that has already been carefully prepared and is ready to play.`,
    specs: {
      body: 'Mulberry',
      neck: 'Short neck',
      condition: 'Inspected and set up in workshop, new strings fitted',
      includes: 'Soft case and picks',
    },
    photo: 'fourth baglama.jpeg',
  },
  {
    _id: 'instrument-baglama-short-neck-mahogany-pickup',
    title: 'Short-Neck Mahogany Bağlama with Pickup',
    slug: 'short-neck-mahogany-baglama-pickup',
    price: 290,
    shortDescription: 'Mahogany body · rosewood pegs · built-in pickup',
    description: `A short-neck bağlama with a mahogany body, rosewood tuning pegs and a built-in pickup. ${prepared} The pickup makes it particularly practical for players who want the option of connecting to an amplifier or sound system for performance, and the mahogany body with rosewood pegs gives it a distinctive, attractive appearance.`,
    specs: {
      body: 'Mahogany',
      neck: 'Short neck, rosewood tuning pegs',
      condition: 'Inspected and set up in workshop, new strings fitted. Built-in pickup',
      includes: 'Soft case, picks and an extra set of strings',
    },
    photo: 'third baglama.jpeg',
  },
  {
    _id: 'instrument-baglama-short-neck-mulberry-2',
    title: 'Short-Neck Mulberry Bağlama',
    slug: 'short-neck-mulberry-baglama-2',
    price: 210,
    shortDescription: 'Mulberry body · short neck · repaired and set up',
    description:
      'A Turkish short-neck bağlama with a mulberry body. This instrument has been carefully inspected, repaired and prepared in my workshop before being offered for sale, with the necessary work carried out to make sure it is properly set up, tuned and ready for its new owner. A good opportunity for a player looking for an affordable short-neck bağlama that has received individual attention.',
    specs: {
      body: 'Mulberry',
      neck: 'Short neck',
      condition: 'Repaired and set up in workshop',
      includes: 'Soft case and picks',
    },
    photo: 'second baglama.jpeg',
  },
  {
    _id: 'instrument-baglama-long-neck-mulberry',
    title: 'Long-Neck Mulberry Bağlama',
    slug: 'long-neck-mulberry-baglama',
    price: 340,
    shortDescription: 'Mulberry body · long neck',
    description: `A Turkish long-neck bağlama made with mulberry wood. ${prepared} The long-neck design offers the extended fingerboard and playing range traditionally associated with long-neck bağlamas, an interesting choice for players who prefer the feel and possibilities of a longer neck. The natural character of the mulberry gives it a distinctive traditional appearance.`,
    specs: {
      body: 'Mulberry',
      neck: 'Long neck',
      condition: 'Inspected and set up in workshop, new strings fitted',
      includes: 'Soft case and picks',
    },
    photo: 'first baglama.jpeg',
  },
];

async function uploadPhoto(name: string) {
  const path = join(PHOTOS, name);
  const asset = await client.assets.upload('image', createReadStream(path), { filename: basename(path) });
  return { _type: 'image', _key: asset._id.slice(-12), asset: { _type: 'reference', _ref: asset._id } };
}

async function main() {
  for (const [id, price] of Object.entries(prices)) {
    await client.patch(id).set({ price }).commit();
    console.log(`price £${price} → ${id}`);
  }

  // Listed in Ostad's order (No. 1 first), so publishedAt steps back a minute
  // per item and "newest first" keeps that order.
  const now = Date.now();
  for (const [i, b] of baglamas.entries()) {
    console.log(`\n${b.title}: uploading photo…`);
    const photo = await uploadPhoto(b.photo);
    await client.createOrReplace({
      _id: b._id,
      _type: 'instrument',
      title: b.title,
      slug: { _type: 'slug', current: b.slug },
      family: 'saz',
      status: 'available',
      price: b.price,
      shortDescription: b.shortDescription,
      description: b.description,
      specs: b.specs,
      photos: [photo],
      publishedAt: new Date(now - i * 60_000).toISOString(),
    });
    console.log(`  created ${b._id}`);
  }
  console.log('\nDone.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
