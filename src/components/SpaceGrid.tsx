import React, { useRef, useEffect } from 'react';
import { STORAGE_SPACES } from '../data/storageData';
import { StorageSpace, StorageType } from '../types';
import { SpaceCard } from './SpaceCard';
import { useLanguage } from '../context/LanguageContext';
import { ChevronRight } from 'lucide-react';
import { useReducedMotion } from 'motion/react';

interface SpaceGridProps {
  selectedTab: StorageType | 'all';
  onSelectTab: (tab: StorageType | 'all') => void;
  onOpenDetailModal: (space: StorageSpace) => void;
  onSelectSpaceForQuote: (spaceId: StorageSpace['id']) => void;
}

export const SpaceGrid: React.FC<SpaceGridProps> = ({
  selectedTab,
  onSelectTab,
  onOpenDetailModal,
  onSelectSpaceForQuote,
}) => {
  const { t } = useLanguage();
  const shouldReduceMotion = useReducedMotion();
  const tabRefs = useRef<{ [key: string]: HTMLButtonElement | null }>({});
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const filteredSpaces =
    selectedTab === 'all'
      ? STORAGE_SPACES
      : STORAGE_SPACES.filter((s) => s.id === selectedTab);

  const tabs: { id: StorageType | 'all'; label: string }[] = [
    { id: 'all', label: t.spaces.tabAll },
    { id: 'positive', label: t.spaces.tabPositive },
    { id: 'negative', label: t.spaces.tabNegative },
    { id: 'sec', label: t.spaces.tabSec },
  ];

  // One-time micro-scroll nudge on first load to signal scrollability
  useEffect(() => {
    if (shouldReduceMotion) return;
    const el = scrollContainerRef.current;
    if (!el) return;

    const timer = setTimeout(() => {
      if (el.scrollWidth > el.clientWidth) {
        el.scrollTo({ left: 32, behavior: 'smooth' });
        setTimeout(() => {
          el.scrollTo({ left: 0, behavior: 'smooth' });
        }, 400);
      }
    }, 600);

    return () => clearTimeout(timer);
  }, [shouldReduceMotion]);

  const handleTabClick = (tabId: StorageType | 'all') => {
    onSelectTab(tabId);
    const btn = tabRefs.current[tabId];
    if (btn) {
      btn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
  };

  return (
    <section id="nos-espaces" className="py-16 sm:py-20 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 sm:mb-16 gap-6 sm:gap-8 pb-6 sm:pb-8 border-b border-gray-200/80">
          <div className="max-w-2xl">
            <h2 className="text-3xl sm:text-5xl font-extrabold text-[#1A1A1A] tracking-tight leading-[1.06]">
              {t.spaces.title}
            </h2>
            <p className="mt-3 text-base sm:text-lg text-gray-600 font-normal">
              {t.spaces.subtitle}
            </p>
          </div>

          {/* Single-Row Horizontal Scroll Filter Tabs */}
          <div className="relative max-w-full overflow-hidden py-1">
            {/* Fade-out gradient hint & floating chevron indicator on right edge */}
            <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-14 bg-gradient-to-l from-white via-white/95 to-transparent z-10 flex items-center justify-end pr-1.5 md:hidden">
              <div className="w-5 h-5 rounded-full bg-white/90 shadow-2xs border border-gray-200/80 flex items-center justify-center">
                <ChevronRight className="w-3.5 h-3.5 text-gray-700 animate-pulse rtl:rotate-180" />
              </div>
            </div>
            
            <div
              ref={scrollContainerRef}
              className="flex items-center gap-2 overflow-x-auto no-scrollbar flex-nowrap pr-14 md:pr-0 scroll-smooth"
            >
              {tabs.map((tab) => {
                const isActive = selectedTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    ref={(el) => {
                      tabRefs.current[tab.id] = el;
                    }}
                    onClick={() => handleTabClick(tab.id)}
                    className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-full whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer select-none min-h-[38px] flex items-center justify-center ${
                      isActive
                        ? 'bg-[#1A1A1A] text-white shadow-xs ring-1 ring-[#1A1A1A]'
                        : 'bg-gray-100/90 text-gray-700 hover:bg-gray-200/80 hover:text-gray-900 border border-gray-200/60'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Space Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16">
          {filteredSpaces.map((space, idx) => (
            <SpaceCard
              key={space.id}
              space={space}
              index={idx}
              onOpenDetailModal={onOpenDetailModal}
              onSelectSpaceForQuote={onSelectSpaceForQuote}
            />
          ))}
        </div>

      </div>
    </section>
  );
};
