import React from "react";
import { HashLink } from "react-router-hash-link";

const AboutSection = () => {
  return (
    <section
      id="about"
      dir="rtl"
      className="bg-saas-black py-16 md:py-24 border-t border-gray-800 scroll-mt-24"
    >
      <div className="section-container max-w-7xl mx-auto text-center">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          {/* Text */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              מי אנחנו – <span className="gradient-text">TechLine</span>
            </h2>
            <p className="text-gray-300 mb-6">
              אנחנו צוות קטן וחדור מטרה שמנהל עבורך את כל התשתיות –
              שרתים, גיבויים, עדכוני אבטחה וניטור – כדי שאתה תתרכז בעסק.
              המיקוד שלנו: זמינות גבוהה, שקיפות מלאה ושירות אישי.
            </p>

            {/* Value bullets */}
            <ul className="space-y-3 mb-8">
              <li className="flex items-start gap-3">
                <span className="mt-1 inline-block w-2 h-2 rounded-full bg-saas-orange" />
                <span className="text-gray-300">
                  <b>תשתיות יציבות:</b> סטנדרטים של אבטחה, גיבויים וקצב שדרוגים קבוע.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 inline-block w-2 h-2 rounded-full bg-saas-orange" />
                <span className="text-gray-300">
                  <b>שירות אישי:</b> תקשורת ישירה בוואטסאפ/טלפון, ללא מוקדים.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 inline-block w-2 h-2 rounded-full bg-saas-orange" />
                <span className="text-gray-300">
                  <b>פתרונות חכמים:</b> התאמה לצרכים שלך – החל מאתר תדמית ועד עומסים.
                </span>
              </li>
            </ul>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <HashLink smooth to="/#pricing" className="inline-block">
                <button className="bg-saas-orange hover:bg-orange-600 text-white font-semibold px-6 py-3 rounded-lg">
                  לראות חבילות
                </button>
              </HashLink>
              <HashLink smooth to="/#faq" className="inline-block">
                <button className="border border-gray-700 hover:border-saas-orange text-white px-6 py-3 rounded-lg">
                  שאלות נפוצות
                </button>
              </HashLink>
            </div>
          </div>

          {/* Image / visual */}
          <div className="relative">
            <div className="absolute -inset-6 bg-saas-orange/10 blur-2xl rounded-3xl pointer-events-none" />
            <img
              src="https://images.unsplash.com/photo-1531297484001-80022131f5a1?q=80&w=1400&auto=format&fit=crop"
              alt="הצוות והסביבה הטכנולוגית שלנו"
              className="relative rounded-2xl border border-gray-800 shadow-xl w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
