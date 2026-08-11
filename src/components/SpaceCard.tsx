import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { StorageSpace } from '../types';
import { ArrowRight, Info } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { AnimatedNumber } from './AnimatedNumber';

interface SpaceCardProps {
  space: StorageSpace;
  index?: number;
  onOpenDetailModal: (space: StorageSpace) => void;
  onSelectSpaceForQuote: (spaceId: StorageSpace['id']) => void;
}

export const SpaceCard: React.FC<SpaceCardProps> = ({
  space,
  index = 0,
  onOpenDetailModal,
  onSelectSpaceForQuote,
}) => {
  const { t } = useLanguage();
  const shouldReduceMotion = useReducedMotion();
  const isColdStorage = space.id === 'positive' || space.id === 'negative';

  // Get translated title & subtitle based on space id
  const getSpaceInfo = () => {
    if (space.id === 'positive') {
      return {
        title: t.pricing.positiveTitle,
        subtitle: t.pricing.positiveDesc,
        tempCategory: t.spaces.tabPositive,
      };
    } else if (space.id === 'negative') {
      return {
        title: t.pricing.negativeTitle,
        subtitle: t.pricing.negativeDesc,
        tempCategory: t.spaces.tabNegative,
      };
    } else {
      return {
        title: t.pricing.secTitle,
        subtitle: t.pricing.secDesc,
        tempCategory: t.spaces.tabSec,
      };
    }
  };

  const info = getSpaceInfo();

  return (
    <motion.div
      className="group flex flex-col h-full bg-white border border-gray-200/90 rounded-2xl overflow-hidden shadow-2xs hover:shadow-md transition-all duration-300"
      initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={
        shouldReduceMotion
          ? { duration: 0 }
          : { duration: 0.45, delay: (index % 2) * 0.1, ease: [0.22, 1, 0.36, 1] }
      }
    >
      
      {/* Top Image - Bleeds edge to edge with tall aspect ratio */}
      <div className="h-60 xs:h-68 sm:h-80 w-full overflow-hidden bg-gray-900 relative">
        <img
          src={space.image}
          alt={info.title}
          className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        {/* Subtle top inner shadow overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-gray-950/40 via-transparent to-transparent pointer-events-none" />

        {/* Frost crystallization corner flicker - ONLY on cold-storage cards (Chambre Froide Positive & Négative) */}
        {isColdStorage && !shouldReduceMotion && (
          <motion.div
            className="absolute inset-0 pointer-events-none z-10 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(224,242,254,0.35)_75%,rgba(186,230,253,0.65)_100%)] backdrop-blur-[1px]"
            initial={{ opacity: 0 }}
            whileInView={{
              opacity: [0, 0.5, 0.15, 0.4, 0],
            }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.55,
              delay: (index % 2) * 0.1 + 0.12,
              ease: 'easeInOut',
            }}
          />
        )}
      </div>

      {/* Content Area - Cohesive Card Body */}
      <div className="p-4 sm:p-6 flex-1 flex flex-col justify-between">
        <div>
          {/* Metadata Category */}
          <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#2E6E95] mb-1.5">
            <span>{info.tempCategory}</span>
          </div>

          {/* Title & Subtitle */}
          <h3 className="text-xl sm:text-2xl font-extrabold text-[#1A1A1A] tracking-tight mb-1.5 group-hover:text-[#D42A1F] transition-colors">
            {info.title}
          </h3>
          <p className="text-xs sm:text-sm text-gray-600 font-normal leading-relaxed mb-4">
            {info.subtitle}
          </p>

          {/* Dark Control-Panel Stat Strip - 2-Row Layout */}
          <div className="relative bg-[#0A0E17] border border-slate-700/80 rounded-[3px] p-2.5 sm:p-3 text-white font-mono shadow-xs mb-4">
            {/* Top subtle blue accent line */}
            <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent pointer-events-none" />
            
            {/* Row 1: 2 Columns Side by Side (Capacité & Plage Thermique) */}
            <div className="grid grid-cols-2 divide-x rtl:divide-x-reverse divide-slate-800/80 items-center">
              
              {/* Col 1: CAPACITÉ */}
              <div className="px-1.5 py-0.5 flex flex-col justify-center">
                <span className="text-[8px] xs:text-[9px] font-bold uppercase tracking-wider text-slate-400 font-mono">
                  {t.spaces.availableCapacityLabel.replace(':', '').trim()}
                </span>
                <div className="text-[11px] xs:text-[12.5px] font-black font-mono tracking-tight text-white mt-0.5 leading-tight">
                  <AnimatedNumber value={space.availableCapacity} /> / <AnimatedNumber value={space.totalCapacity} />{' '}
                  <span className="text-[9.5px] text-slate-400 font-sans font-normal">{t.spaces.pallets}</span>
                </div>
              </div>

              {/* Col 2: PLAGE THERMIQUE */}
              <div className="px-2 py-0.5 flex flex-col justify-center ltr:pl-3 rtl:pr-3">
                <span className="text-[8px] xs:text-[9px] font-bold uppercase tracking-wider text-slate-400 font-mono">
                  {t.hero.tempRangeLabel}
                </span>
                <div className="text-[11px] xs:text-[12.5px] font-black font-mono tracking-tight text-cyan-300 mt-0.5 leading-tight">
                  {space.temperature.replace(/\s*\([^)]*\)/g, '')}
                </div>
              </div>

            </div>

            {/* Row 2: Full-width NORMES & SANITAIRE */}
            <div className="flex items-center justify-between border-t border-slate-800/80 pt-2 mt-2 px-1.5">
              <span className="text-[8px] xs:text-[9px] font-bold uppercase tracking-wider text-slate-400 font-mono">
                {t.spaces.standardsSanitary.replace(':', '').trim()}
              </span>
              <motion.span
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={shouldReduceMotion ? { duration: 0 } : { delay: 0.25, duration: 0.35 }}
                className="text-[10.5px] xs:text-[11.5px] font-bold font-mono tracking-tight text-emerald-400"
              >
                HACCP & ONSSA
              </motion.span>
            </div>
          </div>

          {/* Ideal Use Cases - Visually lighter bullet list */}
          <div className="mb-4">
            <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1.5">
              {t.spaces.recommendedFor}
            </div>
            <ul className="space-y-1 text-[11px] text-gray-500 font-normal leading-relaxed">
              {space.idealUseCases.slice(0, 3).map((useCase, idx) => (
                <li key={idx} className="flex items-center gap-1.5">
                  <span className="w-1 h-1 rounded-full bg-slate-400 shrink-0" />
                  <span>{useCase}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Pricing Callout & Action Buttons */}
        <div className="pt-3.5 border-t border-gray-100 flex flex-col xs:flex-row xs:items-center justify-between gap-3">
          <div>
            <span className="text-[11px] sm:text-xs text-gray-500 font-medium">{t.spaces.startingFrom}</span>
            <div className="text-xl sm:text-2xl font-black text-[#1A1A1A] font-mono tracking-tight">
              <AnimatedNumber value={space.pricePerPalletMonth} />{' '}
              <span className="text-xs font-semibold text-gray-600 font-sans">{t.spaces.perPalletMonth}</span>
            </div>
          </div>

          <div className="flex items-center gap-2 xs:gap-2.5">
            <button
              onClick={() => onOpenDetailModal(space)}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 min-h-[42px] text-xs font-semibold text-[#1A1A1A] hover:text-[#D42A1F] transition-colors cursor-pointer"
            >
              <Info className="w-4 h-4" />
              <span>{t.spaces.techSheetBtn}</span>
            </button>

            <button
              onClick={() => onSelectSpaceForQuote(space.id)}
              className="inline-flex items-center justify-center gap-1.5 px-4 xs:px-5 py-2.5 min-h-[42px] text-xs font-bold text-white bg-[#D42A1F] hover:bg-[#B01F16] active:bg-[#A01B12] transition-colors cursor-pointer shadow-xs rounded-xl"
            >
              <span>{t.spaces.reserveBtn}</span>
              <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
            </button>
          </div>
        </div>

      </div>
    </motion.div>
  );
};

