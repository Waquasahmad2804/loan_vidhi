import nodemailer from "nodemailer";

function getMailConfig() {
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const to = process.env.NOTIFY_EMAIL || user;

  if (!user || !pass) {
    return null;
  }

  return { user, pass, to };
}

export async function sendQueryEmail({ subject, text, html }) {
  const config = getMailConfig();
  if (!config) {
    throw new Error("Email is not configured (SMTP_USER / SMTP_PASS).");
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.gmail.com",
    port: Number(process.env.SMTP_PORT || 465),
    secure: true,
    auth: {
      user: config.user,
      pass: config.pass,
    },
  });

  await transporter.sendMail({
    from: `"Loan Vidhi Website" <${config.user}>`,
    to: config.to,
    replyTo: process.env.REPLY_TO_EMAIL || config.user,
    subject,
    text,
    html,
  });
}