import { defineField, defineType } from 'sanity';

// Instruments for sale. Fields here map 1:1 to the GROQ queries in the website
// (sazsazweb/src/lib/queries.ts) — keep the field names in sync if you change them.
export default defineType({
  name: 'instrument',
  title: 'Instrument',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      description:
        'Short and label-like, e.g. "Brown Tar" or "Mulberry Tar". Capitals are ' +
        'right here; it is a title. Keep the detail for the description and specs.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug (web address)',
      type: 'slug',
      description: 'Click "Generate" to make one from the title.',
      options: { source: 'title', maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'family',
      title: 'Instrument type (or the instrument an accessory goes with)',
      type: 'string',
      options: {
        list: [
          { title: 'Tar', value: 'tar' },
          { title: 'Setar', value: 'setar' },
          { title: 'Tanbur', value: 'tanbur' },
          { title: 'Santur', value: 'santur' },
          { title: 'Tonbak', value: 'tonbak' },
          { title: 'Daf', value: 'daf' },
          { title: 'Saz / Bağlama', value: 'saz' },
          { title: 'Kamancheh', value: 'kamancheh' },
          { title: 'Other', value: 'other' },
        ],
        layout: 'dropdown',
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'isAccessory',
      title: 'Accessory',
      type: 'boolean',
      initialValue: false,
      description:
        'Tick for cases, strings, mezrabs and the like. It then shows under Accessories as well as under the instrument chosen above (pick "Other" if it goes with none in particular).',
    }),
    defineField({
      name: 'status',
      title: 'Availability',
      type: 'string',
      initialValue: 'available',
      description:
        'Available and Reserved both show in the main list. Choosing "Sold" automatically moves the piece to the "Past instruments" archive.',
      options: {
        list: [
          { title: 'Available', value: 'available' },
          { title: 'Reserved', value: 'reserved' },
          { title: 'Sold', value: 'sold' },
        ],
        layout: 'radio',
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'price',
      title: 'Price (£)',
      type: 'number',
      description:
        'Whole pounds, e.g. 475. Leave empty to show "Enquire for price" instead of a figure.',
      validation: (rule) => rule.min(0).integer(),
    }),
    defineField({
      name: 'quantity',
      title: 'Quantity in stock',
      type: 'number',
      initialValue: 1,
      description:
        'How many of this instrument you have. Leave at 1 for a one-off piece; ' +
        'anything above 1 shows as e.g. "3 in stock" on the site. When the last ' +
        'one goes, set Availability to "Sold".',
      validation: (rule) => rule.min(1).integer(),
    }),
    defineField({
      name: 'shortDescription',
      title: 'Short description',
      type: 'string',
      description:
        'One line shown on the card, e.g. "Mulberry body · walnut neck". ' +
        'Instrument names stay lowercase here: "a mulberry tar", not "a mulberry Tar".',
    }),
    defineField({
      name: 'description',
      title: 'Full description',
      type: 'text',
      rows: 4,
      description:
        'A short paragraph: where it came from, what was done to it, who it would suit. ' +
        'This is prose, so instrument names stay lowercase: "this tar came from Iran", ' +
        'not "this Tar came from Iran".',
    }),
    defineField({
      name: 'photos',
      title: 'Photos',
      type: 'array',
      description: 'The first photo is the main image. Add up to 5.',
      of: [{ type: 'image', options: { hotspot: true } }],
    }),
    defineField({
      name: 'audioClip',
      title: 'Audio clip (optional)',
      type: 'file',
      description: 'A short sound sample of the instrument being played.',
      options: { accept: 'audio/*' },
    }),
    defineField({
      name: 'demoVideo',
      title: 'Demo video (optional)',
      type: 'file',
      description:
        'A short clip of the instrument being played. Use MP4 (H.264), ideally under a minute and under 30 MB. ' +
        'iPhone .mov files may not play for every visitor, so export as MP4 first.',
      options: { accept: 'video/mp4,video/webm' },
    }),
    defineField({
      name: 'specs',
      title: 'Specifications',
      type: 'object',
      options: { collapsible: true, collapsed: false },
      fields: [
        {
          name: 'origin',
          title: 'Made in',
          type: 'string',
          description:
            'The country the instrument was made in, e.g. "Türkiye" or "Iran". ' +
            'Shown next to the title and in the specifications. Always fill this in ' +
            'for bağlamas, so buyers can see straight away they are made in Türkiye.',
        },
        { name: 'body', title: 'Body', type: 'string' },
        { name: 'neck', title: 'Neck', type: 'string' },
        { name: 'face', title: 'Face', type: 'string' },
        { name: 'maker', title: 'Maker', type: 'string' },
        { name: 'condition', title: 'Condition', type: 'string' },
        { name: 'includes', title: 'Includes', type: 'string' },
      ],
    }),
    defineField({
      name: 'soldYear',
      title: 'Year sold',
      type: 'number',
      description: 'Shown in the archive. Only needed once the piece is marked Sold.',
    }),
    defineField({
      name: 'publishedAt',
      title: 'Date listed',
      type: 'datetime',
      description: 'Newest listings show first. Defaults to now.',
      initialValue: () => new Date().toISOString(),
    }),
  ],
  orderings: [
    {
      title: 'Newest first',
      name: 'publishedAtDesc',
      by: [{ field: 'publishedAt', direction: 'desc' }],
    },
  ],
  preview: {
    select: { title: 'title', subtitle: 'family', media: 'photos.0' },
  },
});
