import { Resend } from 'resend';
import { insertSubmission } from '@/lib/db';
import { getSiteContact } from '@/lib/site-contact';
import { siteConfig } from '@/lib/site-config';

export async function POST(req: Request) {
  let body: {
    name?: string;
    email?: string;
    service?: string;
    message?: string;
    locale?: string;
  };
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false }, { status: 400 });
  }

  const name = String(body.name ?? '').trim();
  const email = String(body.email ?? '').trim();
  const service = String(body.service ?? '').trim();
  const message = String(body.message ?? '').trim();
  const locale = String(body.locale ?? 'de').trim() || 'de';

  if (!name || !email || !message) {
    return Response.json({ ok: false }, { status: 400 });
  }

  try {
    await insertSubmission({ name, email, service, message, locale });
  } catch (e) {
    console.error('contact db', e);
    return Response.json({ ok: false, error: 'storage' }, { status: 503 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM;
  const inbox = process.env.CONTACT_INBOX?.trim();
  const siteContact = await getSiteContact();
  const to = inbox || siteContact.email || siteConfig.email;

  if (!apiKey || !from) {
    return Response.json({ ok: true, emailSent: false });
  }

  const resend = new Resend(apiKey);

  try {
    const { error } = await resend.emails.send({
      from,
      to: [to],
      replyTo: email,
      subject: `Projektanfrage: ${service || 'Anfrage'}`,
      text: [
        `Name: ${name}`,
        `E-Mail: ${email}`,
        `Thema: ${service}`,
        `Sprache / locale: ${locale}`,
        '',
        message,
      ].join('\n'),
    });

    if (error) {
      console.error('Resend error', error);
      return Response.json({ ok: true, emailSent: false });
    }
    return Response.json({ ok: true, emailSent: true });
  } catch (e) {
    console.error(e);
    return Response.json({ ok: true, emailSent: false });
  }
}
