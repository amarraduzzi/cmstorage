import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { StorageType } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { ArrowRight, CheckCircle2, Info } from 'lucide-react';
import { AnimatedNumber } from './AnimatedNumber';

interface PricingSectionProps {
  onPreFillQuote: (type: StorageType, pallets: number, durationMonths: number) => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({ onPreFillQuote }) => {
  const { t } = useLanguage();
  const shouldReduceMotion = useReducedMotion();

  const handleSelectPlan = (type: StorageType) => {
    onPreFillQuote(type, 10, 3);
    const contactElem = document.getElementById('contact');
    if (contactElem) {
      contactElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const getNumericPrice = (priceStr: string): number => {
    const num = parseInt(priceStr.replace(/\D/g, ''), 10);
    return isNaN(num) ? 0 : num;
  };

  return (
    <section id="tarifs" className="py-16 sm:py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div
          className="max-w-3xl mb-12 sm:mb-16"
          initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#1A1A1A] tracking-tight leading-[1.06]">
            {t.pricing.title}
          </h2>
          <p className="mt-3 text-base sm:text-xl text-gray-600 font-normal leading-relaxed">
            {t.pricing.subtitle}
          </p>
        </motion.div>

        {/* 3 Distinct Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 items-stretch mb-10">
          
          {/* Card 1: Positive */}
          <motion.div
            className="bg-[#FAFAFA] border border-gray-200/90 rounded-2xl p-6 sm:p-7 shadow-2xs hover:shadow-xs transition-all flex flex-col justify-between relative"
            initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : { duration: 0.45, delay: 0, ease: [0.22, 1, 0.36, 1] }
            }
          >
            <div>
              {/* 1. Temp Tag & Range */}
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-gray-200/80 mb-5">
                <span className="inline-flex items-center px-2.5 py-1 bg-blue-50 text-[#2E6E95] border border-blue-200/80 rounded-md text-xs font-bold uppercase tracking-wider font-mono">
                  {t.spaces.tabPositive}
                </span>
                <span className="text-xs font-mono font-extrabold text-[#2E6E95]">0°C à +4°C</span>
              </div>

              {/* 2. Title */}
              <h3 className="text-2xl font-extrabold text-[#1A1A1A] mb-2">{t.pricing.positiveTitle}</h3>

              {/* 3. Short Description */}
              <p className="text-xs sm:text-sm text-gray-600 mb-6 leading-relaxed font-normal min-h-[40px]">
                {t.pricing.positiveDesc}
              </p>

              {/* 4. Price (Direct on card background) */}
              <div className="mb-6 pt-1">
                <div className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">{t.spaces.startingFrom}</div>
                <div className="text-4xl sm:text-5xl font-black text-[#1A1A1A] font-mono tracking-tight mt-1 leading-none">
                  <AnimatedNumber value={getNumericPrice(t.pricing.positivePrice)} />{' '}
                  <span className="text-base font-bold text-gray-600 font-sans">MAD</span>
                </div>
                <div className="text-xs text-gray-500 font-medium mt-1.5">{t.spaces.perPalletMonth}</div>
              </div>

              {/* 5. Feature Specs */}
              <ul className="space-y-2.5 text-xs text-gray-700 font-medium mb-8">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-slate-700 shrink-0" />
                  <span>{t.spaces.minDuration.replace(':', '').trim()} : <strong className="text-[#1A1A1A]">{t.spaces.minMonthValue}</strong></span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-slate-700 shrink-0" />
                  <span>{t.spaces.standardsSanitary.replace(':', '').trim()} : <strong className="text-[#1A1A1A]">HACCP & ONSSA</strong></span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-slate-700 shrink-0" />
                  <span>Secours 100 kVA & surveillance 24/7</span>
                </li>
              </ul>
            </div>

            {/* 6. CTA Button (Always Last) */}
            <button
              onClick={() => handleSelectPlan('positive')}
              className="w-full py-3.5 min-h-[44px] text-xs font-bold text-[#1A1A1A] bg-white hover:bg-[#D42A1F] hover:text-white transition-colors cursor-pointer flex items-center justify-center gap-2 rounded-xl border border-gray-300/80 shadow-2xs"
            >
              <span>{t.pricing.selectBtn}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </button>
          </motion.div>

          {/* Card 2: Negative (Recommandé) */}
          <motion.div
            className="bg-white border-2 border-[#D42A1F] rounded-2xl p-6 sm:p-7 shadow-md transition-all flex flex-col justify-between relative mt-3 md:mt-0"
            initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : { duration: 0.45, delay: 0.1, ease: [0.22, 1, 0.36, 1] }
            }
          >
            {/* Pinned Recommandé Badge */}
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#D42A1F] text-white text-[11px] font-black uppercase tracking-wider px-3.5 py-1 rounded-full shadow-xs whitespace-nowrap z-10">
              {t.pricing.recommendedTag}
            </div>

            <div>
              {/* 1. Temp Tag & Range */}
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-red-100 mb-5">
                <span className="inline-flex items-center px-2.5 py-1 bg-red-50 text-[#D42A1F] border border-red-200/80 rounded-md text-xs font-extrabold uppercase tracking-wider font-mono">
                  {t.spaces.tabNegative}
                </span>
                <span className="text-xs font-mono font-extrabold text-[#D42A1F]">-18°C à -22°C</span>
              </div>

              {/* 2. Title */}
              <h3 className="text-2xl font-extrabold text-[#1A1A1A] mb-2">{t.pricing.negativeTitle}</h3>

              {/* 3. Short Description */}
              <p className="text-xs sm:text-sm text-gray-600 mb-6 leading-relaxed font-normal min-h-[40px]">
                {t.pricing.negativeDesc}
              </p>

              {/* 4. Price (Direct on card background) */}
              <div className="mb-6 pt-1">
                <div className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">{t.spaces.startingFrom}</div>
                <div className="text-4xl sm:text-5xl font-black text-[#1A1A1A] font-mono tracking-tight mt-1 leading-none">
                  <AnimatedNumber value={getNumericPrice(t.pricing.negativePrice)} />{' '}
                  <span className="text-base font-bold text-gray-600 font-sans">MAD</span>
                </div>
                <div className="text-xs text-gray-500 font-medium mt-1.5">{t.spaces.perPalletMonth}</div>
              </div>

              {/* 5. Feature Specs */}
              <ul className="space-y-2.5 text-xs text-gray-700 font-medium mb-8">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#D42A1F] shrink-0" />
                  <span>{t.spaces.minDuration.replace(':', '').trim()} : <strong className="text-[#1A1A1A]">{t.spaces.minMonthValue}</strong></span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#D42A1F] shrink-0" />
                  <span>{t.spaces.standardsSanitary.replace(':', '').trim()} : <strong className="text-[#1A1A1A]">HACCP & ONSSA</strong></span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#D42A1F] shrink-0" />
                  <span>Grand Froid -18°C Garanti & Secours 100 kVA</span>
                </li>
              </ul>
            </div>

            {/* 6. CTA Button (Always Last) */}
            <button
              onClick={() => handleSelectPlan('negative')}
              className="w-full py-3.5 min-h-[44px] text-xs font-bold text-white bg-[#D42A1F] hover:bg-[#B01F16] transition-colors cursor-pointer shadow-xs flex items-center justify-center gap-2 rounded-xl"
            >
              <span>{t.pricing.selectBtn}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </button>
          </motion.div>

          {/* Card 3: Sec */}
          <motion.div
            className="bg-[#FAFAFA] border border-gray-200/90 rounded-2xl p-6 sm:p-7 shadow-2xs hover:shadow-xs transition-all flex flex-col justify-between relative"
            initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : { duration: 0.45, delay: 0.2, ease: [0.22, 1, 0.36, 1] }
            }
          >
            <div>
              {/* 1. Temp Tag & Range */}
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-gray-200/80 mb-5">
                <span className="inline-flex items-center px-2.5 py-1 bg-amber-50 text-amber-900 border border-amber-200/80 rounded-md text-xs font-bold uppercase tracking-wider font-mono">
                  {t.spaces.tabSec}
                </span>
                <span className="text-xs font-mono font-extrabold text-amber-900">+18°C à +22°C</span>
              </div>

              {/* 2. Title */}
              <h3 className="text-2xl font-extrabold text-[#1A1A1A] mb-2">{t.pricing.secTitle}</h3>

              {/* 3. Short Description */}
              <p className="text-xs sm:text-sm text-gray-600 mb-6 leading-relaxed font-normal min-h-[40px]">
                {t.pricing.secDesc}
              </p>

              {/* 4. Price (Direct on card background) */}
              <div className="mb-6 pt-1">
                <div className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">{t.spaces.startingFrom}</div>
                <div className="text-4xl sm:text-5xl font-black text-[#1A1A1A] font-mono tracking-tight mt-1 leading-none">
                  <AnimatedNumber value={getNumericPrice(t.pricing.secPrice)} />{' '}
                  <span className="text-base font-bold text-gray-600 font-sans">MAD</span>
                </div>
                <div className="text-xs text-gray-500 font-medium mt-1.5">{t.spaces.perPalletMonth}</div>
              </div>

              {/* 5. Feature Specs */}
              <ul className="space-y-2.5 text-xs text-gray-700 font-medium mb-8">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-slate-700 shrink-0" />
                  <span>{t.spaces.minDuration.replace(':', '').trim()} : <strong className="text-[#1A1A1A]">{t.spaces.minMonthValue}</strong></span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-slate-700 shrink-0" />
                  <span>{t.spaces.standardsSanitary.replace(':', '').trim()} : <strong className="text-[#1A1A1A]">HACCP & ONSSA</strong></span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-slate-700 shrink-0" />
                  <span>Contrôle d'hygiène & accès sécurisé 24/7</span>
                </li>
              </ul>
            </div>

            {/* 6. CTA Button (Always Last) */}
            <button
              onClick={() => handleSelectPlan('sec')}
              className="w-full py-3.5 min-h-[44px] text-xs font-bold text-[#1A1A1A] bg-white hover:bg-[#D42A1F] hover:text-white transition-colors cursor-pointer flex items-center justify-center gap-2 rounded-xl border border-gray-300/80 shadow-2xs"
            >
              <span>{t.pricing.selectBtn}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </button>
          </motion.div>

        </div>

        {/* Footnote Bar directly below cards */}
        <div className="p-4 bg-[#FAFAFA] border border-gray-200/90 rounded-xl text-xs sm:text-sm text-gray-600 flex items-start gap-3 shadow-2xs">
          <Info className="w-4 h-4 text-[#2E6E95] shrink-0 mt-0.5" />
          <span className="leading-relaxed font-normal">{t.pricing.priceNote}</span>
        </div>

      </div>
    </section>
  );
};

