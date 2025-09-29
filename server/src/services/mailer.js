import nodemailer from "nodemailer";
import { mailConfig } from "../config/mail.js";

function maskEmail(email) {
  if (!email) return "";
  const [user, domain] = String(email).split("@");
  if (!domain) return "***";
  return user.slice(0,2) + "***@" + domain;
}

export async function sendMail({ subject, text, fromLabel = "Site" }) {
  const cfg = mailConfig();
  const useEthereal = process.env.USE_ETHEREAL === "true";

  if (useEthereal) {
    const testAccount = await nodemailer.createTestAccount();
    const transport = nodemailer.createTransport({
      host: "smtp.ethereal.email",
      port: 587,
      secure: false,
      auth: { user: testAccount.user, pass: testAccount.pass },
    });
    const info = await transport.sendMail({
      from: `"${fromLabel}" <${testAccount.user}>`,
      to: testAccount.user,
      subject,
      text,
    });
    console.log("[MAIL][ETHEREAL] Preview URL:", nodemailer.getTestMessageUrl(info));
    return info;
  }

  const port = Number(cfg.port);
  const secure = process.env.SMTP_SECURE ? process.env.SMTP_SECURE === "true" : (port === 465);

  const transport = nodemailer.createTransport({
    host: cfg.host,
    port,
    secure,
    auth: cfg.auth,
  });

  try {
    const info = await transport.sendMail({
      from: `"${fromLabel}" <${cfg.fromUser}>`,
      to: cfg.to,
      subject,
      text,
    });
    console.log(`[MAIL] sent via ${cfg.host}:${cfg.port} to ${maskEmail(cfg.to)}`);
    return info;
  } catch (e) {
    console.error("[MAIL] send failed:", e && e.message ? e.message : e);
    throw e;
  }
}
