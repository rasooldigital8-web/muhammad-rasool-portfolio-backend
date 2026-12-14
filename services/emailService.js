const nodemailer = require('nodemailer');

const createTransporter = () => {
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT || 587);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!host || !user || !pass) {
    return null;
  }

  return nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });
};

const sendInquiryEmail = async (inquiry) => {
  const transporter = createTransporter();
  const recipient =
    process.env.CONTACT_EMAIL ||
    process.env.SMTP_USER;

  if (!transporter || !recipient) {
    return { sent: false, reason: 'Email settings are not configured' };
  }

  const sender =
    process.env.SMTP_FROM ||
    process.env.SMTP_USER;

  const info = await transporter.sendMail({
    from: sender,
    to: recipient,
    replyTo: inquiry.email,
    subject: `New portfolio inquiry: ${inquiry.project || 'General inquiry'}`,
    text: [
      `Name: ${inquiry.name}`,
      `Email: ${inquiry.email}`,
      `Project: ${inquiry.project || 'General inquiry'}`,
      '',
      inquiry.message,
    ].join('\n'),
  });

  return {
    sent: true,
    messageId: info.messageId,
  };
};

module.exports = {
  createTransporter,
  sendInquiryEmail,
};