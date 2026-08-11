import React, { useState, useEffect } from 'react';
import { Menu, X, MessageSquare, ChevronRight, ChevronDown } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { Language } from '../i18n/translations';

interface NavbarProps {
  onOpenQuote: (storageType?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenQuote }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleLangChange = (lang: Language) => {
    setLanguage(lang);
  };

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-xs border-b border-gray-100 py-3'
          : 'bg-white border-b border-gray-100 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="group flex items-center gap-2 sm:gap-2.5"
            >
              <img
                src="https://i.ibb.co/pBGsFQV3/coqmagicstorage.webp"
                alt="Coq Magic Storage Logo"
                className="w-8 h-8 sm:w-10 sm:h-10 object-contain rounded-lg shrink-0"
                referrerPolicy="no-referrer"
              />
              <span className="font-extrabold text-sm sm:text-lg lg:text-xl tracking-tight text-[#1A1A1A] leading-none whitespace-nowrap">
                Coq Magic <span className="text-[#D42A1F]">Storage</span>
              </span>
            </a>
          </div>

          {/* Desktop Navigation Links */}
          <nav id="desktop-nav" className="hidden lg:flex items-center gap-6 xl:gap-8">
            <button
              onClick={() => scrollTo('nos-espaces')}
              className="text-sm font-medium text-gray-700 hover:text-[#D42A1F] transition-colors cursor-pointer"
            >
              {t.nav.spaces}
            </button>
            <button
              onClick={() => scrollTo('pourquoi-nous')}
              className="text-sm font-medium text-gray-700 hover:text-[#D42A1F] transition-colors cursor-pointer"
            >
              {t.nav.whyUs}
            </button>
            <button
              onClick={() => scrollTo('tarifs')}
              className="text-sm font-medium text-gray-700 hover:text-[#D42A1F] transition-colors cursor-pointer"
            >
              {t.nav.pricing}
            </button>
            <button
              onClick={() => scrollTo('comment-ca-marche')}
              className="text-sm font-medium text-gray-700 hover:text-[#D42A1F] transition-colors cursor-pointer"
            >
              {t.nav.howItWorks}
            </button>
            <button
              onClick={() => scrollTo('contact')}
              className="text-sm font-medium text-gray-700 hover:text-[#D42A1F] transition-colors cursor-pointer"
            >
              {t.nav.contact}
            </button>
          </nav>

          {/* Desktop Actions & Language Switcher */}
          <div className="hidden lg:flex items-center gap-5">
            {/* Desktop Language Switcher */}
            <div className="flex items-center gap-2 text-xs font-medium text-gray-600">
              <button
                onClick={() => handleLangChange('fr')}
                className={`cursor-pointer transition-colors ${
                  language === 'fr'
                    ? 'font-extrabold text-[#1A1A1A] underline underline-offset-4 decoration-[#D42A1F] decoration-2'
                    : 'text-gray-500 hover:text-[#1A1A1A]'
                }`}
              >
                FR
              </button>
              <span className="text-gray-300 text-[11px]">|</span>
              <button
                onClick={() => handleLangChange('en')}
                className={`cursor-pointer transition-colors ${
                  language === 'en'
                    ? 'font-extrabold text-[#1A1A1A] underline underline-offset-4 decoration-[#D42A1F] decoration-2'
                    : 'text-gray-500 hover:text-[#1A1A1A]'
                }`}
              >
                EN
              </button>
              <span className="text-gray-300 text-[11px]">|</span>
              <button
                onClick={() => handleLangChange('ar')}
                className={`cursor-pointer transition-colors ${
                  language === 'ar'
                    ? 'font-extrabold text-[#1A1A1A] underline underline-offset-4 decoration-[#D42A1F] decoration-2'
                    : 'text-gray-500 hover:text-[#1A1A1A]'
                }`}
              >
                AR
              </button>
            </div>

            {/* Desktop CTAs */}
            <div className="flex items-center gap-2.5">
              <a
                href="https://wa.me/212661000000?text=Bonjour,%20je%20souhaite%20des%20informations%20sur%20vos%20espaces%20de%20stockage%20Coq%20Magic%20Storage."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-lg transition-colors"
              >
                <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />
                <span>{t.nav.whatsapp}</span>
              </a>

