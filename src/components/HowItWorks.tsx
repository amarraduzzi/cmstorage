import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { ClipboardList, FileCheck2, Building2, Warehouse } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const HowItWorks: React.FC = () => {
  const { t, language } = useLanguage();
  const isRtl = language === 'ar';
  const shouldReduceMotion = useReducedMotion();
  const timelineRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 60%"]
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const steps = [
    {
      num: "01",
      icon: ClipboardList,
      title: t.howItWorks.step1Title,
      desc: t.howItWorks.step1Desc,
    },
    {
      num: "02",
      icon: FileCheck2,
      title: t.howItWorks.step2Title,
      desc: t.howItWorks.step2Desc,
    },
    {
      num: "03",
      icon: Building2,
      title: t.howItWorks.step3Title,
      desc: t.howItWorks.step3Desc,
    },
    {
      num: "04",
      icon: Warehouse,
      title: t.howItWorks.step4Title,
      desc: t.howItWorks.step4Desc,
    },
  ];

  return (
    <section id="comment-ca-marche" className="py-16 sm:py-20 lg:py-28 bg-[#F7F6F4] overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div
          className="max-w-3xl mb-12 sm:mb-16"
          initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#1A1A1A] tracking-tight leading-[1.06]">
            {t.howItWorks.title}
          </h2>
          <p className="mt-4 text-base sm:text-xl text-gray-600 font-normal leading-relaxed">
            {t.howItWorks.subtitle}
          </p>
        </motion.div>

        {/* Vertical Timeline Process */}
        <div ref={timelineRef} className={`relative ${isRtl ? 'pr-8 sm:pr-14' : 'pl-8 sm:pl-14'}`}>
          
          {/* Background Track Line */}
          <div 
            className={`absolute ${isRtl ? 'right-3 sm:right-6 translate-x-1/2' : 'left-3 sm:left-6 -translate-x-1/2'} top-5 bottom-8 w-1 bg-gray-300/80 rounded-full pointer-events-none`} 
          />

          {/* Animated Active Draw-In Fill Line */}
          <motion.div
            className={`absolute ${isRtl ? 'right-3 sm:right-6 translate-x-1/2' : 'left-3 sm:left-6 -translate-x-1/2'} top-5 bottom-8 w-1 bg-[#D42A1F] origin-top rounded-full pointer-events-none z-0`}
            style={{
              scaleY: shouldReduceMotion ? 1 : lineScaleY,
            }}
          />

          {/* Steps list */}
          <div className="space-y-8 sm:space-y-12">
            {steps.map((step, idx) => {
              const IconComp = step.icon;
              return (
                <div key={step.num} className="relative flex items-start group">
                  
                  {/* Node Circle Badge on Timeline Line */}
                  <motion.div
                    className={`absolute ${isRtl ? '-right-8 sm:-right-14 translate-x-1/2' : '-left-8 sm:-left-14 -translate-x-1/2'} top-1 z-10`}
                    initial={shouldReduceMotion ? { scale: 1, opacity: 1 } : { scale: 0.4, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : { duration: 0.3, delay: idx * 0.08, ease: [0.34, 1.56, 0.64, 1] }
                    }
                  >
                    <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-[#D42A1F] text-white flex items-center justify-center shadow-xs border-2 border-white ring-4 ring-[#F7F6F4] shrink-0">
                      <IconComp className="w-4 h-4 sm:w-5 sm:h-5 text-white stroke-[2.2]" />
                    </div>
                  </motion.div>

                  {/* Step Content Card */}
                  <motion.div
                    className="bg-white border border-gray-200/90 rounded-2xl p-6 sm:p-7 shadow-2xs hover:shadow-xs transition-all w-full relative"
                    initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : { duration: 0.4, delay: idx * 0.08 + 0.1, ease: [0.22, 1, 0.36, 1] }
                    }
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <span className="px-2.5 py-0.5 bg-red-50 text-[#D42A1F] border border-red-200/80 rounded-md text-[11px] font-black font-mono tracking-wider uppercase">
                        {t.howItWorks.stepLabel} {step.num}
                      </span>
                    </div>

                    <h3 className="text-lg sm:text-xl font-extrabold text-[#1A1A1A] mb-2 leading-snug">
                      {step.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-normal">
                      {step.desc}
                    </p>
                  </motion.div>

                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};
