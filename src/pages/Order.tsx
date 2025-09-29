import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { postWithRecaptcha } from "@/lib/recaptcha";

export default function Order() {
  const [params] = useSearchParams();
  const selectedPlan = params.get("plan") || "מקצועי";
  const period = params.get("period") === "annual" ? "annual" : "monthly";

  const [ok, setOk] = useState(false);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setOk(false);
    setErr(null);
    setLoading(true);

    const form = e.currentTarget as HTMLFormElement;
    const fd = new FormData(form);

    const plan = String(fd.get("plan") || "בסיס");
    const billingPeriod = String(fd.get("period") || "monthly");
    const company = String(fd.get("company") || "").trim();
    const email = String(fd.get("email") || "").trim();
    const phone = String(fd.get("phone") || "").trim();
    const notes = String(fd.get("notes") || "").trim();
    const terms = !!fd.get("terms");

    if (!company || !email || !phone) {
      setErr("יש למלא שם עסק, אימייל וטלפון.");
      setLoading(false);
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setErr("אימייל לא תקין.");
      setLoading(false);
      return;
    }
    if (!terms) {
      setErr("יש לאשר את תנאי השימוש והפרטיות.");
      setLoading(false);
      return;
    }

    try {
      const res = await postWithRecaptcha<{ ok: boolean }>("/api/order", "order", {
        plan,
        period: billingPeriod,
        company,
        email,
        phone,
        notes,
        terms,
        createdAt: new Date().toISOString(),
      });

      if (res?.ok) {
        setOk(true);
        form.reset();
      } else {
        setErr("שליחה נכשלה. נסה/י שוב בעוד רגע.");
      }
    } catch {
      setErr("שגיאה בשליחה. בדוק/י חיבור או נסה/י שוב.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div dir="rtl" className="section-container py-16 text-white">
      <form onSubmit={onSubmit} className="max-w-xl space-y-4 mx-auto" noValidate>
        <h1 className="text-3xl font-bold mb-2">טופס הזמנה</h1>

        <div className="text-sm text-gray-300 mb-6">
          בחירה נוכחית: <span className="text-white font-semibold">{selectedPlan}</span>{" "}
          | חיוב: <span className="text-white font-semibold">{period === "annual" ? "שנתי (חיסכון ~20%)" : "חודשי"}</span>
        </div>

        {/* period חבוי כדי שיעבור ב-FormData */}
        <input type="hidden" name="period" value={period} />

        <div>
          <label className="block mb-1 text-sm text-gray-300">בחר חבילה</label>
          <select
            name="plan"
            className="w-full bg-saas-darkGray border border-gray-700 rounded-lg p-3"
            defaultValue={selectedPlan}
          >
            <option>בסיס</option>
            <option>מקצועי</option>
            <option>ארגוני</option>
            <option>מותאם אישית</option>
          </select>
        </div>

        <div>
          <label className="block mb-1 text-sm text-gray-300">שם העסק</label>
          <input name="company" required className="w-full bg-saas-darkGray border border-gray-700 rounded-lg p-3" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block mb-1 text-sm text-gray-300">אימייל</label>
            <input type="email" name="email" required className="w-full bg-saas-darkGray border border-gray-700 rounded-lg p-3" />
          </div>
          <div>
            <label className="block mb-1 text-sm text-gray-300">טלפון</label>
            <input name="phone" required className="w-full bg-saas-darkGray border border-gray-700 rounded-lg p-3" />
          </div>
        </div>

        <div>
          <label className="block mb-1 text-sm text-gray-300">הערות</label>
          <textarea name="notes" className="w-full bg-saas-darkGray border border-gray-700 rounded-lg p-3 h-24" />
        </div>

        <label className="flex items-start gap-2 text-gray-300 text-sm">
          <input type="checkbox" name="terms" required className="mt-1" />
          קראתי ואני מאשר/ת את{" "}
          <a className="text-saas-orange mx-1" href="/legal/terms" target="_blank" rel="noreferrer">תקנון השירות</a>{" "}
          ו־
          <a className="text-saas-orange mx-1" href="/legal/privacy" target="_blank" rel="noreferrer">מדיניות הפרטיות</a>.
        </label>

        <button disabled={loading} className="bg-saas-orange hover:bg-orange-600 text-white font-semibold px-6 py-3 rounded-lg">
          {loading ? "שולח..." : "שלח הזמנה"}
        </button>

        <p aria-live="polite" className="min-h-[1.25rem] text-sm mt-2">
          {ok ? <span className="text-green-400">נקלט! נחזור אליך לתיאום הפרטים.</span> : err ? <span className="text-red-400">{err}</span> : ""}
        </p>
      </form>
    </div>
  );
}
