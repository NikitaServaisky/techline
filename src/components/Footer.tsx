import React from "react";
import { Link } from "react-router-dom";
import { HashLink } from "react-router-hash-link";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer dir="rtl" className="bg-saas-black border-t border-gray-800 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand & About */}
          <div>
            <HashLink to="#top" className="inline-block mb-4" aria-label="TechLine - דף הבית">
              <span className="text-2xl font-bold bg-gradient-to-r from-saas-orange to-amber-500 bg-clip-text text-transparent">
                TechLine
              </span>
            </HashLink>
            <p className="text-gray-400 mb-4">
              תשתיות יציבות, שירות אישי ופתרונות חכמים לעסקים קטנים ובינוניים.
            </p>

            {/* Contact quick */}
            <ul className="text-gray-400 text-sm space-y-2">
              <li>טלפון: <a href="tel:+972547719304" className="hover:text-saas-orange">054-771-9304</a></li>
              <li>וואטסאפ: <a href="https://wa.me/972547719304" className="hover:text-saas-orange" target="_blank" rel="noopener noreferrer">פתח שיחה</a></li>
              <li>אימייל: <a href="mailto:hello@techline.co.il" className="hover:text-saas-orange">hello@techline.co.il</a></li>
              <li>שעות פעילות: א׳–ה׳ 09:00–18:00</li>
              {/* <li>ימי ו' לסרוגין: 09:00-12:00</li> */}
            </ul>

            {/* Social */}
            {/* <div className="flex gap-4 mt-4">
              <a href="https://t.me/your_username" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-saas-orange" aria-label="Telegram">
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor"><path d="M9.036 15.803l-.376 5.303..."/></svg>
              </a>
              <a href="https://www.linkedin.com/in/your_profile" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-saas-orange" aria-label="LinkedIn">
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554V14.86..."/></svg>
              </a>
              <a href="https://github.com/your_org_or_user" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-saas-orange" aria-label="GitHub">
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5A11.5 11.5 0 000 12..."/></svg>
              </a>
            </div> */}
          </div>

          {/* Product */}
          <div>
            <h3 className="text-lg font-semibold mb-4">מוצר</h3>
            <ul className="space-y-3">
              <li><HashLink smooth to="/#top" className="text-gray-400 hover:text-saas-orange">דף הבית</HashLink></li>
              <li><HashLink smooth to="/#features" className="text-gray-400 hover:text-saas-orange">תכונות</HashLink></li>
              <li><HashLink smooth to="/#pricing" className="text-gray-400 hover:text-saas-orange">חבילות ותמחור</HashLink></li>
              <li><HashLink smooth to="/#faq" className="text-gray-400 hover:text-saas-orange">שאלות נפוצות</HashLink></li>
              <li><Link to="order" className="text-gray-400 hover:text-saas-orange">טופס הזמנה</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-lg font-semibold mb-4">חברה</h3>
            <ul className="space-y-3">
              <li><HashLink smooth to="about" className="text-gray-400 hover:text-saas-orange">מי אנחנו</HashLink></li>
              <li><Link to="contact" className="text-gray-400 hover:text-saas-orange">צור קשר</Link></li>
              <li><span className="text-gray-500">בלוג (בקרוב)</span></li>
              <li><span className="text-gray-500">לקוחות מספרים (בקרוב)</span></li>
            </ul>
          </div>

          {/* Legal (כשתוסיף עמודים – החלף ל-Links אמיתיים) */}
          <div>
            <h3 className="text-lg font-semibold mb-4">משפטי</h3>
            <ul className="space-y-3">
              <li><Link to="/legal/term" className="text-gray-400 hover:text-saas-orange">תקנון השירות</Link></li>
              <li><Link to="/legal/privacy" className="text-gray-400 hover:text-saas-orange">מדיניות פרטיות</Link></li>
              <li><Link to="/legal/cookies" className="text-gray-400 hover:text-saas-orange">מדיניות עוגיות</Link></li>
              <li><Link to="/legal/cancellation" className="text-gray-400 hover:text-saas-orange">מדיניות ביטול</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
          <p>© {year} TechLine. All rights reserved.</p>
          <p className="mt-1">
            Distributed by{" "}
            <a
              href="https://themewagon.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-saas-orange hover:underline"
            >
              ThemeWagon
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
