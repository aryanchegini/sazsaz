import { defineField, defineType } from 'sanity';

// Student and customer quotes shown on the homepage. Most of these are copied
// across from the Google Maps reviews — paste the review text as written and
// put the reviewer's first name in "Name". Fields map 1:1 to getTestimonials()
// in sazsazweb/src/lib/queries.ts.
export default defineType({
  name: 'testimonial',
  title: 'Testimonial',
  type: 'document',
  fields: [
    defineField({
      name: 'quote',
      title: 'Quote',
      type: 'text',
      rows: 4,
      description:
        'The review exactly as it was written — do not reword it. If one is too ' +
        'long, cut from it and mark the cut with an ellipsis, but never change ' +
        'the words that remain. Do not add quotation marks; the page adds those.',
      validation: (rule) => rule.required().max(500),
    }),
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      description: 'First name, or first name and surname initial — e.g. "Sara" or "Sara M."',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'order',
      title: 'Order',
      type: 'number',
      description: 'Lowest number shows first. Leave blank and it goes to the end.',
    }),
  ],
  orderings: [
    {
      title: 'Display order',
      name: 'orderAsc',
      by: [{ field: 'order', direction: 'asc' }],
    },
  ],
  preview: {
    select: { title: 'name', subtitle: 'quote' },
  },
});
