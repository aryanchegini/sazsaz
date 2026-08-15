import { defineField, defineType } from 'sanity';

// Repair / restoration jobs shown in the "Past work" before-and-after gallery on
// the Repairs page. Fields map 1:1 to getRepairs() in sazsazweb/src/lib/queries.ts.
export default defineType({
  name: 'repair',
  title: 'Repair job',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      description: 'e.g. "Tar · skin replaced, finish restored"',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'year',
      title: 'Year',
      type: 'number',
      description: 'The year the work was done. Newest shows first.',
      validation: (rule) => rule.required().min(1980).max(new Date().getFullYear()),
    }),
    defineField({
      name: 'description',
      title: 'Description (optional)',
      type: 'text',
      rows: 3,
      description:
        'A short note on what the job involved. This is prose, so instrument names ' +
        'stay lowercase — "the tar had a new skin fitted", not "the Tar".',
    }),
    defineField({
      name: 'beforePhotos',
      title: 'Before photos',
      type: 'array',
      of: [{ type: 'image', options: { hotspot: true } }],
      description:
        'The first photo is shown large; any others appear as thumbnails beneath it. One is enough.',
      validation: (rule) => rule.min(1).error('Add at least one "before" photo.'),
    }),
    defineField({
      name: 'afterPhotos',
      title: 'After photos',
      type: 'array',
      of: [{ type: 'image', options: { hotspot: true } }],
      description:
        'The first photo is shown large; any others appear as thumbnails beneath it. One is enough.',
      validation: (rule) => rule.min(1).error('Add at least one "after" photo.'),
    }),

    // Superseded by the arrays above. Kept so jobs published before the change
    // keep their photos — the site falls back to these when the array is empty.
    // Hidden once empty, so new jobs never see them.
    defineField({
      name: 'beforeImage',
      title: 'Before photo (legacy — move it into "Before photos")',
      type: 'image',
      options: { hotspot: true },
      hidden: ({ value }) => !value,
    }),
    defineField({
      name: 'afterImage',
      title: 'After photo (legacy — move it into "After photos")',
      type: 'image',
      options: { hotspot: true },
      hidden: ({ value }) => !value,
    }),
  ],
  orderings: [
    {
      title: 'Newest first',
      name: 'yearDesc',
      by: [{ field: 'year', direction: 'desc' }],
    },
  ],
  preview: {
    select: { title: 'title', year: 'year', media: 'afterPhotos.0', legacyMedia: 'afterImage' },
    prepare: ({ title, year, media, legacyMedia }) => ({
      title,
      subtitle: year ? String(year) : undefined,
      media: media ?? legacyMedia,
    }),
  },
});
