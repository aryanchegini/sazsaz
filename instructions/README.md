# Saz Saz handoff package

This is the package to hand off to Claude Code (or any developer/AI agent) to build the website. Everything they need is in here.

## What's in this folder

- **`BRIEF.md`** — the main project brief. Claude Code reads this first.
- **`wireframes/`** — 7 PNG wireframes (green palette, the one we picked) showing the layout of every page.
- **`reference/styles.css`** — the design tokens (colours, type) extracted from the wireframe build. Copy these values into the real project so the design matches exactly.

## How to use this

1. **Make a new directory on your laptop** for the project (e.g. `~/code/saz-saz`).
2. **Copy this whole handoff folder into it** (or unzip it).
3. **Open a terminal** in that directory.
4. **Start Claude Code** with `claude`.
5. **First message to Claude Code:**
   > Read `BRIEF.md` in this directory. Then look at the wireframes in `wireframes/` to understand the layout. Then look at `reference/styles.css` for the exact colours and type. Once you've read all three, summarise back to me what you understand about the project, and confirm you're ready to start with step 1 of the build order.

That last bit (asking it to summarise back) is the cheap way to catch misunderstandings before any code gets written. If the summary sounds off, correct it before letting it scaffold anything.

## A few specific things to flag to Claude Code at the start

These are things that are easy to miss from the brief alone:

- **It's Astro, not Next.js.** The brief says so but worth saying twice — Claude Code sometimes defaults to Next.
- **Don't build the Sanity Studio in the website repo.** Studio lives in a separate folder; only the *client* (reading from Sanity) goes in the website.
- **Build with hardcoded sample data first**, swap to Sanity later (step 5 → 6 in the brief). This is way faster than fighting CMS schemas before the layout is settled.
- **The wireframes are wireframes, not final designs.** Real photos and real text replace the placeholder boxes and Lorem-ish content. Don't ship dashed-border placeholders to production.

## Once it's running

The first few hours, expect Claude Code to:
1. Scaffold the Astro project
2. Set up Tailwind, fonts, design tokens
3. Build the shared header/footer/logo components
4. Build the Home page first as a proof the design tokens are right

Stop and review at that point. If the Home page looks like the wireframe, the rest will fall into place. If it doesn't, the design system is wrong and fixing it now is way cheaper than fixing it after 6 more pages.

## Things you'll need to provide later (not Claude Code's job)

- Real photos from Ostad (workshop, instruments, before/after)
- The content text from Ostad (teaching philosophy, repairs list, first-month paragraph, etc.)
- The real logo (commission a calligrapher, or design separately)
- Sanity account credentials (project ID, dataset, API token) — you'll set these up before step 6
- A Resend or similar account for the contact form email
- Ostad's PayPal email for the payment button
- The DNS swap at the very end (transfer sazsaz.com from the WordPress host to Vercel)

Good luck. Save this brief — you'll re-read it whenever you context-switch back to this project.
