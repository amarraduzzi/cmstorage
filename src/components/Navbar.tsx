import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import {
  Menu,
  X,
  MessageSquare,
  ChevronRight,
  ChevronDown,
  Package,
  ShieldCheck,
  Tag,
  Sliders,
  PhoneCall,
  Globe
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { Language } from '../i18n/translations';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';

interface NavbarProps {
  onOpenQuote: (storageType?: string) => void;
}

const SECTIONS = ['nos-espaces', 'pourquoi-nous', 'tarifs', 'comment-ca-marche', 'contact'];

export const Navbar: React.FC<NavbarProps> = ({ onOpenQuote }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const [mounted, setMounted] = useState(false);
  const { language, setLanguage, t } = useLanguage();
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const scrollPos = window.scrollY + 140;
      for (let i = SECTIONS.length - 1; i >= 0; i--) {
        const sectionId = SECTIONS[i];
        const el = document.getElementById(sectionId);
        if (el) {
          if (scrollPos >= el.offsetTop) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
      document.body.style.touchAction = 'none';
    } else {
      document.body.style.overflow = '';
      document.body.style.touchAction = '';
    }
    return () => {
      document.body.style.overflow = '';
      document.body.style.touchAction = '';
    };
  }, [mobileMenuOpen]);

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

  const navItems = [
    { id: 'nos-espaces', label: t.nav.spaces, icon: Package },
    { id: 'pourquoi-nous', label: t.nav.whyUs, icon: ShieldCheck },
    { id: 'tarifs', label: t.nav.pricing, icon: Tag },
    { id: 'comment-ca-marche', label: t.nav.howItWorks, icon: Sliders },
    { id: 'contact', label: t.nav.contact, icon: PhoneCall }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.05
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: language === 'ar' ? -16 : 16 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.25, ease: [0.22, 1, 0.36, 1] }
    }
  };

  const ctaVariants = {
    hidden: { opacity: 0, y: 12 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.28, delay: 0.22, ease: [0.22, 1, 0.36, 1] }
    }
  };

  return (
    <>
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
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => scrollTo(item.id)}
                  className={`text-sm transition-colors cursor-pointer ${
                    isActive
                      ? 'font-extrabold text-[#D42A1F]'
                      : 'font-medium text-gray-700 hover:text-[#D42A1F]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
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
                <div className="absolute right-0 rtl:right-auto rtl:left-0 mt-1 w-24 bg-white border border-gray-200 rounded-xl shadow-lg py-1.5 z-50 animate-in fade-in zoom-in-95">
                  <button
                    onClick={() => {
                      handleLangChange('fr');
                      setLangMenuOpen(false);
                    }}
                    className={`w-full text-left rtl:text-right px-3 py-1.5 text-xs font-bold ${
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
                    className={`w-full text-left rtl:text-right px-3 py-1.5 text-xs font-bold ${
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
                    className={`w-full text-left rtl:text-right px-3 py-1.5 text-xs font-bold ${
                      language === 'ar' ? 'text-[#D42A1F] bg-red-50' : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    العربية
                  </button>
                </div>
              )}
            </div>

            {/* Hamburger Toggle Button */}
            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(true)}
              className="min-w-[44px] min-h-[44px] flex items-center justify-center text-gray-800 hover:text-[#D42A1F] hover:bg-gray-100/80 rounded-lg transition-colors focus:outline-none cursor-pointer shrink-0"
              aria-label="Toggle navigation menu"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>

    </header>

    {/* Mobile Menu Drawer Overlay via React Portal directly on document.body */}
    {mounted &&
      createPortal(
        <AnimatePresence>
          {mobileMenuOpen && (
            <div className="fixed inset-0 top-0 left-0 right-0 bottom-0 w-screen h-screen h-[100dvh] z-[99999] lg:hidden">
              {/* Backdrop */}
              <motion.div
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={() => setMobileMenuOpen(false)}
                className="absolute inset-0 bg-black/50 backdrop-blur-xs"
              />

              {/* Drawer Panel */}
              <motion.div
                initial={
                  shouldReduceMotion
                    ? { opacity: 1 }
                    : { opacity: 0, x: language === 'ar' ? '-100%' : '100%' }
                }
                animate={{ opacity: 1, x: 0 }}
                exit={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, x: language === 'ar' ? '-100%' : '100%' }
                }
                transition={
                  shouldReduceMotion
                    ? { duration: 0 }
                    : { duration: 0.28, ease: [0.22, 1, 0.36, 1] }
                }
                className="absolute top-0 bottom-0 right-0 rtl:right-auto rtl:left-0 w-[88vw] max-w-sm sm:max-w-md bg-[#F7F6F4] h-full h-[100dvh] shadow-2xl flex flex-col justify-between p-5 sm:p-6 overflow-y-auto"
              >
                {/* Top Drawer Header with Brand & Restyled Close Button */}
                <div>
                  <div className="flex items-center justify-between gap-3 pb-5 border-b border-gray-200/80 mb-5">
                    <div className="flex items-center gap-2.5">
                      <img
                        src="https://i.ibb.co/pBGsFQV3/coqmagicstorage.webp"
                        alt="Coq Magic Storage Logo"
                        className="w-8 h-8 object-contain rounded-lg shrink-0"
                        referrerPolicy="no-referrer"
                      />
                      <span className="font-extrabold text-base tracking-tight text-[#1A1A1A]">
                        Coq Magic <span className="text-[#D42A1F]">Storage</span>
                      </span>
                    </div>

                    {/* Restyled Close Icon with Circular Background */}
                    <button
                      onClick={() => setMobileMenuOpen(false)}
                      className="w-10 h-10 rounded-full bg-gray-200/80 hover:bg-gray-300 text-[#1A1A1A] flex items-center justify-center transition-colors cursor-pointer shrink-0"
                      aria-label="Close navigation menu"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Staggered Navigation Items */}
                  <motion.nav
                    variants={shouldReduceMotion ? {} : containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="divide-y divide-gray-200/80 border-y border-gray-200/80 mb-6 bg-white/60 rounded-2xl overflow-hidden border border-gray-200/60 shadow-2xs"
                  >
                    {navItems.map((item) => {
                      const IconComponent = item.icon;
                      const isActive = activeSection === item.id;

                      return (
                        <motion.div key={item.id} variants={shouldReduceMotion ? {} : itemVariants}>
                          <button
                            onClick={() => scrollTo(item.id)}
                            className={`w-full flex items-center gap-3.5 px-4 py-3.5 text-start transition-all cursor-pointer group ${
                              isActive
                                ? 'bg-white text-[#D42A1F] font-extrabold border-s-4 border-[#D42A1F] shadow-2xs'
                                : 'text-gray-800 hover:bg-white/80 hover:text-[#1A1A1A] font-bold border-s-4 border-transparent'
                            }`}
                          >
                            <IconComponent
                              className={`w-5 h-5 shrink-0 transition-colors ${
                                isActive
                                  ? 'text-[#D42A1F]'
                                  : 'text-gray-500 group-hover:text-[#1A1A1A]'
                              }`}
                            />
                            <span className="text-sm tracking-tight">{item.label}</span>
                          </button>
                        </motion.div>
                      );
                    })}
                  </motion.nav>

                  {/* Language Switcher inside Mobile Menu */}
                  <div className="p-3 bg-white/80 border border-gray-200/80 rounded-xl flex items-center justify-between mb-6 shadow-2xs">
                    <div className="flex items-center gap-2 text-xs font-bold text-gray-600">
                      <Globe className="w-4 h-4 text-gray-500" />
                      <span>Langue / Language</span>
                    </div>
                    <div className="flex items-center gap-1 bg-gray-100 p-1 rounded-lg border border-gray-200/70">
                      <button
                        onClick={() => handleLangChange('fr')}
                        className={`px-2.5 py-1 text-xs font-bold rounded-md transition-colors cursor-pointer ${
                          language === 'fr'
                            ? 'bg-[#1A1A1A] text-white shadow-2xs'
                            : 'text-gray-600 hover:text-gray-900'
                        }`}
                      >
                        FR
                      </button>
                      <button
                        onClick={() => handleLangChange('en')}
                        className={`px-2.5 py-1 text-xs font-bold rounded-md transition-colors cursor-pointer ${
                          language === 'en'
                            ? 'bg-[#1A1A1A] text-white shadow-2xs'
                            : 'text-gray-600 hover:text-gray-900'
                        }`}
                      >
                        EN
                      </button>
                      <button
                        onClick={() => handleLangChange('ar')}
                        className={`px-2.5 py-1 text-xs font-bold rounded-md transition-colors cursor-pointer ${
                          language === 'ar'
                            ? 'bg-[#1A1A1A] text-white shadow-2xs'
                            : 'text-gray-600 hover:text-gray-900'
                        }`}
                      >
                        AR
                      </button>
                    </div>
                  </div>
                </div>

                {/* Bottom CTAs - WhatsApp (Outline/Ghost Style) + Devis Primary Button */}
                <motion.div
                  variants={shouldReduceMotion ? {} : ctaVariants}
                  initial="hidden"
                  animate="visible"
                  className="pt-4 border-t border-gray-200/80 mt-auto space-y-3"
                >
                  {/* WhatsApp Direct: Outline / Ghost style */}
                  <a
                    href="https://wa.me/212661000000?text=Bonjour,%20je%20souhaite%20des%20informations%20sur%20vos%20espaces%20de%20stockage%20Coq%20Magic%20Storage."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 px-4 py-3.5 text-xs sm:text-sm font-bold text-emerald-800 bg-white border border-emerald-500/80 hover:bg-emerald-50 hover:border-emerald-600 active:scale-[0.99] transition-all rounded-xl shadow-2xs cursor-pointer"
                  >
                    <MessageSquare className="w-4 h-4 text-emerald-600" />
                    <span>{t.nav.whatsapp}</span>
                  </a>

                  {/* Demander un devis: Solid red primary button */}
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenQuote();
                    }}
                    className="w-full flex items-center justify-center gap-2 px-4 py-3.5 text-xs sm:text-sm font-extrabold text-white bg-[#D42A1F] hover:bg-[#B01F16] active:scale-[0.99] transition-all rounded-xl shadow-2xs cursor-pointer"
                  >
                    <span>{t.nav.quoteBtn}</span>
                    <ChevronRight className="w-4 h-4 rtl:rotate-180" />
                  </button>
                </motion.div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>,
        document.body
      )}
  </>
  );
};

