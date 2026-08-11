import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { Coins, CalendarDays, ShieldCheck, Zap, MapPin, Building2 } from 'lucide-react';

export const WhyCoqMagic: React.FC = () => {
  const { t } = useLanguage();
  const shouldReduceMotion = useReducedMotion();

  const reasons = [
    {
      num: '01',
      title: t.whyUs.reason1Title,
      desc: t.whyUs.reason1Desc,
      colorClass: 'text-[#D42A1F]',
      badges: [
        {
          label: t.whyUs.reason1Badge,
          icon: Coins,
          iconColor: 'text-emerald-400',
        },
      ],
    },
    {
      num: '02',
      title: t.whyUs.reason2Title,
      desc: t.whyUs.reason2Desc,
      colorClass: 'text-[#2E6E95]',
      badges: [
        {
          label: t.whyUs.reason2Badge,
          icon: CalendarDays,
          iconColor: 'text-cyan-400',
        },
      ],
    },
    {
      num: '03',
      title: t.whyUs.reason3Title,
      desc: t.whyUs.reason3Desc,
      colorClass: 'text-slate-900',
      badges: [
        {
          label: t.whyUs.reason3Badge1,
          icon: ShieldCheck,
          iconColor: 'text-emerald-400',
        },
        {
          label: t.whyUs.reason3Badge2,
          icon: Zap,
          iconColor: 'text-amber-400',
        },
      ],
    },
  ];

  return (
    <section id="pourquoi-nous" className="py-16 sm:py-20 lg:py-28 bg-[#F7F6F4]">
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
            {t.whyUs.title}
          </h2>
          <p className="mt-4 text-base sm:text-xl text-gray-600 font-normal leading-relaxed">
            {t.whyUs.subtitle}
          </p>
        </motion.div>

        {/* 3 Distinct Visual Reason Blocks */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mb-12 sm:mb-16">
          {reasons.map((item, idx) => (
            <motion.div
              key={idx}
              className="bg-white border border-gray-200/90 rounded-2xl p-6 sm:p-7 shadow-2xs hover:shadow-xs transition-all flex flex-col justify-between relative overflow-hidden group"
              initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.45,
                delay: shouldReduceMotion ? 0 : idx * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {/* Background index numeral accent */}
              <div className="absolute -top-3 ltr:-right-2 rtl:-left-2 text-6xl sm:text-7xl font-black font-mono text-gray-100 select-none pointer-events-none group-hover:text-gray-200/80 transition-colors">
                {item.num}
              </div>

              <div>
                {/* Header Row: Large Display Index + Title */}
                <div className="flex items-center gap-3 mb-3 relative z-10">
                  <span className={`text-2xl sm:text-3xl font-black font-mono tracking-tight ${item.colorClass}`}>
                    {item.num}
                  </span>
                  <div className="h-4 w-[1px] bg-gray-200" />
                  <h3 className="text-lg sm:text-xl font-extrabold text-[#1A1A1A] leading-snug">
                    {item.title}
                  </h3>
                </div>

                {/* Concise Paragraph */}
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-normal mb-6 relative z-10">
                  {item.desc}
                </p>
              </div>

              {/* Control Panel Industrial Stat Chips / Badges */}
              <div className="pt-4 border-t border-gray-100 flex flex-wrap items-center gap-2 relative z-10">
                {item.badges.map((badge, bIdx) => {
                  const IconComp = badge.icon;
                  return (
                    <motion.div
                      key={bIdx}
                      initial={shouldReduceMotion ? { scale: 1, opacity: 1 } : { scale: 0.88, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: shouldReduceMotion ? 0 : 0.3,
                        delay: shouldReduceMotion ? 0 : idx * 0.12 + bIdx * 0.08 + 0.15,
                      }}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-[#0A0E17] text-white text-[10.5px] xs:text-[11px] font-mono font-bold rounded-[3px] border border-slate-700/80 shadow-2xs"
                    >
                      <IconComp className={`w-3.5 h-3.5 ${badge.iconColor}`} />
                      <span>{badge.label}</span>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Coq Magic Group Credibility & 5 Addresses Horizontal Tag Wrap */}
        <motion.div
          className="bg-white border border-gray-200/90 rounded-2xl p-6 sm:p-8 shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-6"
          initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.45 }}
        >
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-[#D42A1F] text-xs font-bold uppercase tracking-wider mb-1.5">
              <Building2 className="w-4 h-4" />
              <span>Groupe Coq Magic</span>
            </div>
            <p className="text-sm sm:text-base font-extrabold text-[#1A1A1A] leading-snug">
              {t.whyUs.groupCredibility}
            </p>
          </div>

          {/* 5 Compact Address Tags */}
          <div className="flex flex-col gap-2 shrink-0">
            <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">
              {t.whyUs.restaurantLocationsLabel}
            </span>
            <div className="flex flex-wrap items-center gap-2">
              {t.whyUs.addressesList.map((addr, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-gray-100/90 hover:bg-gray-200/80 text-gray-800 text-xs font-bold rounded-full border border-gray-200/80 transition-colors cursor-default"
                >
                  <MapPin className="w-3 h-3 text-[#D42A1F]" />
                  <span>{addr}</span>
                </span>
              ))}
              {/* 5th upcoming location chip */}
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-amber-50 text-amber-900 text-xs font-bold rounded-full border border-dashed border-amber-300 transition-colors cursor-default">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                <span>{t.whyUs.upcomingAddress}</span>
              </span>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};
