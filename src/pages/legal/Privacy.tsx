import React from "react";

export default function Privacy() {
  return (
    <div dir="rtl" className="section-container py-16 text-white">
      <div className="max-w-3xl mx-auto">
        {/* Title */}
        <h1 className="text-4xl font-bold mb-4 text-center">מדיניות פרטיות</h1>
        <p className="text-gray-400 text-center mb-10">
          עודכן לאחרונה: ספטמבר 2025
        </p>

        {/* Intro */}
        <h2 className="text-xl font-semibold mb-4">
          פרטיותך חשובה לנו ב־TechLine. במסמך זה נפרט כיצד אנו אוספים, שומרים
          ומשתמשים במידע שלך.
        </h2>

        {/* Sections */}
        <div className="space-y-8">
          <section>
            <h3 className="text-lg font-semibold mb-2 text-saas-orange">
              1. מידע שאנו אוספים
            </h3>
            <ul className="list-disc pr-5 space-y-2 text-gray-300">
              <li>פרטי התקשרות שנמסרים בטפסים (שם, טלפון, אימייל).</li>
              <li>מידע טכני (כתובת IP, סוג דפדפן, זמן ביקור באתר).</li>
              <li>נתוני שימוש לצורך שיפור השירות והבנת צרכי הלקוח.</li>
            </ul>
          </section>

          <section>
            <h3 className="text-lg font-semibold mb-2 text-saas-orange">
              2. שימוש במידע
            </h3>
            <ul className="list-disc pr-5 space-y-2 text-gray-300">
              <li>לתקשורת עם לקוחות ומתעניינים.</li>
              <li>לשיפור השירות, המוצרים וחוויית המשתמש.</li>
              <li>לצרכי שיווק פנימיים – רק באישור הלקוח.</li>
            </ul>
          </section>

          <section>
            <h3 className="text-lg font-semibold mb-2 text-saas-orange">
              3. שמירת המידע
            </h3>
            <p className="text-gray-300">
              המידע נשמר בשרתים מאובטחים בהתאם לסטנדרטים מקובלים. אנו נוקטים
              אמצעי הגנה טכניים וארגוניים כדי למנוע גישה לא מורשית.
            </p>
          </section>

          <section>
            <h3 className="text-lg font-semibold mb-2 text-saas-orange">
              4. שיתוף עם צדדים שלישיים
            </h3>
            <ul className="list-disc pr-5 space-y-2 text-gray-300">
              <li>
                אנו לא משתפים מידע אישי עם צדדים שלישיים אלא לצורך עמידה בחוק
                או מתן השירות בפועל.
              </li>
              <li>
                ספקי שירות צד ג׳ (כמו שירותי תשלום או אחסון) מקבלים מידע רק
                במידה ההכרחית.
              </li>
            </ul>
          </section>

          <section>
            <h3 className="text-lg font-semibold mb-2 text-saas-orange">
              5. זכויות המשתמש
            </h3>
            <ul className="list-disc pr-5 space-y-2 text-gray-300">
              <li>זכות לעיין במידע שנשמר אודותיך.</li>
              <li>זכות לדרוש תיקון או מחיקה של מידע אישי.</li>
              <li>ניתן ליצור קשר איתנו בכל עת בכתובת: hello@techline.co.il.</li>
            </ul>
          </section>

          <section>
            <h3 className="text-lg font-semibold mb-2 text-saas-orange">
              6. עדכונים למדיניות זו
            </h3>
            <p className="text-gray-300">
              אנו עשויים לעדכן את מדיניות הפרטיות מעת לעת. גרסה מעודכנת תפורסם
              באתר ותיכנס לתוקף מיידי.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
