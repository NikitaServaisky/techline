import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import contactRoutes from "./routes/contact.js";
import orderRoutes from "./routes/order.js";

// הוסף:
import nodemailer from "nodemailer";
import { mailConfig } from "./config/mail.js";
import rateLimit from "express-rate-limit";

dotenv.config();

const app = express();
const limiter = rateLimit({windowMs: 60_000, max: 20});

app.use(cors({ origin: "http://localhost:8080" }));
app.use(express.json({ limit: "1mb" }));
app.use(limiter);

// הוסף: בדיקת SMTP בעת עליית השרת
(async () => {
  try {
    const cfg = mailConfig();
    const port = Number(cfg.port);
    const secure = process.env.SMTP_SECURE ? process.env.SMTP_SECURE === "true" : (port === 465);
    const t = nodemailer.createTransport({ host: cfg.host, port, secure, auth: cfg.auth });
    await t.verify();
    console.log(`[SMTP] OK ${cfg.host}:${cfg.port} secure=${secure}`);
  } catch (e) {
    console.error("[SMTP] FAILED:", e && e.message ? e.message : e);
  }
})();

// Healthcheck
app.get("/api/health", (_req, res) => {
  res.json({ ok: true, service: "saasland-api", ts: new Date().toISOString() });
});

// Routes
app.use("/api/contact", contactRoutes);
app.use("/api/order", orderRoutes);

// // (אופציונלי לזמן הדיבאג בלבד): בדיקת SMTP ידנית
// app.get("/api/_debug/smtp-verify", async (_req, res) => {
//   try {
//     const cfg = mailConfig();
//     const port = Number(cfg.port);
//     const secure = process.env.SMTP_SECURE ? process.env.SMTP_SECURE === "true" : (port === 465);
//     const t = nodemailer.createTransport({ host: cfg.host, port, secure, auth: cfg.auth });
//     await t.verify();
//     res.json({ ok: true, host: cfg.host, port: cfg.port, secure });
//   } catch (e) {
//     res.status(500).json({ ok: false, error: e && e.message ? e.message : String(e) });
//   }
// });

// 404
app.use((_req, res) => {
  res.status(404).json({ ok: false, error: "not_found" });
});

export default app;
