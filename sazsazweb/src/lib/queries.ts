import { sanityClient, sanityConfigured } from './sanity';
import {
  instruments as mockInstruments,
  availableInstruments as mockAvailable,
  pastInstruments as mockPast,
} from '../data/instruments';
import type { Instrument } from '../data/instruments';
import { mockRepairs } from '../data/repairs';
import type { RepairJob } from '../data/repairs';

// Shape returned from Sanity — mapped to the same Instrument type
function fromSanity(doc: Record<string, unknown>): Instrument {
  return {
    title:            doc.title as string,
    slug:             doc.slug as string,
    family:           doc.family as Instrument['family'],
    isAccessory:      (doc.isAccessory as boolean | undefined) ?? false,
    status:           doc.status as Instrument['status'],
    shortDescription: (doc.shortDescription as string) ?? '',
    price:            doc.price as number | undefined,
    quantity:         doc.quantity as number | undefined,
    description:      (doc.description as string) ?? '',
    specs:            (doc.specs as Instrument['specs']) ?? {},
    audioClip:        doc.audioClipUrl as string | undefined,
    demoVideo:        doc.demoVideoUrl as string | undefined,
    soldYear:         doc.soldYear as number | undefined,
    publishedAt:      doc.publishedAt as string,
    // Attach raw Sanity image array so components can call urlFor()
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    photos:           doc.photos as any,
  };
}

export async function getAllAvailable(): Promise<Instrument[]> {
  if (!sanityConfigured) return mockAvailable;
  const docs = await sanityClient.fetch<Record<string, unknown>[]>(`
    *[_type == "instrument" && status == "available"]
    | order(publishedAt desc) {
      title,
      "slug": slug.current,
      family,
      isAccessory,
      status,
      shortDescription,
      price,
      quantity,
      photos,
      publishedAt
    }
  `);
  return docs.map(fromSanity);
}

export async function getAllPast(): Promise<Instrument[]> {
  if (!sanityConfigured) return mockPast;
  const docs = await sanityClient.fetch<Record<string, unknown>[]>(`
    *[_type == "instrument" && status == "sold"]
    | order(soldYear desc) {
      title,
      "slug": slug.current,
      family,
      isAccessory,
      status,
      shortDescription,
      price,
      quantity,
      soldYear,
      photos
    }
  `);
  return docs.map(fromSanity);
}

export async function getAllSlugs(): Promise<string[]> {
  if (!sanityConfigured) return mockInstruments.map((i) => i.slug);
  // Reserved pieces are hidden entirely, so don't generate their pages either
  // (a reserved slug 404s until it flips back to available or moves to sold).
  const docs = await sanityClient.fetch<{ slug: string }[]>(`
    *[_type == "instrument" && status != "reserved"] { "slug": slug.current }
  `);
  return docs.map((d) => d.slug);
}

export async function getInstrumentBySlug(slug: string): Promise<Instrument | null> {
  if (!sanityConfigured) return mockInstruments.find((i) => i.slug === slug) ?? null;
  const doc = await sanityClient.fetch<Record<string, unknown> | null>(`
    *[_type == "instrument" && slug.current == $slug][0] {
      title,
      "slug": slug.current,
      family,
      isAccessory,
      status,
      shortDescription,
      price,
      quantity,
      description,
      photos,
      "audioClipUrl": audioClip.asset->url,
      "demoVideoUrl": demoVideo.asset->url,
      specs,
      soldYear,
      publishedAt
    }
  `, { slug });
  return doc ? fromSanity(doc) : null;
}

export async function getRepairs(): Promise<RepairJob[]> {
  if (!sanityConfigured) return mockRepairs;
  const docs = await sanityClient.fetch<Record<string, unknown>[]>(`
    *[_type == "repair"] | order(year desc) {
      title,
      year,
      description,
      // Jobs published before multi-photo support have a single beforeImage /
      // afterImage instead of the arrays; wrap those so the page sees one shape.
      "beforePhotos": select(
        count(beforePhotos) > 0 => beforePhotos,
        defined(beforeImage)    => [beforeImage],
        []
      ),
      "afterPhotos": select(
        count(afterPhotos) > 0 => afterPhotos,
        defined(afterImage)    => [afterImage],
        []
      )
    }
  `);
  return docs.map((d) => ({
    title:        d.title as string,
    year:         d.year as number,
    description:  d.description as string | undefined,
    beforePhotos: (d.beforePhotos ?? []) as RepairJob['beforePhotos'],
    afterPhotos:  (d.afterPhotos ?? []) as RepairJob['afterPhotos'],
  }));
}

export interface Testimonial {
  quote: string;
  name: string;
}

export async function getTestimonials(): Promise<Testimonial[]> {
  // No mock fallback on purpose — an empty list hides the section entirely,
  // which is what we want until Ostad has copied his Google reviews across.
  if (!sanityConfigured) return [];
  return sanityClient.fetch<Testimonial[]>(`
    *[_type == "testimonial"]
    | order(coalesce(order, 999) asc) {
      quote,
      name
    }
  `);
}

export async function getFeaturedInstruments(count = 3): Promise<Instrument[]> {
  if (!sanityConfigured) return mockAvailable.slice(0, count);
  const docs = await sanityClient.fetch<Record<string, unknown>[]>(`
    *[_type == "instrument" && status == "available"]
    | order(publishedAt desc) [0...$count] {
      title,
      "slug": slug.current,
      family,
      isAccessory,
      status,
      shortDescription,
      price,
      quantity,
      photos,
      publishedAt
    }
  `, { count });
  return docs.map(fromSanity);
}
