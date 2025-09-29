import React from "react";

export default function Cancellation() {
  return (
    <div dir="rtl" className="section-container py-16 text-white">
      <h1 className="text-3xl font-bold mb-6">מדיניות ביטול</h1>

      <p className="text-gray-400 mb-6">
        עודכן לאחרונה: ספטמבר 2025
      </p>

      <h2 className="text-xl font-semibold mb-4">הקדמה</h2>
      <p className="text-gray-300 mb-6">
        מדיניות זו מגדירה את תנאי הביטול וההחזר של TechLine עבור שירותי
        המנויים. השימוש בשירותים מהווה הסכמה למדיניות זו.
      </p>

      <h2 className="text-xl font-semibold mb-4">1. ביטול מנוי חודשי</h2>
      <ul className="list-disc list-inside text-gray-300 mb-6 space-y-2">
        <li>ניתן לבטל מנוי חודשי בכל עת דרך פנייה לשירות הלקוחות.</li>
        <li>הביטול ייכנס לתוקף בסוף מחזור החיוב הנוכחי.</li>
        <li>לא יינתן החזר עבור תקופה שכבר שולמה.</li>
      </ul>

      <h2 className="text-xl font-semibold mb-4">2. ביטול מנוי שנתי</h2>
      <ul className="list-disc list-inside text-gray-300 mb-6 space-y-2">
        <li>ניתן לבטל מנוי שנתי בכל עת באמצעות פנייה לשירות הלקוחות.</li>
        <li>ביטול במהלך השנה עשוי לזכות את הלקוח בהחזר יחסי (pro-rata), לפי
            שיקול דעת החברה.</li>
        <li>תשלום שכבר נגבה עבור חודשים בהם נעשה שימוש לא יוחזר.</li>
      </ul>

      <h2 className="text-xl font-semibold mb-4">3. החזרים וזיכויים</h2>
      <ul className="list-disc list-inside text-gray-300 mb-6 space-y-2">
        <li>במקרים חריגים (למשל תקלה מתמשכת בשירות), החברה רשאית להציע
            החזר מלא או חלקי.</li>
        <li>זיכוי יתבצע לאמצעי התשלום שבו בוצעה העסקה.</li>
      </ul>

      <h2 className="text-xl font-semibold mb-4">4. שמירת נתונים לאחר ביטול</h2>
      <p className="text-gray-300 mb-6">
        לאחר ביטול מנוי, הנתונים של הלקוח יישמרו במערכת לתקופה של 30 ימים,
        לאחר מכן הם יימחקו באופן סופי ולא ניתן יהיה לשחזרם.
      </p>

      <h2 className="text-xl font-semibold mb-4">5. יצירת קשר</h2>
      <p className="text-gray-300">
        לשאלות או בקשות הקשורות למדיניות הביטול, ניתן לפנות אלינו בכתובת
        המייל{" "}
        <a
          href="mailto:hello@techline.co.il"
          className="text-saas-orange hover:underline"
        >
          hello@techline.co.il
        </a>{" "}
        או בטלפון{" "}
        <a href="tel:+972501234567" className="text-saas-orange hover:underline">
          050-123-4567
        </a>
        .
      </p>
    </div>
  );
}
