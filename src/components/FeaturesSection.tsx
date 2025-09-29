import React from "react";
import { Shield, Clock, Server, Code, Users, Wrench } from "lucide-react";

const features = [
  {
    icon: <Shield className="h-6 w-6 text-saas-orange" />,
    title: "אבטחה מתקדמת",
    description: "שמירה על המידע שלך עם שכבות הגנה חכמות ועדכונים שוטפים."
  },
  {
    icon: <Clock className="h-6 w-6 text-saas-orange" />,
    title: "זמינות 24/7",
    description: "המערכת פועלת תמיד, גם כשאתה ישן – העסק שלך נשאר באוויר."
  },
  {
    icon: <Server className="h-6 w-6 text-saas-orange" />,
    title: "אירוח יציב",
    description: "שרתים מבוססי לינוקס ודוקר, עם ביצועים אמינים לכל צורך."
  },
  {
    icon: <Code className="h-6 w-6 text-saas-orange" />,
    title: "פיתוח מותאם אישית",
    description: "בניית אתרים ואפליקציות בהתאמה מלאה לצרכים של העסק שלך."
  },
  {
    icon: <Users className="h-6 w-6 text-saas-orange" />,
    title: "שירות אישי",
    description: "מענה מהיר ואישי – כי לכל עסק מגיע יחס ישיר וקשוב."
  },
  {
    icon: <Wrench className="h-6 w-6 text-saas-orange" />,
    title: "תמיכה ותחזוקה",
    description: "אנחנו דואגים לתפעול שוטף כדי שאתה תתמקד בהצלחות שלך."
  }
];

const FeaturesSection = () => {
  return (
    <div id="features" className="bg-saas-black py-16 md:py-24">
      <div className="section-container">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            תשתיות יציבות, <span className="gradient-text">שירות אישי</span>,
            פתרונות חכמים
          </h2>
          <p className="text-gray-400">
            אנחנו דואגים לתשתיות הטכנולוגיות, כדי שאתה תוכל להתמקד בצמיחה של
            העסק.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-saas-darkGray p-6 rounded-xl border border-gray-800 hover:border-saas-orange/50 transition-all duration-300 card-shadow"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="bg-saas-orange/10 w-12 h-12 flex items-center justify-center rounded-lg mb-4">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold mb-2 text-white">
                {feature.title}
              </h3>
              <p className="text-gray-400">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FeaturesSection;
