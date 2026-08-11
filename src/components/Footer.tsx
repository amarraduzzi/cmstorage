import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { MapPin, Phone, Mail } from 'lucide-react';
import { COQ_MAGIC_LOCATIONS, COQ_MAGIC_LOGO, LOGO_IMG } from '../data/storageData';
import { useLanguage } from '../context/LanguageContext';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  const { t } = useLanguage();
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.footer
      className="bg-[#1A1A1A] text-white pt-16 pb-12 border-t border-gray-800"
      initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-gray-800">
          
          {/* Brand & Group mention */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <img
                src={LOGO_IMG}
                alt="Coq Magic Storage"
                className="w-9 h-9 object-contain rounded-lg"
                referrerPolicy="no-referrer"
              />
              <span className="font-extrabold text-xl tracking-tight text-white">
                Coq Magic <span className="text-[#D42A1F]">Storage</span>
              </span>
            </div>

            <p className="text-xs text-gray-400 leading-relaxed max-w-sm">
              {t.footer.desc}
            </p>

            {/* Restaurant group official credit with small Coq Magic chef logo image beside it */}
            <div className="inline-flex items-center gap-3 px-3.5 py-2 rounded-xl bg-gray-900 border border-gray-800 text-xs text-gray-300">
              <img
                src={COQ_MAGIC_LOGO}
                alt="Logo Groupe Coq Magic"
                className="w-7 h-7 rounded-md object-contain bg-white p-0.5"
                referrerPolicy="no-referrer"
              />
              <span className="font-semibold">{t.footer.groupOfficial}</span>
            </div>
          </div>

          {/* Quick Links / Locations */}
          <div className="lg:col-span-3 space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-gray-400">
              {t.footer.groupAddressesHeader}
            </div>
            <ul className="space-y-1.5 text-xs text-gray-300">
              {COQ_MAGIC_LOCATIONS.map((loc, idx) => (
                <li key={idx} className="flex items-center gap-2">
                  <span className="text-[#D42A1F]">•</span>
                  <span>{loc}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-4 space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-gray-400">
              {t.footer.contactHeader}
            </div>
            <div className="space-y-2 text-xs text-gray-300">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#D42A1F] shrink-0 mt-0.5" />
                <span>Zone Industrielle de Rabat, Lot 42, Avenue Al Majd, Rabat</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#D42A1F] shrink-0" />
                <span className="font-mono">+212 5 37 00 00 00 / +212 6 61 00 00 00</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#D42A1F] shrink-0" />
                <span className="font-mono">contact@coqmagic.ma</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 gap-4">
          <div>
            © {currentYear} {t.footer.copyright} {t.footer.rights}
          </div>

          <div className="flex items-center gap-6">
            <a href="#nos-espaces" className="hover:text-gray-300 transition-colors">
              {t.nav.spaces}
            </a>
            <a href="#tarifs" className="hover:text-gray-300 transition-colors">
              {t.nav.pricing}
            </a>
            <a href="#contact" className="hover:text-gray-300 transition-colors">
              {t.nav.contact}
            </a>
          </div>
        </div>

      </div>
    </motion.footer>
  );
};
