import React, { useState } from "react";
import { postWithRecaptcha } from "@/lib/recaptcha";

export default function Contact() {
  const [message, setMessage] = useState<{ text: string; type: "success" | "error" } | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    const form = e.currentTarget as HTMLFormElement;
    const data = new FormData(form);

    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const msg = String(data.get("message") || "").trim();

    // ולידציה בסיסית בצד לקוח
    if (!name || !email || !msg) {
      setMessage({ type: "error", text: "יש למלא שם מלא, אימייל והודעה." });
      setLoading(false);
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setMessage({ type: "error", text: "אימייל לא תקין." });
      setLoading(false);
      return;
    }

    try {
      const res = await postWithRecaptcha<{ ok: boolean }>("/api/contact", "contact", {
        name,
        email,
        phone,
        message: msg,
      });

      if (res?.ok) {
        setMessage({ type: "success", text: "נקלט! נחזור אליך בהקדם." });
        form.reset();
      } else {
        setMessage({ type: "error", text: "שליחה נכשלה. נסה/י שוב בעוד רגע." });
      }
    } catch (err) {
      setMessage({ type: "error", text: "שגיאה בשליחה. בדוק/בדקי חיבור ונסה/י שוב." });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div dir="rtl" className="section-container py-16 text-white mx-auto">
      <form onSubmit={onSubmit} className="max-w-xl space-y-4 mx-auto" noValidate>
        <h1 className="text-3xl font-bold mb-6">צור קשר</h1>

        <div>
          <label className="block mb-1 text-sm text-gray-300">שם מלא</label>
          <input name="name" required className="w-full bg-saas-darkGray border border-gray-700 rounded-lg p-3" />
        </div>

        <div>
          <label className="block mb-1 text-sm text-gray-300">אימייל</label>
          <input type="email" name="email" required className="w-full bg-saas-darkGray border border-gray-700 rounded-lg p-3" />
        </div>

        <div>
          <label className="block mb-1 text-sm text-gray-300">טלפון</label>
          <input name="phone" className="w-full bg-saas-darkGray border border-gray-700 rounded-lg p-3" />
        </div>

        <div>
          <label className="block mb-1 text-sm text-gray-300">הודעה</label>
          <textarea name="message" required className="w-full bg-saas-darkGray border border-gray-700 rounded-lg p-3 h-32" />
        </div>

        <button type="submit" disabled={loading} className="bg-saas-orange hover:bg-orange-600 text-white font-semibold px-6 py-3 rounded-lg">
          {loading ? "שולח..." : "שליחה"}
        </button>

        <p aria-live="polite" className={`min-h-[1.25rem] mt-2 text-sm ${message?.type === "success" ? "text-green-400" : "text-red-400"}`}>
          {message?.text ?? ""}
        </p>
      </form>
    </div>
  );
}
