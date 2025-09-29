import { sendMail } from "../services/mailer.js";
import { sanitize, isValidEmail, clampStr } from "../utils/validate.js";

export async function submitOrder(req, res) {
  try {
    const b = req.body || {};
    const plan = clampStr(String(b.plan || "בסיס"), 1, 60);
    const name = clampStr(String(b.name || "").trim(), 1, 120);
    const email = String(b.email || "").trim();
    const phone = clampStr(String(b.phone || "").trim(), 0, 40);
    const msg = clampStr(String(b.message || "").trim(), 0, 2000);
    const terms = Boolean(b.terms);

    if (!name) return res.status(400).json({ ok: false, error: "name_required" });
    if (email && !isValidEmail(email)) return res.status(400).json({ ok: false, error: "email_invalid" });
    if (!terms) return res.status(400).json({ ok: false, error: "terms_required" });

    const data = {
      plan: sanitize(plan),
      name: sanitize(name),
      email: sanitize(email),
      phone: sanitize(phone),
      message: sanitize(msg),
      terms: terms ? "accepted" : "missing",
      createdAt: new Date().toISOString(),
      ip: req.headers["x-forwarded-for"] || req.socket?.remoteAddress || "",
      ua: req.headers["user-agent"] || "",
    };

    await sendMail({
      subject: "New order request",
      text: Object.entries(data).map(([k,v]) => `${k}: ${v}`).join("\n"),
      fromLabel: "Site Order",
    });

    return res.json({ ok: true });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ ok: false, error: "mail_failed" });
  }
}
