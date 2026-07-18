# Saz Saz — going live checklist

Three things need accounts/keys that only you can create. Each one is a paste-in;
the code is already written and waiting for the value.

---

## 1. Sanity (the CMS Ostad edits)

**What it does:** gives Ostad a login where he adds instruments *and* repair jobs
(before/after photos + description), which appear on the site automatically.

1. Go to <https://sanity.io> → sign up (free).
2. Create a new project. Name it **Saz Saz**. Dataset: **production** (the default).
3. Open <https://sanity.io/manage>, click the project, and copy the **Project ID**
   (a short string like `abc12xyz`).
4. Paste it in **two** places:
   - `studio/.env` → `SANITY_STUDIO_PROJECT_ID=abc12xyz`  (copy from `studio/.env.example`)
   - `sazsazweb/.env` → `SANITY_PROJECT_ID=abc12xyz`  (copy from `sazsazweb/.env.example`)
5. Start the studio:
   ```bash
   cd studio
   npm install
   npm run dev        # opens http://localhost:3333
   ```
6. When it looks good, publish it so Ostad can use it from anywhere:
   ```bash
   npm run deploy     # → https://sazsaz.sanity.studio
   ```
7. Invite Ostad: sanity.io/manage → project → **Members** → add his email as **Editor**.

Until a project ID is set, the website keeps showing the built-in sample content —
nothing breaks.

---

## 2. Resend (so the contact form emails Ostad)

**What it does:** when someone submits the contact form, the message is emailed to
Ostad's inbox.

1. Go to <https://resend.com> → sign up (free tier is plenty).
2. **API Keys** → create one → copy it (starts with `re_`).
3. Add it to `sazsazweb/.env`: `RESEND_API_KEY=re_...`
4. (Optional but recommended) In Resend, **verify the domain** sazsaz.com so emails
   come from `hello@sazsaz.com` instead of the shared address. Then set
   `CONTACT_FROM="Saz Saz <hello@sazsaz.com>"`.

Until the key is set, the form shows a friendly "please email me directly" error
instead of sending.

---

## 3. Vercel (hosting)

The site is already configured for Vercel (adapter installed, contact form runs as a
serverless function).

1. Go to <https://vercel.com> → sign up → **Import** the project (point it at the
   `sazsazweb` folder).
2. In the Vercel project **Settings → Environment Variables**, add the same values
   from `sazsazweb/.env` (`SANITY_PROJECT_ID`, `RESEND_API_KEY`, `CONTACT_TO`,
   `CONTACT_FROM`).
3. Deploy. You'll get a temporary URL to share with Ostad. Swap DNS to sazsaz.com
   at the very end.
