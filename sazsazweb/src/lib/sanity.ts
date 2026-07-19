import { createClient } from '@sanity/client';
import { createImageUrlBuilder as imageUrlBuilder } from '@sanity/image-url';
import type { SanityImageSource } from '@sanity/image-url';

const projectId = import.meta.env.SANITY_PROJECT_ID;
const dataset   = import.meta.env.SANITY_DATASET ?? 'production';

export const sanityConfigured = Boolean(projectId && projectId !== 'placeholder');

export const sanityClient = createClient({
  projectId: projectId ?? 'placeholder',
  dataset,
  apiVersion: '2024-01-01',
  // Fetch fresh from the API, not the CDN. This is a static site: content is
  // read once at build time, so the CDN cache buys nothing — and its few-second
  // lag behind a publish would otherwise race the deploy-hook build, baking in
  // stale content when Ostad publishes.
  useCdn: false,
});

const builder = imageUrlBuilder(sanityClient);

export function urlFor(source: SanityImageSource) {
  return builder.image(source);
}
