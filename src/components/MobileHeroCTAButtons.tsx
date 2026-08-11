import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ChevronRight, ArrowDownRight, Loader2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface MobileHeroCTAButtonsProps {
  onOpenQuote: () => void;
  onScrollToSpaces: () => void;
}

export const MobileHeroCTAButtons: React.FC<MobileHeroCTAButtonsProps> = ({
  onOpenQuote,
  onScrollToSpaces,
}) => {
  const { t } = useLanguage();
  const shouldReduceMotion = useReducedMotion();

  // Primary Button States
  const [isPrimaryTapped, setIsPrimaryTapped] = useState(false);
  const [isPrimaryLoading, setIsPrimaryLoading] = useState(false);
  const [pulseGlow, setPulseGlow] = useState(false);

  // Secondary Button States
  const [isSecondaryTapped, setIsSecondaryTapped] = useState(false);

  const handlePrimaryClick = () => {
    if (shouldReduceMotion) {
      onOpenQuote();
      return;
    }

    setIsPrimaryLoading(true);
    setPulseGlow(true);

    setTimeout(() => {
      setPulseGlow(false);
    }, 250);

    setTimeout(() => {
      setIsPrimaryLoading(false);
      onOpenQuote();
    }, 400);
  };

  const handleSecondaryClick = () => {
    if (shouldReduceMotion) {
      onScrollToSpaces();
      return;
    }

    setIsSecondaryTapped(true);
    setTimeout(() => {
      setIsSecondaryTapped(false);
      onScrollToSpaces();
    }, 200);
  };

  return (
    <div className="flex flex-col gap-2.5 w-full">
      {/* PRIMARY CTA: Demander un devis */}
      <div className="relative w-full">
        {/* Haptic Outer Glow Ring Pulse */}
        {!shouldReduceMotion && pulseGlow && (
          <motion.span
            className="absolute -inset-1 rounded-xl border-2 border-[#D42A1F] pointer-events-none"
            initial={{ opacity: 0.8, scale: 1 }}
            animate={{ opacity: 0, scale: 1.04 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
          />
        )}

        <motion.button
          id="mobile-hero-cta-primary"
          onClick={handlePrimaryClick}
          onTapStart={() => !shouldReduceMotion && setIsPrimaryTapped(true)}
          onTap={() => !shouldReduceMotion && setTimeout(() => setIsPrimaryTapped(false), 350)}
          whileTap={{ scale: 0.97 }}
          transition={{ duration: 0.12 }}
          className="relative w-full overflow-hidden inline-flex items-center justify-center gap-2 px-5 py-3.5 text-xs xs:text-sm font-bold text-white bg-[#D42A1F] active:bg-[#B01F16] rounded-xl shadow-xs transition-colors cursor-pointer select-none"
        >
          {/* Base Sheen Band (Static brushed metal highlight streak at ~20deg) */}
          <div className="absolute inset-0 pointer-events-none opacity-20 bg-[linear-gradient(110deg,transparent_20%,rgba(255,255,255,0.4)_35%,rgba(255,255,255,0.6)_40%,transparent_55%)]" />

          {/* Animated Sheen Sweep on Tap */}
          {!shouldReduceMotion && isPrimaryTapped && (
            <motion.div
              className="absolute inset-0 pointer-events-none bg-[linear-gradient(110deg,transparent_0%,rgba(255,255,255,0.8)_50%,transparent_100%)]"
              initial={{ x: '-100%' }}
              animate={{ x: '100%' }}
              transition={{ duration: 0.35, ease: 'easeInOut' }}
            />
          )}

          {/* Button Label */}
          <span className="relative z-10">{t.hero.ctaPrimary}</span>

          {/* Icon / Loading Micro-state */}
          <div className="relative z-10 flex items-center justify-center">
            {isPrimaryLoading ? (
              <Loader2 className="w-4 h-4 text-white animate-spin" />
            ) : (
              <motion.div
                animate={isPrimaryTapped && !shouldReduceMotion ? { x: [0, 3, 0] } : { x: 0 }}
                transition={{ duration: 0.25 }}
              >
                <ChevronRight className="w-4 h-4 text-white rtl:rotate-180" />
              </motion.div>
            )}
          </div>
        </motion.button>
      </div>

      {/* SECONDARY CTA: Voir les espaces disponibles */}
      <motion.button
        id="mobile-hero-cta-secondary"
        onClick={handleSecondaryClick}
        onTapStart={() => !shouldReduceMotion && setIsSecondaryTapped(true)}
        onTap={() => !shouldReduceMotion && setTimeout(() => setIsSecondaryTapped(false), 300)}
        whileTap={{ scale: 0.97 }}
        transition={{ duration: 0.12 }}
        className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-xs xs:text-sm font-extrabold text-[#1A1A1A] bg-white border border-slate-300/90 active:bg-slate-100 rounded-xl transition-all cursor-pointer shadow-2xs select-none"
      >
        <span>{t.hero.ctaSecondary}</span>
        <motion.div
          animate={isSecondaryTapped && !shouldReduceMotion ? { y: [0, 3, 0] } : { y: 0 }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
        >
          <ArrowDownRight className="w-4 h-4 text-slate-600 rtl:rotate-90" />
        </motion.div>
      </motion.button>
    </div>
  );
};
