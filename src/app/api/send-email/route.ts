import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { type, data } = body;

    // Email configuration
    const toEmail = process.env.CONTACT_TO_EMAIL || 'info@gotraveled.com';
    const ccEmail = process.env.CONTACT_CC_EMAIL || 'vijay0262@gmail.com';

    let subject = '';
    let emailBody = '';

    // Format email based on type
    switch (type) {
      case 'contact':
        subject = `Contact Form: ${data.subject}`;
        emailBody = `
New Contact Form Submission

From: ${data.name}
Email: ${data.email}
Subject: ${data.subject}

Message:
${data.message}

---
Sent from GoTraveled Contact Form
        `;
        break;

      case 'tour-inquiry':
        subject = `Tour Inquiry: ${data.tourName} - ${data.destination}`;
        emailBody = `
New Tour Inquiry

Tour Package: ${data.tourName}
Destination: ${data.destination}

Contact Information:
Name: ${data.name}
Email: ${data.email}
Phone: ${data.phone}

Travel Details:
Preferred Travel Date: ${data.travelDate || 'Not specified'}
Number of Travelers: ${data.travelers}

Additional Information:
${data.message || 'None provided'}

---
Please provide pricing and availability for this tour package.
Sent from GoTraveled Tour Inquiry Form
        `;
        break;

      case 'deal-alert':
        subject = `Deal Alert Signup: ${data.email} — ${data.destination}`;
        emailBody = `
New Flight Deal Alert Signup

Email: ${data.email}
Destination interested in: ${data.destination}

---
This visitor wants to be emailed when cheap flights to ${data.destination} appear.
Sent from GoTraveled Deal Alert Form
        `;
        break;

      case 'newsletter':
        subject = `Newsletter Signup: ${data.email}`;
        emailBody = `
New Newsletter Signup

Email: ${data.email}

---
Sent from GoTraveled Newsletter Form
        `;
        break;

      default:
        return NextResponse.json(
          { error: 'Invalid form type' },
          { status: 400 }
        );
    }

    // Send via Resend when configured. Until the RESEND_API_KEY env var is set
    // (and a verified sending domain exists), fall back to the legacy mailto
    // payload so the client behaviour stays unchanged.
    if (process.env.RESEND_API_KEY) {
      const resend = new Resend(process.env.RESEND_API_KEY);
      const fromEmail = process.env.RESEND_FROM_EMAIL || 'GoTraveled <noreply@gotraveled.com>';

      const payload = {
        to: [toEmail],
        cc: ccEmail ? [ccEmail] : undefined,
        replyTo: data.email || undefined,
        subject,
        text: emailBody,
      };

      let result = await resend.emails.send({ from: fromEmail, ...payload });

      // If the sending domain isn't verified yet, retry through Resend's
      // sandbox sender. Sandbox sends can only reach the Resend account
      // owner's own address, so the recipient is overridden too — the lead
      // still lands in an inbox the owner reads. Once gotraveled.com verifies
      // in Resend, the primary send succeeds and this fallback never fires.
      if (result.error) {
        console.error('Resend primary send failed, trying sandbox sender:', result.error);
        result = await resend.emails.send({
          from: 'GoTraveled <onboarding@resend.dev>',
          to: ['bonesonfire11@gmail.com'],
          replyTo: data.email || undefined,
          subject,
          text: emailBody,
        });
      }

      if (result.error) {
        console.error('Resend error:', result.error);
        return NextResponse.json(
          { error: 'Failed to send email' },
          { status: 502 }
        );
      }

      return NextResponse.json({
        success: true,
        message: 'Form submitted successfully',
        delivered: true,
      });
    }

    return NextResponse.json({
      success: true,
      message: 'Form submitted successfully',
      mailto: {
        to: toEmail,
        cc: ccEmail,
        subject,
        body: emailBody,
      },
    });
  } catch (error) {
    console.error('Error processing form:', error);
    return NextResponse.json(
      { error: 'Failed to process form submission' },
      { status: 500 }
    );
  }
}
