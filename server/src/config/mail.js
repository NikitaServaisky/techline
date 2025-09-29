import dotenv from "dotenv";
dotenv.config();

export function mailConfig() {
  return {
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
    to: process.env.MAIL_TO || process.env.SMTP_USER,
    fromUser: process.env.SMTP_USER,
  };
}
