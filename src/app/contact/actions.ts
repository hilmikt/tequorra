'use server';

import {
  enquirySubject,
  enquiryText,
  readEnquiry,
  validateEnquiry,
  type EnquiryErrors,
} from '@/lib/enquiry';
import { site } from '@/lib/site';

export type EnquiryResult =
  | { status: 'sent' }
  | { status: 'invalid'; errors: EnquiryErrors }
  | { status: 'failed' };

/**
 * Delivers an enquiry by email through Resend (https://resend.com).
 * Requires RESEND_API_KEY and ENQUIRY_FROM_EMAIL. See the README for setup.
 * "sent" is returned only after the email provider has accepted the message.
 */
export async function sendEnquiry(formData: FormData): Promise<EnquiryResult> {
  // Hidden from people, so anything that fills it in is a bot.
  if (formData.get('company_fax')) return { status: 'failed' };

  const enquiry = readEnquiry(formData);
  const errors = validateEnquiry(enquiry);
  if (Object.keys(errors).length > 0) return { status: 'invalid', errors };

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.ENQUIRY_FROM_EMAIL;
  if (!apiKey || !from) return { status: 'failed' };

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from,
        to: [process.env.ENQUIRY_TO_EMAIL || site.email],
        reply_to: enquiry.email,
        subject: enquirySubject(enquiry),
        text: enquiryText(enquiry),
      }),
      signal: AbortSignal.timeout(10_000),
    });

    if (!response.ok) {
      console.error('Enquiry delivery was rejected with status', response.status);
      return { status: 'failed' };
    }
    return { status: 'sent' };
  } catch (error) {
    console.error('Enquiry delivery failed', error);
    return { status: 'failed' };
  }
}
