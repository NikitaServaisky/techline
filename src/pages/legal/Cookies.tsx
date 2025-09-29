import React from "react";

export default function Cookies() {
  return (
    <div dir="rtl" className="section-container py-16 text-white">
      <div className="max-w-3xl mx-auto">
        {/* Title */}
        <h1 className="text-4xl font-bold mb-4 text-center">מדיניות עוגיות (Cookies)</h1>
        <p className="text-gray-400 text-center mb-10">עודכן לאחרונה: ספטמבר 2025</p>

        {/* Intro */}
        <h2 className="text-xl font-semibold mb-4">הקדמה</h2>
        <p className="text-gray-300 mb-6">
          באתר ובשירותי TechLine אנו עושים שימוש בעוגיות (Cookies) וטכנולוגיות דומות
          כדי לשפר את חוויית המשתמש, למדוד שימוש ולתמוך בפעולות חיוניות של האתר.
          שימושך באתר מהווה הסכמה למדיניות זו.
        </p>

        {/* What are cookies */}
        <h2 className="text-xl font-semibold mb-4">1. מהן עוגיות?</h2>
        <p className="text-gray-300 mb-6">
          עוגיות הן קבצי טקסט קטנים הנשמרים בדפדפן שלך כאשר אתה מבקר באתר.
          הן מאפשרות לאתר לזהות את הדפדפן שלך בין בקשות שונות ולשמור הגדרות בסיסיות.
        </p>

        {/* Types */}
        <h2 className="text-xl font-semibold mb-4">2. סוגי העוגיות שאנו עשויים להשתמש</h2>
        <ul className="list-disc pr-5 space-y-2 text-gray-300 mb-6">
          <li><b>עוגיות חיוניות</b> – נדרשות לתפקוד בסיסי של האתר (אימות, אבטחה, טפסים).</li>
          <li><b>עוגיות אנליטיות</b> – למדידת תנועה, זיהוי תקלות ושיפור חוויית המשתמש.</li>
          <li><b>עוגיות פונקציונליות</b> – לשמירת העדפות (שפה, פריסות, הגדרות ממשק).</li>
          <li><b>עוגיות שיווקיות</b> (אם יש) – לשיוך קמפיינים ולשיווק ממוקד.</li>
        </ul>

        {/* What we use */}
        <h2 className="text-xl font-semibold mb-4">3. אילו עוגיות אנו משתמשים בפועל</h2>
        <p className="text-gray-300 mb-2">
          במצב ההשקה הראשוני של האתר אנו משתמשים רק בעוגיות חיוניות לתפקוד האתר.
          ייתכן שבעתיד נוסיף עוגיות אנליטיות (למשל Google Analytics) או עוגיות פונקציונליות.
        </p>
        <p className="text-gray-300 mb-6">
          כאשר נוסיף כלי אנליטיקה/שיווק, נעדכן רשימה זו ונציג באנר הסכמה מתאים.
        </p>

        {/* Manage */}
        <h2 className="text-xl font-semibold mb-4">4. כיצד ניתן לנהל/לחסום עוגיות</h2>
        <ul className="list-disc pr-5 space-y-2 text-gray-300 mb-6">
          <li>ניתן לחסום או למחוק עוגיות דרך הגדרות הדפדפן שלך.</li>
          <li>חסימת עוגיות חיוניות עלולה לפגוע בפעילות האתר (טפסים/הזדהות).</li>
          <li>במידה וקיים באנר ניהול עוגיות באתר – ניתן לעדכן שם את ההעדפות.</li>
        </ul>

        {/* Consent */}
        <h2 className="text-xl font-semibold mb-4">5. הסכמה ושינוי העדפות</h2>
        <p className="text-gray-300 mb-6">
          בעת שימוש באתר אתה מסכים לעוגיות החיוניות. אם יתווספו עוגיות לא חיוניות,
          נציג מנגנון הסכמה (Cookie Banner) שיאפשר לך לבחור ולשנות העדפות בכל רגע.
        </p>

        {/* Updates */}
        <h2 className="text-xl font-semibold mb-4">6. עדכונים למדיניות העוגיות</h2>
        <p className="text-gray-300 mb-6">
          אנו עשויים לעדכן מדיניות זו מעת לעת. גרסה מעודכנת תפורסם באתר ותיכנס לתוקף מיידית.
        </p>

        {/* Contact */}
        <h2 className="text-xl font-semibold mb-4">7. יצירת קשר</h2>
        <p className="text-gray-300">
          לשאלות בנושא עוגיות, ניתן לפנות אלינו בכתובת{" "}
          <a href="mailto:hello@techline.co.il" className="text-saas-orange hover:underline">
            hello@techline.co.il
          </a>.
        </p>
      </div>
    </div>
  );
}
