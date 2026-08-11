import React from 'react';
import { MapPin, Navigation, Clock, ExternalLink } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const LocationSection: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section className="py-16 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="bg-[#F7F7F5] rounded-3xl p-8 sm:p-12 border border-gray-200/90 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-blue-50 text-[#2E6E95] text-xs font-bold uppercase tracking-wider">
              <MapPin className="w-3.5 h-3.5" />
              <span>{t.location.badge}</span>
            </div>

            <h3 className="text-3xl font-extrabold text-[#111111] tracking-tight">
              {t.location.title}
            </h3>

            <p className="text-sm text-gray-600 leading-relaxed">
              {t.location.description}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              <div className="p-3 bg-white rounded-xl border border-gray-200">
                <div className="text-xs font-bold text-gray-400 uppercase">{t.location.hayRiad}</div>
                <div className="text-sm font-extrabold text-[#2E6E95] font-mono mt-0.5">~ 8 min</div>
              </div>
              <div className="p-3 bg-white rounded-xl border border-gray-200">
                <div className="text-xs font-bold text-gray-400 uppercase">{t.location.agdal}</div>
                <div className="text-sm font-extrabold text-[#2E6E95] font-mono mt-0.5">~ 12 min</div>
              </div>
              <div className="p-3 bg-white rounded-xl border border-gray-200">
                <div className="text-xs font-bold text-gray-400 uppercase">{t.location.hassan}</div>
                <div className="text-sm font-extrabold text-[#2E6E95] font-mono mt-0.5">~ 14 min</div>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4 text-xs font-semibold text-gray-700">
              <span className="flex items-center gap-1.5">
                <Navigation className="w-4 h-4 text-[#2E6E95]" />
                {t.location.truckAccess}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-[#2E6E95]" />
                {t.location.appointment}
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-4">
            <div className="text-xs font-bold text-gray-400 uppercase tracking-wider">
              {t.location.addressTitle}
            </div>

            <div className="p-4 bg-[#F7F7F5] rounded-xl text-xs text-gray-800 font-medium space-y-1">
              <div className="font-bold text-gray-900 text-sm">{t.location.industrialZone}</div>
              <div>{t.location.avenue}</div>
              <div>{t.location.cityCountry}</div>
            </div>

            <div className="space-y-2 text-xs text-gray-600">
              <div className="flex items-center justify-between py-1 border-b border-gray-100">
                <span>{t.location.receptionHoursLabel}</span>
                <span className="font-mono font-bold text-gray-900">{t.location.receptionHoursValue}</span>
              </div>
              <div className="flex items-center justify-between py-1 border-b border-gray-100">
                <span>{t.location.clientAccessLabel}</span>
                <span className="font-mono font-bold text-emerald-700">{t.location.clientAccessValue}</span>
              </div>
              <div className="flex items-center justify-between py-1">
                <span>{t.location.appointmentLabel}</span>
                <span className="font-mono font-bold text-[#2E6E95]">{t.location.appointmentValue}</span>
              </div>
            </div>

            <a
              href="https://maps.google.com/?q=Zone+Industrielle+Rabat"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 text-xs font-bold text-gray-800 bg-gray-100 hover:bg-gray-200 rounded-xl transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>{t.location.openMaps}</span>
            </a>
          </div>

        </div>

      </div>
    </section>
  );
};
