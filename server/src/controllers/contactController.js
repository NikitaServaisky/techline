import { sendMail } from "../services/mailer.js";
import { sanitize, isValidEmail, clampStr } from "../utils/validate.js";

export async function submitContact(req, res) {
  try {
    const body = req.body || {};
    const name = clampStr(String(body.name || "").trim(), 1, 120);
    const email = String(body.email || "").trim();
    const phone = clampStr(String(body.phone || "").trim(), 0, 40);
    const message = clampStr(String(body.message || "").trim(), 1, 2000);

    if (!name) return res.status(400).json({ ok: false, error: "name_required" });
    if (!message) return res.status(400).json({ ok: false, error: "message_required" });
    if (email && !isValidEmail(email)) return res.status(400).json({ ok: false, error: "email_invalid" });

    const data = {
      name: sanitize(name),
      email: sanitize(email),
      phone: sanitize(phone),
      message: sanitize(message),
      createdAt: new Date().toISOString(),
      ip: req.headers["x-forwarded-for"] || req.socket?.remoteAddress || "",
      ua: req.headers["user-agent"] || "",
    };

    await sendMail({
      subject: "New contact form submission",
      text: Object.entries(data).map(([k,v]) => `${k}: ${v}`).join("\n"),
      fromLabel: "Site Contact",
    });

    return res.json({ ok: true });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ ok: false, error: "mail_failed" });
  }
}
