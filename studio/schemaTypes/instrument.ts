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
      title: 'Instrument type',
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
      name: 'specs',
      title: 'Specifications',
      type: 'object',
      options: { collapsible: true, collapsed: false },
      fields: [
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
