import React from "react";

const About = () => {
  return (
    <div dir="rtl" className="bg-saas-black text-white py-16 md:py-24 mx-auto text-center">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl md:text-4xl font-bold mb-6">
          מי אנחנו
        </h1>
        <p className="text-gray-300 mb-6 leading-relaxed">
          אנחנו ב-TechLine מתמחים בהקמה וניהול של תשתיות דיגיטליות
          לעסקים קטנים ובינוניים. מהקמת אתר תדמית ועד פתרונות מתקדמים
          של אחסון, גיבוי ואבטחת מידע – אנחנו דואגים שכל המערכת שלך
          תעבוד בצורה חלקה ובטוחה.
        </p>

        <h2 className="text-2xl font-semibold mb-4">השירותים שלנו</h2>
        <ul className="space-y-3 text-gray-300">
          <li>✔ הקמת אתרים ואפליקציות</li>
          <li>✔ אחסון אתרים מאובטח עם SSL וגיבויים</li>
          <li>✔ ניטור 24/7 ותמיכה אישית</li>
          <li>✔ פתרונות מותאמים אישית לפי צרכי הלקוח</li>
        </ul>
      </div>
    </div>
  );
};

export default About;
