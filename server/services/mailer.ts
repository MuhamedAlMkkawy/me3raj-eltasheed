import nodemailer from 'nodemailer';

export interface ContactMailPayload {
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
  company?: string;
  service?: string;
}

export async function sendContactEmail(payload: ContactMailPayload): Promise<boolean> {
  const config = useRuntimeConfig();
  const recipient = config.contactRecipientEmail || 'muhkawy@gmail.com';
  const smtpUser = config.smtpUser;
  const smtpPass = config.smtpPass;

  if (!smtpUser || !smtpPass) {
    console.warn(
      `[Mailer] SMTP credentials (SMTP_USER / SMTP_PASS) are not configured. Skipping email delivery to ${recipient}.`
    );
    return false;
  }

  const transporter = nodemailer.createTransport({
    host: config.smtpHost || 'smtp.gmail.com',
    port: Number(config.smtpPort || 587),
    secure: Number(config.smtpPort) === 465,
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
  });

  const html = `
    <div dir="rtl" style="font-family: Arial, sans-serif; line-height: 1.7; color: #1F2A30;">
      <h2 style="color: #0F6F9E; margin-bottom: 12px;">رسالة جديدة من نموذج التواصل - معراج التشييد</h2>
      <table style="border-collapse: collapse; width: 100%; max-width: 600px;">
        <tr><td style="padding: 8px; border: 1px solid #C7D8E1; font-weight: bold;">الاسم</td><td style="padding: 8px; border: 1px solid #C7D8E1;">${payload.name}</td></tr>
        <tr><td style="padding: 8px; border: 1px solid #C7D8E1; font-weight: bold;">رقم الهاتف</td><td style="padding: 8px; border: 1px solid #C7D8E1;">${payload.phone}</td></tr>
        <tr><td style="padding: 8px; border: 1px solid #C7D8E1; font-weight: bold;">البريد الإلكتروني</td><td style="padding: 8px; border: 1px solid #C7D8E1;">${payload.email}</td></tr>
        ${payload.company ? `<tr><td style="padding: 8px; border: 1px solid #C7D8E1; font-weight: bold;">الشركة</td><td style="padding: 8px; border: 1px solid #C7D8E1;">${payload.company}</td></tr>` : ''}
        ${payload.service ? `<tr><td style="padding: 8px; border: 1px solid #C7D8E1; font-weight: bold;">الخدمة المطلوبة</td><td style="padding: 8px; border: 1px solid #C7D8E1;">${payload.service}</td></tr>` : ''}
        <tr><td style="padding: 8px; border: 1px solid #C7D8E1; font-weight: bold;">الموضوع</td><td style="padding: 8px; border: 1px solid #C7D8E1;">${payload.subject}</td></tr>
        <tr><td style="padding: 8px; border: 1px solid #C7D8E1; font-weight: bold;">الرسالة</td><td style="padding: 8px; border: 1px solid #C7D8E1; white-space: pre-line;">${payload.message}</td></tr>
      </table>
    </div>
  `;

  await transporter.sendMail({
    from: `"معراج التشييد" <${smtpUser}>`,
    to: recipient,
    replyTo: payload.email || undefined,
    subject: `[معراج التشييد] ${payload.subject} - ${payload.name}`,
    html,
  });

  return true;
}
