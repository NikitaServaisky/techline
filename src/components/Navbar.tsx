import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { HashLink } from "react-router-hash-link";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => setIsOpen(!isOpen);

  // Active only when we're on home (/) and the hash matches
  const isActiveHash = (hash: string) =>
    location.pathname === "/" && location.hash === hash;

  return (
    <nav className="bg-saas-black/80 backdrop-blur border-b border-gray-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">

          {/* Brand */}
          <HashLink
            smooth
            to="/#top"
            className="text-2xl font-bold bg-gradient-to-r from-saas-orange to-amber-500 bg-clip-text text-transparent"
            onClick={() => setIsOpen(false)}
          >
            TechLine
          </HashLink>

          {/* Desktop menu */}
          <div className="hidden md:flex items-center gap-2">
            <HashLink
              smooth
              to="/#features"
              className={`px-3 py-2 text-sm font-medium transition-colors ${
                isActiveHash("#features")
                  ? "text-saas-orange"
                  : "text-white hover:text-saas-orange"
              }`}
            >
              תכונות
            </HashLink>
            <HashLink
              smooth
              to="/#pricing"
              className={`px-3 py-2 text-sm font-medium transition-colors ${
                isActiveHash("#pricing")
                  ? "text-saas-orange"
                  : "text-white hover:text-saas-orange"
              }`}
            >
              חבילות ותמחור
            </HashLink>
            <HashLink
              smooth
              to="/#faq"
              className={`px-3 py-2 text-sm font-medium transition-colors ${
                isActiveHash("#faq")
                  ? "text-saas-orange"
                  : "text-white hover:text-saas-orange"
              }`}
            >
              שאלות נפוצות
            </HashLink>
          </div>

          {/* Mobile burger */}
          <div className="md:hidden">
            <button onClick={toggleMenu} className="p-2 text-white">
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-saas-darkGray border-t border-gray-800">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <HashLink
              smooth
              to="/#features"
              className={`block px-3 py-2 text-base font-medium ${
                isActiveHash("#features")
                  ? "text-saas-orange"
                  : "text-white hover:text-saas-orange"
              }`}
              onClick={() => setIsOpen(false)}
            >
              תכונות
            </HashLink>
            <HashLink
              smooth
              to="/#pricing"
              className={`block px-3 py-2 text-base font-medium ${
                isActiveHash("#pricing")
                  ? "text-saas-orange"
                  : "text-white hover:text-saas-orange"
              }`}
              onClick={() => setIsOpen(false)}
            >
              חבילות ותמחור
            </HashLink>
            <HashLink
              smooth
              to="/#faq"
              className={`block px-3 py-2 text-base font-medium ${
                isActiveHash("#faq")
                  ? "text-saas-orange"
                  : "text-white hover:text-saas-orange"
              }`}
              onClick={() => setIsOpen(false)}
            >
              שאלות נפוצות
            </HashLink>

            <HashLink smooth to="/#pricing" onClick={() => setIsOpen(false)} className="block px-3 py-2">
              <Button className="w-full bg-saas-orange hover:bg-orange-600 text-white font-semibold">
                הזמן עכשיו
              </Button>
            </HashLink>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
