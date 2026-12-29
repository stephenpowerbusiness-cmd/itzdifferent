import { NextResponse } from 'next/server';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    const lead = await req.json();

    await Promise.all([
      resend.emails.send({
        from: 'Itz Different <hello@itzdifferent.com.au>',
        to: 'stephen.power.business@gmail.com',
        subject: `New Founding 5 Lead: ${lead.business_name || lead.full_name}`,
        text: [
          `Name: ${lead.full_name}`,
          `Business: ${lead.business_name}`,
          `ABN: ${lead.abn || 'N/A'}`,
          `Email: ${lead.email}`,
          `Blueprint: ${lead.blueprint_choice}`,
          `Tier: ${lead.package_tier}`,
          '',
          `Brief:`,
          `${lead.project_brief}`,
        ].join('\n'),
      }),
      resend.emails.send({
        from: 'Stephen Power | Itz Different <hello@itzdifferent.com.au>',
        to: lead.email,
        subject: 'Your $0 Upfront Founding 5 Staging Build — Itz Different',
        text: [
          `Hi ${lead.full_name},`,
          '',
          `Your Founding 5 staging request for ${lead.business_name || 'your project'} is locked in.`,
          '',
          `We operate a 100% email and live-link production desk—no sales calls, no long meetings, and zero upfront payment.`,
          '',
          `To get your Phase 1 staging build started, simply reply to this email with anything you have on hand:`,
          `1. Your logo (or let us know if you need clean text branding for now)`,
          `2. Preferred brand colours (or we can match your industry standard)`,
          `3. Any existing website, social links, or rough notes on what you want featured`,
          '',
          `Once we have that, we will build your working Phase 1 preview and email your private staging link within 48–72 hours.`,
          '',
          `Cheers,`,
          `Stephen Power`,
          `Studio Director | Itz Different`,
          `Brisbane, QLD • https://itzdifferent.com.au`,
        ].join('\n'),
      }),
    ]);

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('Lead email error:', err);
    return NextResponse.json({ error: 'Email failed' }, { status: 500 });
  }
}
