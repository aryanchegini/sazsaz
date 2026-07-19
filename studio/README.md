# Saz Saz — Content Studio

The [Sanity](https://www.sanity.io/) Studio that powers the Saz Saz website. Two
document types are managed here:

- **Instrument** — pieces for sale: photos, specs, availability and an optional audio clip.
- **Repair job** — before/after restoration work shown on the Repairs page.

Content published here is read by the website at build time
(`../sazsazweb/src/lib/queries.ts`), and a publish triggers an automatic site rebuild.

## Develop

```bash
npm install
npm run dev        # studio at http://localhost:3333
```

Requires a `.env` with `SANITY_STUDIO_PROJECT_ID` and `SANITY_STUDIO_DATASET`
(see `.env.example`).

## Deploy

```bash
npm run deploy     # publishes to https://sazsaz.sanity.studio
```

## Schema

Document types live in `schemaTypes/`. The web app maps these fields in
`sazsazweb/src/lib/queries.ts`, so keep the two in sync when changing a schema.
