import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "איך התמחור עובד – חודשי או שנתי?",
    answer:
      "ברירת המחדל היא תשלום חודשי מתחדש. ניתן לעבור לתשלום שנתי בהנחה. ניתן לשדרג/להוריד חבילה בכל רגע – השדרוג מידי, ההורדה נכנסת בתחילת המחזור הבא.",
  },
  {
    question: "איך מבטלים מנוי?",
    answer:
      "מבטלים דרך יצירת קשר קצרה (ווטסאפ/מייל). הביטול נכנס לתוקף בסוף המחזור החודשי ששולם. אם שילמת לשנה מראש – החזר יתבצע לפי מדיניות ההחזר/זיכוי כפי שמופיעה בתקנון.",
  },
  {
    question: "יש גיבויים וכמה זמן נשמרים?",
    answer:
      "כן. לכל חבילה יש חלון גיבוי שונה (לדוגמה: 7/14/30 ימים). ניתן לבקש שחזור דרך התמיכה. לאחר ביטול שירות – שומרים עותקים ל-30 ימים נוספים ולאחר מכן מוחקים לצמיתות.",
  },
  {
    question: "מה רמת הזמינות (SLA) ומה קורה אם האתר נופל?",
    answer:
      "אנו מכוונים לזמינות גבוהה (99.9% ומעלה). יש ניטור 24/7 והתראות. במקרה תקלה – מטפלים ומעדכנים עד לפתרון. בחבילות הגבוהות יש עדיפות טיפול.",
  },
  {
    question: "איזה תמיכה כלולה?",
    answer:
      "בבסיס: תמיכה במייל. במקצועי: עדיפות + ווטסאפ. בארגוני: 24/7 טלפוני וערוץ ישיר. זמני מענה מפורטים בתקנון.",
  },
  {
    question: "אפשר להעביר אתר קיים אליכם?",
    answer:
      "כן. נשמח להעביר אתר קיים (WordPress/React וכד׳). ההעברה כוללת קבצים, מסד נתונים ותעודת SSL. אתרים מורכבים במיוחד עשויים לדרוש תמחור חד-פעמי.",
  },
  {
    question: "אפשר להרחיב נפח/תעבורה לפי צורך?",
    answer:
      "בטח. ניתן להוסיף נפח/תעבורה בתשלום לפי שימוש (PAYG) או לשדרג חבילה. נעזור לבחור את האופציה המשתלמת עבורך.",
  },
  {
    question: "איך מטפלים באבטחה?",
    answer:
      "תעודות SSL אוטומטיות, עדכוני אבטחה שוטפים, חומת אש ברמת השרת וניטור פגיעויות בחבילות הגבוהות. ממליצים גם על הקשחות ייעודיות לפי מערכת/אתר.",
  },
];

const FaqSection = () => {
  return (
    <div id="faq" dir="rtl" className="bg-saas-black py-16 md:py-24 border-t border-gray-800">
      <div className="section-container">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            שאלות <span className="gradient-text">נפוצות</span>
          </h2>
          <p className="text-gray-300 font-semibold drop-shadow-[0_0_2px_rgba(255,255,255,0.16)]">
            תשובות קצרות וברורות על האירוח, התמיכה והחיוב. עוד פרטים בתקנון.
          </p>
        </div>

        <div className="max-w-3xl mx-auto bg-saas-darkGray rounded-xl p-6 md:p-8 border border-gray-800 card-shadow">
          {/* Single-open accordion for clean UX */}
          <Accordion type="single" collapsible className="space-y-2">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="border-b border-gray-800 last:border-0"
              >
                <AccordionTrigger className="text-right text-white hover:text-saas-orange py-4">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-gray-300 pb-4 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </div>
  );
};

export default FaqSection;
