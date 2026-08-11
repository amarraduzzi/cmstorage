import React, { useState, useEffect, useRef, useCallback } from 'react';
import { HERO_IMAGE } from '../data/storageData';
import { StorageType } from '../types';
import { ChevronRight, ArrowDownRight, ChevronDown } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { motion, useReducedMotion } from 'motion/react';
import { MobileControlPanelStats } from './MobileControlPanelStats';
import { MobileHeroCTAButtons } from './MobileHeroCTAButtons';

interface HeroSectionProps {
  onOpenQuote: (storageType?: StorageType) => void;
  onScrollToSpaces: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenQuote,
  onScrollToSpaces,
}) => {
  const { t } = useLanguage();
  const shouldReduceMotion = useReducedMotion();
  const [hasScrolled, setHasScrolled] = useState(false);

  // Roller door reveal sequence state for mobile (< lg)
  const [doorLifted, setDoorLifted] = useState<boolean>(Boolean(shouldReduceMotion));
  const [currentTemp, setCurrentTemp] = useState<number>(shouldReduceMotion ? -18 : 18);
  const [frostOpacity, setFrostOpacity] = useState<number>(0);
  const [showHeadline, setShowHeadline] = useState<boolean>(Boolean(shouldReduceMotion));

  const hasPlayedRef = useRef<boolean>(false);
  const skipAnimationRef = useRef<boolean>(false);

  // Skip handler for user tap or early scroll
  const skipAnimation = useCallback(() => {
    if (skipAnimationRef.current) return;
    skipAnimationRef.current = true;
    setDoorLifted(true);
    setCurrentTemp(-18);
    setFrostOpacity(0);
    setShowHeadline(true);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setHasScrolled(true);
        skipAnimation();
      } else {
        setHasScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [skipAnimation]);

  // Execute sequence once on mount if not reduced motion
  useEffect(() => {
    if (shouldReduceMotion || hasPlayedRef.current) {
      setDoorLifted(true);
      setCurrentTemp(-18);
      setShowHeadline(true);
      return;
    }

    hasPlayedRef.current = true;

    // 1. Delay 200ms, then start door lift & temperature countdown
    const timerStart = setTimeout(() => {
      if (skipAnimationRef.current) return;
      setDoorLifted(true);

      const startTime = performance.now();
      const duration = 1100;

      const animateTemp = (now: number) => {
        if (skipAnimationRef.current) return;
        const elapsed = now - startTime;
        const progress = Math.min(1, Math.max(0, elapsed / duration));
        // Mechanical ease-out curve
        const eased = 1 - Math.pow(1 - progress, 3);
        const tempVal = Math.round(18 + (-18 - 18) * eased);
        setCurrentTemp(tempVal);

        if (progress < 1) {
          requestAnimationFrame(animateTemp);
        } else {
          setCurrentTemp(-18);
        }
      };
      requestAnimationFrame(animateTemp);
    }, 200);

    // 2. Door finishes lifting -> Brief frost vignette flicker
    const timerFrost = setTimeout(() => {
      if (skipAnimationRef.current) return;
      setFrostOpacity(0.35);
      setTimeout(() => {
        setFrostOpacity(0);
      }, 450);
    }, 1200);

    // 3. Reveal staggered headline text
    const timerText = setTimeout(() => {
      if (skipAnimationRef.current) return;
      setShowHeadline(true);
    }, 1250);

    return () => {
      clearTimeout(timerStart);
      clearTimeout(timerFrost);
      clearTimeout(timerText);
    };
  }, [shouldReduceMotion]);

  return (
    <section id="hero-section" className="relative pt-16 lg:pt-36 lg:pb-32 bg-[#F7F6F4]">
      
      {/* MOBILE-ONLY INTENTIONAL HERO (< lg breakpoint) */}
      <div className="lg:hidden w-full pb-16">
        {/* Full-bleed Portrait-Friendly Hero Photo with Ken Burns Zoom & Gradient Scrim */}
        <div
          className="relative w-full h-[380px] xs:h-[430px] bg-gray-950 overflow-hidden cursor-pointer select-none"
          onClick={skipAnimation}
          onTouchStart={skipAnimation}
        >
          {/* Background Photo */}
          <motion.img
            src={HERO_IMAGE}
            alt="Coq Magic Storage Entrepôt Frigorifique Rabat"
            className="w-full h-full object-cover object-[50%_22%]"
            referrerPolicy="no-referrer"
            initial={shouldReduceMotion ? { scale: 1 } : { scale: 1.0 }}
            animate={shouldReduceMotion ? { scale: 1 } : { scale: 1.12 }}
            transition={{
              duration: 12,
              ease: 'easeOut',
              repeat: Infinity,
              repeatType: 'reverse',
            }}
          />

          {/* DIGITAL TEMPERATURE READOUT DISPLAY (Top Corner - Industrial LED Panel) */}
          <div className="absolute top-3.5 ltr:left-3.5 rtl:right-3.5 z-40 pointer-events-none flex items-center gap-2 px-2.5 py-1.5 bg-[#0A0E17] border border-slate-700/80 rounded-[3px] shadow-md">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_6px_rgba(34,211,238,0.9)] shrink-0" />
            <div className="flex flex-col leading-none">
              <span className="text-[7.5px] font-bold uppercase tracking-widest text-slate-400 font-mono">
                COLD ROOM 01
              </span>
              <span className="text-xs font-black font-mono tracking-wider text-cyan-300 drop-shadow-[0_0_5px_rgba(34,211,238,0.8)] mt-0.5">
                {currentTemp > 0 ? `+${currentTemp}` : currentTemp}°C
              </span>
            </div>
          </div>

          {/* FROST CRYSTALLIZATION CORNER OVERLAY */}
          <motion.div
            className="absolute inset-0 z-10 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_30%,rgba(224,242,254,0.35)_80%,rgba(186,230,253,0.65)_100%)] backdrop-blur-[1px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: frostOpacity }}
            transition={{ duration: 0.3 }}
          />

          {/* SOLID METAL ROLLER DOOR OVERLAY */}
          <motion.div
            className="absolute inset-0 z-30 pointer-events-none flex flex-col justify-between overflow-hidden shadow-2xl"
            style={{
              background: 'repeating-linear-gradient(to bottom, #2d3748 0px, #2d3748 18px, #1a202c 19px, #111827 21px)',
            }}
            initial={shouldReduceMotion ? { y: '-100%' } : { y: '0%' }}
            animate={{ y: doorLifted ? '-100%' : '0%' }}
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : { duration: 1.15, ease: [0.33, 1, 0.68, 1] }
            }
          >
            {/* Metallic Slats 3D Shadow Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-white/5 to-black/60 pointer-events-none" />

            {/* Industrial Door Center Placard */}
            <div className="relative z-10 my-auto mx-auto px-5 py-3 rounded-md bg-[#18202c] border border-slate-600/80 shadow-xl flex items-center gap-3">
              <div className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse shadow-[0_0_8px_rgba(239,68,68,0.8)]" />
              <div>
                <div className="text-[10px] font-black uppercase tracking-widest text-slate-300 font-mono">
                  RABAT HUB #01 • COQ MAGIC
                </div>
                <div className="text-[9px] font-bold uppercase tracking-wider text-red-400">
                  COLD STORAGE FACILITY
                </div>
              </div>
            </div>

            {/* Bottom Lip - Heavy Metal Beam with Hazard Stripes */}
            <div className="relative z-10 w-full bg-[#111827] border-t-2 border-slate-500 shadow-md">
              <div className="h-2 w-full bg-[repeating-linear-gradient(45deg,#000,#000_12px,#f59e0b_12px,#f59e0b_24px)] opacity-90" />
              <div className="py-1.5 px-4 flex items-center justify-between text-[9px] font-mono font-bold text-slate-400 uppercase tracking-wider">
                <span>ENTREPÔT NÉGATIF -18°C</span>
                <span>AUTOMATIC DOOR</span>
              </div>
            </div>
          </motion.div>

          {/* Deep Gradient Scrim Overlay for Maximum Typography Contrast */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/70 via-50% to-black/20 flex flex-col justify-end p-4 xs:p-5 pb-6 z-10 pointer-events-none">
            
            {/* Headline with Visual Crescendo and Staggered Motion */}
            <h1 className="tracking-tight leading-none text-white mb-1.5">
              {/* Line 1 */}
              <motion.span
                className="text-xl xs:text-2xl font-extrabold text-white/90 uppercase tracking-tight block"
                initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
                animate={
                  showHeadline
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 14 }
                }
                transition={{ duration: 0.5, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
              >
                {t.hero.titleLine1}
              </motion.span>

              {/* Line 2 (Larger Crescendo Weight) */}
              <motion.span
                className="text-3xl xs:text-4xl font-black text-[#FF4D40] block tracking-tighter leading-[0.95] mt-1 drop-shadow-md"
                initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
                animate={
                  showHeadline
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 18 }
                }
                transition={{ duration: 0.55, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              >
                {t.hero.titleLine2}
              </motion.span>
            </h1>

            {/* Subtle Scroll Cue Indicator */}
            {!hasScrolled && (
              <motion.div
                className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-white/70 mt-2 pointer-events-none"
                initial={{ opacity: shouldReduceMotion ? 0.85 : 0 }}
                animate={showHeadline ? { opacity: 0.85 } : { opacity: 0 }}
                transition={{ delay: 0.4, duration: 0.5 }}
              >
                <span>{t.hero.scrollCue}</span>
                <motion.div
                  animate={shouldReduceMotion ? {} : { y: [0, 3, 0] }}
                  transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
                >
                  <ChevronDown className="w-3.5 h-3.5 text-[#FF4D40]" />
                </motion.div>
              </motion.div>
            )}
          </div>
        </div>

        {/* Content Container immediately below photo with tight spacing for viewport fit */}
        <motion.div
          className="px-4 xs:px-5 pt-4 space-y-4"
          initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          animate={
            showHeadline
              ? { opacity: 1, y: 0 }
              : { opacity: 0, y: 12 }
          }
          transition={{ duration: 0.5, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Subheadline */}
          <p className="text-xs sm:text-sm text-gray-700 font-normal leading-relaxed">
            {t.hero.subtitle}
          </p>

          {/* Full-width Stacked Primary CTAs */}
          <MobileHeroCTAButtons
            onOpenQuote={onOpenQuote}
            onScrollToSpaces={onScrollToSpaces}
          />

          {/* Trust Line */}
          <p className="text-[11px] xs:text-xs font-medium text-gray-600 leading-normal pt-0.5">
            {t.hero.badgeTrust}
          </p>

          {/* Redesigned Mobile Stats Control Panel Strip */}
          <div className="pt-3">
            <MobileControlPanelStats />
          </div>
        </motion.div>
      </div>

      {/* DESKTOP HERO (≥ lg breakpoint) - UNTOUCHED ORIGINAL GRID */}
      <div className="hidden lg:block max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Headlines, CTAs, and Plain Text Facts */}
          <div className="col-span-7 flex flex-col items-start">
            
            {/* Main Headline */}
            <h1 className="text-7xl font-extrabold text-[#1A1A1A] tracking-tight leading-[1.04] mb-6">
              {t.hero.titleLine1}{' '}
              <br />
              <span className="text-[#D42A1F]">{t.hero.titleLine2}</span>
            </h1>

            {/* Subheadline */}
            <p className="text-xl text-gray-600 font-normal leading-relaxed max-w-2xl mb-10">
              {t.hero.subtitle}
            </p>

            {/* Primary CTA Buttons */}
            <div className="flex items-center gap-4 mb-12">
              <button
                id="hero-cta-primary"
                onClick={() => onOpenQuote()}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 text-sm font-bold text-white bg-[#D42A1F] hover:bg-[#B01F16] transition-all cursor-pointer"
              >
                <span>{t.hero.ctaPrimary}</span>
                <ChevronRight className="w-4 h-4 rtl:rotate-180" />
              </button>

              <button
                id="hero-cta-secondary"
                onClick={onScrollToSpaces}
                className="inline-flex items-center justify-center gap-2 px-7 py-4 text-sm font-semibold text-[#1A1A1A] bg-white hover:bg-gray-50 border border-gray-200 transition-all cursor-pointer"
              >
                <span>{t.hero.ctaSecondary}</span>
                <ArrowDownRight className="w-4 h-4 text-gray-500 rtl:rotate-90" />
              </button>
            </div>

            {/* Key Facts & Trust Metrics */}
            <div className="pt-8 border-t border-gray-300/60 w-full space-y-6">
              <p className="text-xs font-semibold text-gray-700 leading-relaxed max-w-xl">
                {t.hero.badgeTrust}
              </p>

              <div className="grid grid-cols-3 gap-8">
                <div>
                  <div className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">{t.hero.capacityLabel}</div>
                  <div className="text-lg font-black text-[#1A1A1A] font-mono mt-1">
                    {t.hero.palletsTotal} <span className="text-xs font-medium text-emerald-800 font-sans block">({t.hero.palletsFreeBadge})</span>
                  </div>
                </div>

                <div>
                  <div className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">{t.hero.tempRangeLabel}</div>
                  <div className="text-lg font-black text-[#2E6E95] font-mono mt-1">{t.hero.tempRangeValue}</div>
                </div>

                <div>
                  <div className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">{t.hero.minCommitmentLabel}</div>
                  <div className="text-lg font-bold text-[#1A1A1A] mt-1">{t.hero.minCommitmentValue}</div>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Architectural Photo */}
          <div className="col-span-5">
            <div className="overflow-hidden bg-gray-200">
              <img
                src={HERO_IMAGE}
                alt="Coq Magic Storage Entrepôt Frigorifique Rabat"
                className="w-full h-[540px] object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

