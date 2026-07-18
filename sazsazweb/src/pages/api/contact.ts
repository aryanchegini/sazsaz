import type { APIRoute } from 'astro';

// This endpoint is server-rendered on demand (the rest of the site is static).
export const prerender = false;

const RESEND_ENDPOINT = 'https://api.resend.com/emails';

// Where enquiries are delivered, and who they come "from".
// CONTACT_TO defaults to Ostad's inbox; CONTACT_FROM must be a Resend-verified
// sender. Until the sazsaz.com domain is verified in Resend, Resend's shared
// "onboarding@resend.dev" address works but only delivers to the account owner.
const TO_ADDRESS   = import.meta.env.CONTACT_TO   ?? 'saz.saz89@yahoo.co.uk';
const FROM_ADDRESS = import.meta.env.CONTACT_FROM ?? 'Saz Saz <onboarding@resend.dev>';
const RESEND_API_KEY = import.meta.env.RESEND_API_KEY;

function redirect(path: string) {
  return new Response(null, { status: 303, headers: { Location: path } });
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export const POST: APIRoute = async ({ request }) => {
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return redirect('/contact?error=1');
  }

  // Honeypot: real users never fill the hidden _honey field. Bots do — drop them
  // silently with a "success" so they don't retry.
  if ((form.get('_honey') as string)?.trim()) {
    return redirect('/contact?sent=1');
  }

  const name    = (form.get('name')    as string ?? '').trim();
  const email   = (form.get('email')   as string ?? '').trim();
  const subject = (form.get('subject') as string ?? '').trim();
  const message = (form.get('message') as string ?? '').trim();

  // Minimal validation — name, a plausible email, and a message are required.
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (!name || !emailOk || !message) {
    return redirect('/contact?error=1');
  }

  if (!RESEND_API_KEY) {
    console.error('[contact] RESEND_API_KEY is not set — cannot send enquiry.');
    return redirect('/contact?error=1');
  }

  const subjectLine = subject
    ? `Saz Saz enquiry: ${subject}`
    : `Saz Saz enquiry from ${name}`;

  const html = `
    <h2>New enquiry from the Saz Saz website</h2>
    <p><strong>Name:</strong> ${escapeHtml(name)}</p>
    <p><strong>Email:</strong> ${escapeHtml(email)}</p>
    ${subject ? `<p><strong>About:</strong> ${escapeHtml(subject)}</p>` : ''}
    <p><strong>Message:</strong></p>
    <p style="white-space:pre-wrap;">${escapeHtml(message)}</p>
  `;

  try {
    const res = await fetch(RESEND_ENDPOINT, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: FROM_ADDRESS,
        to: [TO_ADDRESS],
        reply_to: email,
        subject: subjectLine,
        html,
      }),
    });

    if (!res.ok) {
      console.error('[contact] Resend error:', res.status, await res.text());
      return redirect('/contact?error=1');
    }
  } catch (err) {
    console.error('[contact] Failed to send enquiry:', err);
    return redirect('/contact?error=1');
  }

  return redirect('/contact?sent=1');
};