              <button
                id="header-cta-devis"
                onClick={() => onOpenQuote()}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-bold text-white bg-[#D42A1F] hover:bg-[#B01F16] rounded-lg shadow-xs transition-all cursor-pointer"
              >
                <span>{t.nav.quoteBtn}</span>
                <ChevronRight className="w-4 h-4 rtl:rotate-180" />
              </button>
            </div>
          </div>

          {/* Mobile Header Right Controls: Persistent Quote CTA + Language Switcher Dropdown + Hamburger Icon */}
          <div className="flex lg:hidden items-center gap-1.5 xs:gap-2">
            {/* Small Persistent Conversion CTA */}
            <button
              id="mobile-header-cta-quote"
              onClick={() => onOpenQuote()}
              className="inline-flex items-center justify-center gap-1 px-2.5 py-2 text-xs font-bold text-white bg-[#D42A1F] hover:bg-[#B01F16] rounded-lg shadow-2xs transition-colors cursor-pointer shrink-0 min-h-[40px]"
            >
              <span className="hidden xs:inline">{t.nav.quoteBtn}</span>
              <span className="xs:hidden">{t.nav.compactQuoteBtn}</span>
              <ChevronRight className="w-3.5 h-3.5 rtl:rotate-180" />
            </button>

            {/* Mobile Language Dropdown Toggle */}
            <div className="relative">
              <button
                onClick={() => setLangMenuOpen(!langMenuOpen)}
                className="flex items-center justify-center gap-0.5 px-2 py-2 text-xs font-extrabold text-gray-800 bg-gray-100 hover:bg-gray-200 rounded-lg min-h-[40px] cursor-pointer"
                aria-label="Change language"
              >
                <span>{language.toUpperCase()}</span>
                <ChevronDown className="w-3.5 h-3.5 text-gray-500" />
              </button>

              {langMenuOpen && (
                <div className="absolute right-0 mt-1 w-24 bg-white border border-gray-200 rounded-xl shadow-lg py-1.5 z-50 animate-in fade-in zoom-in-95">
                  <button
                    onClick={() => {
                      handleLangChange('fr');
                      setLangMenuOpen(false);
                    }}
                    className={`w-full text-left px-3 py-1.5 text-xs font-bold ${
                      language === 'fr' ? 'text-[#D42A1F] bg-red-50' : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    Français
                  </button>
                  <button
                    onClick={() => {
                      handleLangChange('en');
                      setLangMenuOpen(false);
                    }}
                    className={`w-full text-left px-3 py-1.5 text-xs font-bold ${
                      language === 'en' ? 'text-[#D42A1F] bg-red-50' : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    English
                  </button>
                  <button
                    onClick={() => {
                      handleLangChange('ar');
                      setLangMenuOpen(false);
                    }}
                    className={`w-full text-left px-3 py-1.5 text-xs font-bold ${
                      language === 'ar' ? 'text-[#D42A1F] bg-red-50' : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    العربية
                  </button>
                </div>
              )}
            </div>

            {/* Hamburger Toggle Button (min 44x44px touch target) */}
            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="min-w-[44px] min-h-[44px] flex items-center justify-center text-gray-800 hover:text-[#D42A1F] hover:bg-gray-100/80 rounded-lg transition-colors focus:outline-none cursor-pointer shrink-0"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer (Slide-in Menu) */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-gray-200 px-4 pt-4 pb-6 shadow-2xl animate-in slide-in-from-top-2 max-h-[calc(100vh-70px)] overflow-y-auto">
          <div className="flex flex-col gap-1.5">
            {/* Nav Links */}
            <button
              onClick={() => scrollTo('nos-espaces')}
              className="text-start px-3.5 py-3 text-base font-semibold text-gray-800 hover:bg-gray-100/80 hover:text-[#D42A1F] rounded-xl transition-colors cursor-pointer"
            >
              {t.nav.spaces}
            </button>
            <button
              onClick={() => scrollTo('pourquoi-nous')}
              className="text-start px-3.5 py-3 text-base font-semibold text-gray-800 hover:bg-gray-100/80 hover:text-[#D42A1F] rounded-xl transition-colors cursor-pointer"
            >
              {t.nav.whyUs}
            </button>
            <button
              onClick={() => scrollTo('tarifs')}
              className="text-start px-3.5 py-3 text-base font-semibold text-gray-800 hover:bg-gray-100/80 hover:text-[#D42A1F] rounded-xl transition-colors cursor-pointer"
            >
              {t.nav.pricing}
            </button>
            <button
              onClick={() => scrollTo('comment-ca-marche')}
              className="text-start px-3.5 py-3 text-base font-semibold text-gray-800 hover:bg-gray-100/80 hover:text-[#D42A1F] rounded-xl transition-colors cursor-pointer"
            >
              {t.nav.howItWorks}
            </button>
            <button
              onClick={() => scrollTo('contact')}
              className="text-start px-3.5 py-3 text-base font-semibold text-gray-800 hover:bg-gray-100/80 hover:text-[#D42A1F] rounded-xl transition-colors cursor-pointer"
            >
              {t.nav.contact}
            </button>

            {/* CTAs - Full Width Stacked */}
            <div className="pt-4 border-t border-gray-200/80 mt-2 flex flex-col gap-3">
              <a
                href="https://wa.me/212661000000?text=Bonjour,%20je%20souhaite%20des%20informations%20sur%20vos%20espaces%20de%20stockage%20Coq%20Magic%20Storage."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 px-4 py-3.5 text-sm font-bold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-xl transition-colors"
              >
                <MessageSquare className="w-4 h-4 text-emerald-600" />
                <span>{t.nav.whatsapp}</span>
              </a>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenQuote();
                }}
                className="w-full flex items-center justify-center gap-2 px-4 py-3.5 text-sm font-bold text-white bg-[#D42A1F] hover:bg-[#B01F16] rounded-xl shadow-xs transition-colors cursor-pointer"
              >
                <span>{t.nav.quoteBtn}</span>
                <ChevronRight className="w-4 h-4 rtl:rotate-180" />
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
