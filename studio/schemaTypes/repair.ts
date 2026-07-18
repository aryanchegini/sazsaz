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
      description: 'A short note on what the job involved.',
    }),
    defineField({
      name: 'beforeImage',
      title: 'Before photo',
      type: 'image',
      options: { hotspot: true },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'afterImage',
      title: 'After photo',
      type: 'image',
      options: { hotspot: true },
      validation: (rule) => rule.required(),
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
    select: { title: 'title', subtitle: 'year', media: 'afterImage' },
  },
});
