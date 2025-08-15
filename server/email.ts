import { MailService } from '@sendgrid/mail';

if (!process.env.SENDGRID_API_KEY) {
  console.warn("SENDGRID_API_KEY environment variable not set - email functionality will be disabled");
}

const mailService = new MailService();
if (process.env.SENDGRID_API_KEY) {
  mailService.setApiKey(process.env.SENDGRID_API_KEY);
}

interface EmailParams {
  to: string;
  from: string;
  subject: string;
  text?: string;
  html?: string;
}

export async function sendEmail(params: EmailParams): Promise<boolean> {
  if (!process.env.SENDGRID_API_KEY) {
    console.warn("Cannot send email - SENDGRID_API_KEY not configured");
    return false;
  }

  try {
    console.log(`Attempting to send email from ${params.from} to ${params.to} with subject: ${params.subject}`);
    await mailService.send({
      to: params.to,
      from: params.from,
      subject: params.subject,
      text: params.text || '',
      html: params.html || '',
    });
    console.log(`Email sent successfully to ${params.to}`);
    return true;
  } catch (error: any) {
    console.error('SendGrid email error:', error);
    if (error.response) {
      console.error('SendGrid error details:', error.response.body);
    }
    return false;
  }
}

export function createContactNotificationEmail(contactData: {
  firstName: string;
  lastName: string;
  email: string;
  subject: string;
  message: string;
}) {
  const subject = `New Contact Form Message: ${contactData.subject}`;
  
  const text = `
New message from your portfolio website:

From: ${contactData.firstName} ${contactData.lastName}
Email: ${contactData.email}
Subject: ${contactData.subject}

Message:
${contactData.message}

---
This message was sent through your portfolio contact form.
  `.trim();

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #1e293b;">New Contact Form Message</h2>
      
      <div style="background: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
        <p><strong>From:</strong> ${contactData.firstName} ${contactData.lastName}</p>
        <p><strong>Email:</strong> <a href="mailto:${contactData.email}">${contactData.email}</a></p>
        <p><strong>Subject:</strong> ${contactData.subject}</p>
      </div>
      
      <div style="background: white; padding: 20px; border: 1px solid #e2e8f0; border-radius: 8px;">
        <h3 style="color: #374151; margin-top: 0;">Message:</h3>
        <p style="white-space: pre-wrap; color: #4b5563;">${contactData.message}</p>
      </div>
      
      <p style="color: #6b7280; font-size: 14px; margin-top: 20px;">
        This message was sent through your portfolio contact form.
      </p>
    </div>
  `;

  return { subject, text, html };
}