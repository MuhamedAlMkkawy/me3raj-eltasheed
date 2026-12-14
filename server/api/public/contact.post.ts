import { defineEventHandler, readBody, createError } from 'h3';
import { addContactMessage, getCompanyData } from '~~/server/services/storage';
import { sendContactEmail } from '~~/server/services/mailer';

export default defineEventHandler(async (event) => {
  const body = await readBody(event);

  const name = (body?.name || '').trim();
  const phone = (body?.phone || '').trim();
  const email = (body?.email || '').trim();
  const message = (body?.message || '').trim();
  const subject = (body?.subject || '').trim() || 'استفسار من الموقع';
  const company = (body?.company || '').trim();
  const service = (body?.service || '').trim();

  if (!name || !phone || !message) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Bad Request',
      data: { key: 'error', message: 'يرجى ملء الاسم ورقم الهاتف ونص الرسالة' },
    });
  }

  const created = await addContactMessage({
    name,
    phone,
    email: email || `${phone}@client.me3raj.sa`,
    subject,
    message,
    company,
    service,
  });

  try {
    const companyInfo = await getCompanyData();
    const sent = await sendContactEmail({
      name,
      phone,
      email: email || `${phone}@client.me3raj.sa`,
      subject,
      message,
      company,
      service,
    }, companyInfo.email);

    if (!sent) {
      throw createError({
        statusCode: 500,
        statusMessage: 'Email Not Configured',
        data: { key: 'error', message: 'لم يتم إعداد بيانات البريد الإلكتروني (SMTP) على الخادم.' },
      });
    }
  } catch (err: any) {
    if (err?.statusCode) throw err;
    console.error('[Contact API] Failed to send email:', err);
    throw createError({
      statusCode: 500,
      statusMessage: 'Email Delivery Failed',
      data: { key: 'error', message: 'تعذر إرسال الرسالة عبر البريد الإلكتروني، يرجى المحاولة لاحقاً.' },
    });
  }

  return {
    key: 'success',
    message: 'تم إرسال رسالتك بنجاح! سيتواصل معك فريقنا الهندسي في أقرب وقت.',
    data: created,
  };
});
