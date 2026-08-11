import React from 'react';
import { StorageSpace } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { X, ArrowRight } from 'lucide-react';

interface SpaceDetailModalProps {
  space: StorageSpace | null;
  onClose: () => void;
  onSelectSpaceForQuote: (spaceId: StorageSpace['id']) => void;
}

export const SpaceDetailModal: React.FC<SpaceDetailModalProps> = ({
  space,
  onClose,
  onSelectSpaceForQuote,
}) => {
  const { t } = useLanguage();

  if (!space) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div
        className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-gray-200 flex flex-col relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button top-right */}
        <button
          onClick={onClose}
          className="absolute top-4 ltr:right-4 rtl:left-4 z-10 w-9 h-9 rounded-full bg-white/90 text-gray-700 hover:bg-white hover:text-black flex items-center justify-center shadow-md transition-colors cursor-pointer border border-gray-200"
          aria-label={t.spaces.modalClose}
        >
          <X className="w-5 h-5" />
        </button>

        {/* Clean Header Image - Undecorated */}
        <div className="relative h-60 sm:h-72 bg-gray-100 shrink-0">
          <img
            src={space.image}
            alt={space.title}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Modal Content Header & Details (in normal flow below photo) */}
        <div className="p-6 sm:p-8 space-y-6">
          
          {/* Title Header */}
          <div>
            <span className="inline-block px-2.5 py-1 rounded bg-[#D42A1F] text-white text-[11px] font-bold tracking-wider uppercase mb-2">
              {t.spaces.modalTitle}
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#1A1A1A] tracking-tight">{space.title}</h3>
            <p className="text-xs sm:text-sm text-gray-600 mt-1">{space.subtitle}</p>
          </div>

          {/* Key Specs Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 bg-[#F7F6F4] rounded-xl text-center">
            <div className="p-2">
              <div className="text-[10px] font-bold text-gray-500 uppercase">{t.spaces.modalTemp}</div>
              <div className="text-sm font-black font-mono text-[#2E6E95]">{space.temperature}</div>
            </div>
            <div className="p-2 ltr:border-l rtl:border-r border-gray-200">
              <div className="text-[10px] font-bold text-gray-500 uppercase">{t.spaces.modalAvailable}</div>
              <div className="text-sm font-black font-mono text-[#1A1A1A]">
                {space.availableCapacity} / {space.totalCapacity} p.
              </div>
            </div>
            <div className="p-2 ltr:border-l rtl:border-r border-gray-200">
              <div className="text-[10px] font-bold text-gray-500 uppercase">{t.spaces.modalMin}</div>
              <div className="text-sm font-bold text-[#1A1A1A]">{t.spaces.minMonthValue}</div>
            </div>
            <div className="p-2 ltr:border-l rtl:border-r border-gray-200">
              <div className="text-[10px] font-bold text-gray-500 uppercase">{t.spaces.modalBasePrice}</div>
              <div className="text-sm font-black font-mono text-[#1A1A1A]">{space.pricePerPalletMonth} MAD</div>
            </div>
          </div>

          {/* Detailed description */}
          <div>
            <p className="text-sm text-gray-700 leading-relaxed">{space.description}</p>
          </div>

          {/* Ideal Use Cases */}
          <div>
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">
              {t.spaces.modalAcceptedGoods}
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {space.idealUseCases.map((useCase, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs text-gray-800 font-medium p-2 bg-[#F7F6F4] rounded-lg">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D42A1F] shrink-0" />
                  <span>{useCase}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Action footer */}
          <div className="pt-4 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <button
              onClick={onClose}
              className="w-full sm:w-auto px-5 py-2.5 text-xs font-semibold text-gray-600 hover:text-gray-900 transition-colors cursor-pointer"
            >
              {t.spaces.modalClose}
            </button>

            <button
              onClick={() => {
                onClose();
                onSelectSpaceForQuote(space.id);
              }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-bold text-white bg-[#D42A1F] hover:bg-[#B01F16] rounded-xl shadow-xs cursor-pointer"
            >
              <span>{t.spaces.modalReserve}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
