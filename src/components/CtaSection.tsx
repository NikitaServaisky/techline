import React from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const CtaSection = () => {
  return (
    <div id="cta" className="bg-saas-darkGray py-16 md:py-20">
      <div className="section-container">
        <div className="bg-gradient-to-r from-saas-orange/20 to-amber-600/20 rounded-2xl p-8 md:p-12 relative overflow-hidden">
          {/* Abstract glow effect */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-saas-orange opacity-20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-amber-600 opacity-10 rounded-full blur-3xl"></div>

          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="md:w-2/3">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                מוכן לתת לעסק שלך שקט טכנולוגי?
              </h2>
              <p className="text-gray-300 mb-6 max-w-xl">
                אנו דואגים לשרתים, לגיבויים ולאבטחה – כדי שאתה תתמקד בצמיחה של
                העסק. הצטרף עוד היום ותהנה מתשתית יציבה ושירות אישי.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button className="bg-saas-orange hover:bg-orange-600 text-white font-semibold">
                  <Link to="/order">הזמן חבילה עכשיו</Link>
                </Button>
                <Button
                  variant="outline"
                  className="border-saas-orange text-saas-orange hover:bg-saas-orange hover:text-white"
                >
                  <Link to="/contact">דבר עם נציג</Link>
                </Button>
              </div>
            </div>

            <div className="md:w-1/3">
              <img
                src="https://images.unsplash.com/photo-1606857521015-7f9fcf423740?auto=format&fit=crop&w=300&h=300&q=80"
                alt="Dashboard Preview"
                className="rounded-lg w-full card-shadow"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CtaSection;
