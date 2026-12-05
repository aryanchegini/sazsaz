// Bağlama (saz) setup copy — Ostad's "Professionally Prepared Bağlamas" text,
// shown beside the enquire button on saz product pages. See BaglamaSetup.astro.
//
// This was previously keyed by language, with a Turkish translation alongside,
// for a language switcher that is no longer planned. The site is English only.

export const baglamaSetup: string[] = [
  "Every bağlama I sell is made in Türkiye, then personally inspected and set up in my London workshop before it's listed: factory strings replaced with quality strings, frets positioned for accurate intonation, tuning pegs adjusted for smooth and reliable tuning, and the bridge checked and replaced where needed. It leaves fully tuned and tested.",
  'Many instruments are sold exactly as they leave the factory. With more than 20 years repairing and restoring string instruments, and violin-making training in Cambridge, I approach each one as a luthier rather than a seller, so that it feels comfortable, sounds its best, and inspires confidence from the very first note.',
];

// Ostad's fuller "Professionally Prepared Bağlamas" page copy, shown on the shop
// page under the listings when the Bağlama category is selected (and only when
// there is at least one bağlama listed). See shop/index.astro.
export const baglamaCategory = {
  heading: 'Turkish bağlamas, made in Türkiye',
  intro: [
    'Our bağlamas are made in Türkiye, reflecting the rich tradition of Turkish instrument making.',
    'A good instrument is more than the name on its label. What truly matters is how it has been prepared before it reaches the player.',
    'Every bağlama offered by Saz Saz is personally inspected and professionally set up in my workshop before it is made available for sale. With more than 20 years of experience repairing and restoring string instruments, together with formal violin-making training in Cambridge, I approach each instrument as a luthier rather than simply as a retailer.',
    'Factory strings are replaced with quality strings, the fret positions are checked for accurate intonation, the tuning pegs are adjusted for smooth and reliable tuning, and the bridge is inspected and replaced if necessary. The instrument is then fully tuned, played and tested to make sure it is comfortable to play and performing as it should.',
    'Many bağlamas are sold exactly as they leave the factory. I believe every instrument deserves individual attention before it reaches the player. My goal is simple: a well-prepared instrument that plays comfortably, stays in tune reliably, sounds its best, and is ready to enjoy from the moment you receive it.',
  ],
  available: [
    'Each bağlama above has been personally selected, inspected and prepared in my workshop. Select an instrument for detailed photographs, specifications and further information.',
  ],
  helpHeading: 'Need help choosing?',
  // Rendered as: helpBefore <a>helpLink</a> helpAfter
  helpBefore: 'If you are not sure which bağlama is right for you, please',
  helpLink: 'get in touch',
  helpAfter: '. I will be happy to discuss the instruments available and help you choose one that suits your playing level, musical style and requirements.',
};
