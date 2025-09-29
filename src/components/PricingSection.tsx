import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

const PricingSection = () => {
  const [isAnnual, setIsAnnual] = useState(true);

  const plans = [
    { name: "בסיס", monthlyPrice: 69, annualPrice: 55, description: "מתאים לאתרי תדמית ועסקים קטנים בתחילת הדרך",
      features: ["1 אתר","תעודת SSL אוטומטית","אחסון 10GB","גיבוי יומי בסיסי (7 ימים)","ניטור תקינות בסיסי","תמיכה במייל"],
      isPopular: false, ctaText: "התחל עם בסיס" },
    { name: "מקצועי", monthlyPrice: 149, annualPrice: 119, description: "פתרון אמין לעסקים פעילים ואתרי וורדפרס/ריאקט",
      features: ["עד 3 אתרים","תעודת SSL אוטומטית","אחסון 50GB","גיבוי יומי (14 ימים) + שחזור","ניטור 24/7 והתראות","CDN בסיסי","עדכוני אבטחה שוטפים","תמיכה בוואטסאפ/מייל"],
      isPopular: true, ctaText: "הכי משתלם – הצטרף למקצועי" },
    { name: "ארגוני", monthlyPrice: 349, annualPrice: 279, description: "מותאם לפרויקטים חשובים, עומסים וצרכים מותאמים",
      features: ["אתרים ללא הגבלה (בתוך המשאבים)","SSL מתקדם וניהול דומיינים","אחסון 200GB","גיבוי מתקדם (30 ימים) + DR","ניטור מתקדם + דשבורד","CI/CD בסיסי ולוגים","עדכוני אבטחה וניטור פגיעויות","תמיכה טלפונית 24/7"],
      isPopular: false, ctaText: "דברו איתנו לארגוני" },
  ];

  const period = isAnnual ? "annual" : "monthly";

  return (
    <div id="pricing" dir="rtl" className="bg-gradient-to-b from-saas-darkGray to-saas-black py-16 md:py-24">
      <div className="section-container">
        {/* כותרות... */}

        {/* מתג חודשי/שנתי */}
        <div className="grid grid-cols-[auto_auto_auto] justify-center items-center gap-x-3 mb-12">
          <span className={`w-16 text-center text-sm font-medium ${isAnnual ? "text-saas-orange" : "text-gray-400"}`}>
            שנתי <span className="text-xs text-saas-orange">(חיסכון ~20%)</span>
          </span>
          <button
            onClick={() => setIsAnnual(!isAnnual)}
            aria-label="Toggle monthly/annual pricing"
            className={`relative inline-flex h-7 w-14 items-center rounded-full transition-colors ${isAnnual ? "bg-saas-orange" : "bg-gray-600"}`}
          >
            <span className={`absolute top-1 left-1 h-5 w-5 rounded-full bg-white transition-transform ${isAnnual ? "translate-x-7" : "translate-x-0"}`} />
          </button>
          <span className={`w-16 text-center text-sm font-medium ${!isAnnual ? "text-saas-orange" : "text-gray-400"}`}>חודשי</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`rounded-2xl p-8 transition-all duration-300 ${
                plan.isPopular
                  ? "bg-gradient-to-b from-saas-orange/20 to-saas-black border border-saas-orange/30 hover:-translate-y-2"
                  : "bg-saas-darkGray border border-gray-800 hover:-translate-y-1"
              }`}
            >
              {plan.isPopular && (
                <span className="bg-saas-orange text-saas-black text-xs font-bold px-3 py-1 rounded-full uppercase mb-4 inline-block">
                  הכי פופולרי
                </span>
              )}

              <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
              <p className="text-gray-400 mb-6">{plan.description}</p>

              <div className="mb-6">
                <span className="text-4xl font-bold">₪{isAnnual ? plan.annualPrice : plan.monthlyPrice}</span>
                <span className="text-gray-400"> /לחודש</span>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-saas-orange mt-0.5 shrink-0" />
                    <span className="text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* ניווט ל-/order עם plan & period */}
              <Button
                asChild
                className={`w-full ${
                  plan.isPopular
                    ? "bg-saas-orange hover:bg-orange-600 text-white"
                    : "bg-secondary border border-saas-orange/30 hover:border-saas-orange text-white"
                }`}
              >
                <Link to={`/order?plan=${encodeURIComponent(plan.name)}&period=${period}`}>
                  {plan.ctaText}
                </Link>
              </Button>

              <div className="text-xs text-gray-500 mt-4 text-center">
                ניתן לשדרג/להוריד חבילה בכל רגע. ללא התחייבות.
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-sm md:text-base font-semibold text-gray-300 mt-8">
          המחירים מיועדים לאחסון וניהול תשתיות. פיתוח מותאם אישית מתומחר בנפרד.
        </p>
      </div>
    </div>
  );
};

export default PricingSection;
