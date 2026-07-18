# Saz Saz — Content Studio

This is the CMS where Ostad adds and edits content. It has two things he can create:

- **Instrument** — pieces for sale (with photos, specs, availability, an optional audio clip)
- **Repair job** — before-and-after restoration jobs shown on the Repairs page

Both appear on the website automatically. The website reads from the same Sanity
project — see `sazsazweb/src/lib/queries.ts`.

---

## One-time setup

You need a free Sanity account and project first. See `SANITY-SETUP.md` in the
repo root for the click-by-click. Once you have a **project ID**:

1. Copy the env file and paste your ID:
   ```bash
   cd studio
   cp .env.example .env
   # edit .env and set SANITY_STUDIO_PROJECT_ID
   ```
2. Also add the same ID to the website: `sazsazweb/.env` →
   `SANITY_PROJECT_ID=<your-id>`.
3. Install and run:
   ```bash
   npm install
   npm run dev
   ```
   The studio opens at http://localhost:3333.

## Putting the studio online (so Ostad can use it anywhere)

```bash
npm run deploy
```

This publishes it to **https://sazsaz.sanity.studio** — Ostad logs in there with
the email you invite, adds instruments and repairs, and they appear on the live site.

## Inviting Ostad

In https://sanity.io/manage → your project → **Members** → invite his email.
He can be an "Editor" (add/edit content, no billing access).
