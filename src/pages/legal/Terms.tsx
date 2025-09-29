import React from "react";

export default function Terms() {
  return (
    <div dir="rtl" className="section-container py-16 text-white">
      <div className="max-w-3xl mx-auto">
        {/* Title */}
        <h1 className="text-4xl font-bold mb-4 text-center">תקנון השירות</h1>
        <p className="text-gray-400 text-center mb-10">
          עודכן לאחרונה: ספטמבר 2025
        </p>

        {/* Intro */}
        <h2 className="text-xl font-semibold mb-4">
          ברוך הבא ל־TechLine. השימוש בשירותינו מהווה הסכמה לתנאים הבאים:
        </h2>

        {/* Sections */}
        <div className="space-y-8">
          <section>
            <h3 className="text-lg font-semibold mb-2 text-saas-orange">
              1. השירות שלנו
            </h3>
            <ul className="list-disc pr-5 space-y-2 text-gray-300">
              <li>שירותי אחסון, ניהול תשתיות ותחזוקה לעסקים קטנים ובינוניים.</li>
              <li>השירות ניתן כפי שהוא (As-Is), בהתאם לחבילה שנרכשה.</li>
            </ul>
          </section>

          <section>
            <h3 className="text-lg font-semibold mb-2 text-saas-orange">
              2. אחריות TechLine
            </h3>
            <ul className="list-disc pr-5 space-y-2 text-gray-300">
              <li>אנו מספקים גיבויים, אבטחה ותחזוקה בהתאם לחבילה שנבחרה.</li>
              <li>
                לא אחראים לתוכן שמאוחסן בשרת (כולל שימוש אסור או הפרת זכויות).
              </li>
              <li>
                ייתכנו הפסקות זמניות לצורך תחזוקה – על כך תינתן הודעה מראש ככל
                האפשר.
              </li>
            </ul>
          </section>

          <section>
            <h3 className="text-lg font-semibold mb-2 text-saas-orange">
              3. אחריות הלקוח
            </h3>
            <ul className="list-disc pr-5 space-y-2 text-gray-300">
              <li>אין להשתמש בשירות לצרכים לא חוקיים או הפוגעים בצד ג׳.</li>
              <li>
                הלקוח אחראי לעדכן אותנו בפרטים נכונים (טלפון, דוא״ל, פרטי תשלום).
              </li>
            </ul>
          </section>

          <section>
            <h3 className="text-lg font-semibold mb-2 text-saas-orange">
              4. תשלומים וביטולים
            </h3>
            <ul className="list-disc pr-5 space-y-2 text-gray-300">
              <li>התשלום הוא חודשי או שנתי, לפי החבילה.</li>
              <li>
                הלקוח רשאי לבטל בכל עת. הביטול נכנס לתוקף בסוף מחזור החיוב.
              </li>
              <li>בחיוב שנתי – אין החזר יחסי, אלא אם נקבע אחרת בהסכם אישי.</li>
            </ul>
          </section>

          <section>
            <h3 className="text-lg font-semibold mb-2 text-saas-orange">
              5. הפסקת שירות
            </h3>
            <ul className="list-disc pr-5 space-y-2 text-gray-300">
              <li>אי תשלום, שימוש אסור או הפרת התקנון עלולים להביא להשעיית השירות.</li>
            </ul>
          </section>

          <section>
            <h3 className="text-lg font-semibold mb-2 text-saas-orange">
              6. שינויים בתקנון
            </h3>
            <p className="text-gray-300">
              אנו שומרים את הזכות לשנות את התקנון מעת לעת. גרסה מעודכנת תפורסם
              באתר.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
