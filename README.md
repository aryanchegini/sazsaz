<p align="center">
  <img src="sazsazweb/public/favicon.svg" alt="Saz Saz" width="88" />
</p>

<h1 align="center">Saz Saz</h1>

<p align="center">
  Persian music school in north London —<br/>
  lessons, instruments for sale, and instrument repairs.
</p>

## Structure

This repository holds two projects:

| Path         | What it is                                                        |
| ------------ | ----------------------------------------------------------------- |
| `sazsazweb/` | The website — [Astro](https://astro.build) static site, deployed on Vercel. |
| `studio/`    | The CMS — [Sanity](https://www.sanity.io) Studio where content is managed.  |

The website reads published content from Sanity at build time. When content is
published in the studio, a webhook triggers Vercel to rebuild, so the live site
stays up to date automatically.

## Getting started

Each project has its own README with setup and commands:

```bash
cd sazsazweb && npm install && npm run dev   # website  → http://localhost:4321
cd studio    && npm install && npm run dev   # studio   → http://localhost:3333
```

Both need environment variables — copy each `.env.example` to `.env` and fill in
the values (Sanity project ID, dataset, and — for the website — the Resend contact
form key). Real `.env` files are never committed.

## Tech

- **Website:** Astro, TypeScript, Tailwind CSS, Vercel adapter
- **CMS:** Sanity
- **Contact form:** Resend (serverless endpoint at `sazsazweb/src/pages/api/contact.ts`)
