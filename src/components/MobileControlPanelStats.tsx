import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';

export const MobileControlPanelStats: React.FC = () => {
  const { t, language } = useLanguage();
  const shouldReduceMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.2 });

  // State for animated values
  const [capacityVal, setCapacityVal] = useState<number>(shouldReduceMotion ? 300 : 0);
  const [minTempVal, setMinTempVal] = useState<number>(shouldReduceMotion ? -18 : 0);
  const [maxTempVal, setMaxTempVal] = useState<number>(shouldReduceMotion ? 22 : 0);
  const [durationVal, setDurationVal] = useState<number>(shouldReduceMotion ? 1 : 0);
  const [flickerBorder, setFlickerBorder] = useState<boolean>(false);

  useEffect(() => {
    if (shouldReduceMotion) {
      setCapacityVal(300);
      setMinTempVal(-18);
      setMaxTempVal(22);
      setDurationVal(1);
      return;
    }

    if (!isInView) return;

    let startTimestamp: number | null = null;
    const animDuration = 550; // ms

    // Col 1 starts at t = 50ms
    // Col 2 starts at t = 150ms
    // Col 3 starts at t = 250ms
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const elapsed = timestamp - startTimestamp;

      // Col 1: Capacity (0 -> 300)
      const p1 = Math.min(Math.max((elapsed - 50) / animDuration, 0), 1);
      const eased1 = 1 - Math.pow(1 - p1, 3);
      setCapacityVal(Math.round(0 + 300 * eased1));

      // Col 2: Temp (-18 to +22)
      const p2 = Math.min(Math.max((elapsed - 150) / animDuration, 0), 1);
      const eased2 = 1 - Math.pow(1 - p2, 3);
      setMinTempVal(Math.round(0 + (-18) * eased2));
      setMaxTempVal(Math.round(0 + 22 * eased2));

      // Col 3: Engagement (0 -> 1)
      const p3 = Math.min(Math.max((elapsed - 250) / animDuration, 0), 1);
      const eased3 = 1 - Math.pow(1 - p3, 3);
      setDurationVal(Math.round(0 + 1 * eased3));

      if (elapsed < animDuration + 300) {
        requestAnimationFrame(step);
      } else {
        setCapacityVal(300);
        setMinTempVal(-18);
        setMaxTempVal(22);
        setDurationVal(1);

        // One-time flicker/glow pulse on border right as numbers complete
        setFlickerBorder(true);
        setTimeout(() => {
          setFlickerBorder(false);
        }, 350);
      }
    };

    const frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, shouldReduceMotion]);

  // Helper text for Col 1 unit
  const getCapacityText = () => {
    if (language === 'ar') return 'منصة';
    if (language === 'en') return 'pallets';
    return 'palettes';
  };

  // Helper text for Col 2
  const getTempRangeText = () => {
    if (language === 'ar') return `${minTempVal}°C إلى +${maxTempVal}°C`;
    if (language === 'en') return `${minTempVal}°C to +${maxTempVal}°C`;
    return `${minTempVal}°C à +${maxTempVal}°C`;
  };

  // Helper text for Col 3
  const getEngagementText = () => {
    if (language === 'ar') return `Dès ${durationVal} mois`;
    if (language === 'en') return `From ${durationVal} month`;
    return `Dès ${durationVal} mois`;
  };

  // Label 3 text
  const getEngagementLabel = () => {
    if (language === 'ar') return 'التزام';
    if (language === 'en') return 'COMMITMENT';
    return 'ENGAGEMENT';
  };

  return (
    <motion.div
      ref={containerRef}
      className={`relative w-full bg-[#0A0E17] rounded-[3px] shadow-md border transition-all duration-300 ${
        flickerBorder
          ? 'border-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.4)]'
          : 'border-slate-700/80'
      }`}
      initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
      animate={isInView ? { opacity: 1, y: 0 } : shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
      transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Top thin steel-blue/cyan accent line */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent pointer-events-none" />

      {/* 3-Column Control Panel Strip */}
      <div className="grid grid-cols-3 divide-x rtl:divide-x-reverse divide-slate-800/80 p-2 sm:p-2.5 items-stretch">
        
        {/* Column 1: CAPACITÉ TOTALE */}
        <div className="flex flex-col justify-center px-1.5 sm:px-2.5 py-1">
          <span className="text-[7.5px] xs:text-[8.5px] font-bold uppercase tracking-wider text-slate-400 font-mono line-clamp-1">
            {t.hero.capacityLabel === 'CAPACITÉ TOTALE DU SITE' ? 'CAPACITÉ TOTALE' : t.hero.capacityLabel}
          </span>
          <div className="text-[11px] xs:text-[12.5px] font-black font-mono tracking-tight text-white mt-1 flex flex-wrap items-baseline gap-x-1 leading-tight">
            <span>{capacityVal} {getCapacityText()}</span>
            <span className="text-[8.5px] xs:text-[9.5px] font-mono font-bold text-emerald-400/90 whitespace-nowrap">
              ({t.hero.palletsFreeBadge})
            </span>
          </div>
        </div>

        {/* Column 2: PLAGE THERMIQUE */}
        <div className="flex flex-col justify-center px-1.5 sm:px-2.5 py-1">
          <span className="text-[7.5px] xs:text-[8.5px] font-bold uppercase tracking-wider text-slate-400 font-mono line-clamp-1">
            {t.hero.tempRangeLabel}
          </span>
          <div className="text-[11px] xs:text-[12.5px] font-black font-mono tracking-tight text-cyan-300 mt-1 leading-tight">
            {getTempRangeText()}
          </div>
        </div>

        {/* Column 3: ENGAGEMENT */}
        <div className="flex flex-col justify-center px-1.5 sm:px-2.5 py-1">
          <span className="text-[7.5px] xs:text-[8.5px] font-bold uppercase tracking-wider text-slate-400 font-mono line-clamp-1">
            {getEngagementLabel()}
          </span>
          <div className="text-[11px] xs:text-[12.5px] font-bold font-mono tracking-tight text-slate-200 mt-1 leading-tight">
            {getEngagementText()}
          </div>
        </div>

      </div>
    </motion.div>
  );
};
