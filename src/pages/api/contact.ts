import type { APIRoute } from 'astro';

export const prerender = false;

interface ContactPayload {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
  website?: string; // honeypot
  locale?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const POST: APIRoute = async ({ request }) => {
  try {
    const contentType = request.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      return new Response(
        JSON.stringify({ ok: false, error: 'Unsupported content type.' }),
        { status: 415, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const body = (await request.json()) as ContactPayload;

    // Honeypot spam protection: silently succeed without forwarding if filled
    if (body.website && body.website.trim().length > 0) {
      return new Response(
        JSON.stringify({ ok: true, delivered: true }),
        { status: 200, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const name = (body.name ?? '').trim();
    const email = (body.email ?? '').trim();
    const subject = (body.subject ?? '').trim();
    const message = (body.message ?? '').trim();

    const errors: Record<string, string> = {};
    if (name.length < 2 || name.length > 120) {
      errors.name = 'invalid_name';
    }
    if (!EMAIL_RE.test(email) || email.length > 180) {
      errors.email = 'invalid_email';
    }
    if (subject.length < 3 || subject.length > 200) {
      errors.subject = 'invalid_subject';
    }
    if (message.length < 10 || message.length > 5000) {
      errors.message = 'invalid_message';
    }

    if (Object.keys(errors).length > 0) {
      return new Response(
        JSON.stringify({ ok: false, errors }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // Optional external delivery via Resend or Formspree
    const resendKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_TO_EMAIL;
    const fromEmail = process.env.CONTACT_FROM_EMAIL || 'portfolio@resend.dev';
    const formspreeEndpoint = process.env.FORMSPREE_ENDPOINT;

    if (resendKey && toEmail) {
      const resendRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: email,
          subject: `[Portfolio] ${subject}`,
          text: `From: ${name} <${email}>\n\n${message}`,
        }),
      });

      if (!resendRes.ok) {
        return new Response(
          JSON.stringify({ ok: false, error: 'delivery_failed' }),
          { status: 502, headers: { 'Content-Type': 'application/json' } }
        );
      }

      return new Response(
        JSON.stringify({ ok: true, delivered: true }),
        { status: 200, headers: { 'Content-Type': 'application/json' } }
      );
    }

    if (formspreeEndpoint) {
      const formRes = await fetch(formspreeEndpoint, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, email, subject, message }),
      });

      if (!formRes.ok) {
        return new Response(
          JSON.stringify({ ok: false, error: 'delivery_failed' }),
          { status: 502, headers: { 'Content-Type': 'application/json' } }
        );
      }

      return new Response(
        JSON.stringify({ ok: true, delivered: true }),
        { status: 200, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // Validated gracefully even when no external mail provider env var is configured yet
    return new Response(
      JSON.stringify({ ok: true, delivered: false }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  } catch {
    return new Response(
      JSON.stringify({ ok: false, error: 'server_error' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
};
