import { Resend } from 'resend';
import { NextRequest, NextResponse } from 'next/server';
import constants from '../../constants';

const resend = new Resend(process.env.EMAIL_API_KEY);

export async function POST(req: NextRequest) {
  if (!process.env.EMAIL_API_KEY) {
    return NextResponse.json({ error: 'Resend API key not configured' }, { status: 500 });
  }
  if (!process.env.RESEND_FROM_EMAIL) {
    return NextResponse.json({ error: 'Resend "from" email not configured' }, { status: 500 });
  }
  if (!process.env.RESEND_TO_EMAIL) {
    return NextResponse.json({ error: 'Resend "to" email not configured' }, { status: 500 });
  }

  try {
    const { name, email, message } = await req.json();

    const { data, error } = await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL,
      to: [process.env.RESEND_TO_EMAIL],
      subject: `${constants.emailConfig.subjectPrefix}${name} on your portfolio`,
      html: `<p>You have a new message from <strong>${name}</strong> (${email}):</p><p>${message}</p>`,
    });

    if (error) {
      return NextResponse.json({ error: 'Error sending email' }, { status: 500 });
    }

    return NextResponse.json({ message: 'Email sent successfully' });
  } catch (error) {
    return NextResponse.json({ error: 'Error sending email' }, { status: 500 });
  }
}
