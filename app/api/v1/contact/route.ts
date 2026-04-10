import { NextResponse } from 'next/server';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    const { name, email, subject, message } = await req.json();

    if (!name || !email || !message) {
      return NextResponse.json({ error: 'Missing required fields: name, email, message' }, { status: 400 });
    }

    const { data, error } = await resend.emails.send({
      from: 'Portfolio Contact <onboarding@resend.dev>', // Free tier sandbox address
      to: 'hemantagrawal.work@gmail.com',
      reply_to: email,
      subject: subject ? `[Portfolio] ${subject}` : `[Portfolio] New Message from ${name}`,
      text: `
Name: ${name}
Email: ${email}
Subject: ${subject || 'N/A'}

Message:
${message}
      `.trim(),
    });

    if (error) {
      console.error('Resend Error:', error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true, id: data?.id }, { status: 200 });

  } catch (err: unknown) {
    console.error('Contact API Error:', err);
    return NextResponse.json({ error: 'Failed to send message' }, { status: 500 });
  }
}
