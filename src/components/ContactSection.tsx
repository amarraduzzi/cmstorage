import React, { useState, useEffect } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { StorageType, QuoteRequest } from '../types';
import { useLanguage } from '../context/LanguageContext';
import {
  MessageSquare,
  Phone,
  Mail,
  MapPin,
  Send,
  CheckCircle2,
  ExternalLink,
  ChevronDown
} from 'lucide-react';

interface ContactSectionProps {
  initialQuoteState?: Partial<QuoteRequest>;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ initialQuoteState }) => {
  const { t } = useLanguage();
  const shouldReduceMotion = useReducedMotion();

  const [formData, setFormData] = useState<QuoteRequest>({
    restaurantName: '',
    contactName: '',
    phone: '',
    email: '',
    storageType: 'positive',
    palletCount: 10,
    durationMonths: 3,
    startDate: '',
    needsHandling: true,
    needsTempLogs: true,
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  useEffect(() => {
    if (initialQuoteState) {
      setFormData((prev) => ({
        ...prev,
        ...initialQuoteState
      }));
    }
  }, [initialQuoteState]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 600);
  };

  const getWhatsAppLink = () => {
    const text = `Bonjour Coq Magic Storage,%0A%0AJe souhaite demander un devis pour :%0A- Etablissement : ${encodeURIComponent(
      formData.restaurantName || 'Non précisé'
    )}%0A- Contact : ${encodeURIComponent(
      formData.contactName || 'Non précisé'
    )}%0A- Type : ${formData.storageType.toUpperCase()}%0A- Palettes : ${
      formData.palletCount
    }%0A- Durée : ${formData.durationMonths} mois%0A- Téléphone : ${encodeURIComponent(
      formData.phone || 'Non précisé'
    )}`;

    return `https://wa.me/212661000000?text=${text}`;
  };

  const inputClasses =
    'w-full bg-white border border-gray-300/90 rounded-xl px-3.5 py-3 text-xs sm:text-sm font-medium text-[#1A1A1A] transition-all duration-200 focus:outline-none focus:border-[#2E6E95] focus:ring-1 focus:ring-[#2E6E95]';

  const selectClasses =
    'w-full bg-white border border-gray-300/90 rounded-xl px-3.5 py-3 text-xs sm:text-sm font-bold text-[#1A1A1A] transition-all duration-200 focus:outline-none focus:border-[#2E6E95] focus:ring-1 focus:ring-[#2E6E95] cursor-pointer';

  return (
    <section id="contact" className="py-20 lg:py-32 bg-white border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div
          className="max-w-3xl mb-16"
          initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#1A1A1A] tracking-tight leading-[1.06]">
            {t.contact.title}
          </h2>
          <p className="mt-3 text-base sm:text-xl text-gray-600 font-normal">
            {t.contact.subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start mb-20">
          
          {/* Left Column: Direct Contact Info & Compact Address Block */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* 1. WhatsApp Direct Block */}
            <motion.a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="p-4.5 sm:p-5 bg-[#F7F6F4] hover:bg-emerald-50/60 border border-gray-200/90 hover:border-emerald-200 rounded-2xl flex items-center gap-4 transition-all duration-200 group block shadow-2xs"
              initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="w-11 h-11 bg-emerald-700 text-white rounded-xl flex items-center justify-center shrink-0 shadow-2xs group-hover:scale-105 transition-transform">
                <MessageSquare className="w-5 h-5" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-xs font-bold text-emerald-800 uppercase tracking-wider">
                  {t.contact.whatsappTitle}
                </div>
                <div className="text-base sm:text-lg font-extrabold text-[#1A1A1A] font-mono tracking-tight mt-0.5">
                  +212 6 61 00 00 00
                </div>
              </div>
            </motion.a>

            {/* 2. Téléphone Dépôt */}
            <motion.a
              href="tel:+212537000000"
              className="p-4.5 sm:p-5 bg-[#F7F6F4] hover:bg-slate-100/80 border border-gray-200/90 rounded-2xl flex items-center gap-4 transition-all duration-200 group block shadow-2xs"
              initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: shouldReduceMotion ? 0 : 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="w-11 h-11 bg-[#2E6E95] text-white rounded-xl flex items-center justify-center shrink-0 shadow-2xs group-hover:scale-105 transition-transform">
                <Phone className="w-5 h-5" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-xs font-bold text-gray-500 uppercase tracking-wider">
                  {t.contact.phoneTitle}
                </div>
                <div className="text-base sm:text-lg font-extrabold text-[#1A1A1A] font-mono tracking-tight mt-0.5">
                  +212 5 37 00 00 00
                </div>
              </div>
            </motion.a>

            {/* 3. Adresse Email Devis */}
            <motion.a
              href="mailto:contact@coqmagic.ma"
              className="p-4.5 sm:p-5 bg-[#F7F6F4] hover:bg-slate-100/80 border border-gray-200/90 rounded-2xl flex items-center gap-4 transition-all duration-200 group block shadow-2xs"
              initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: shouldReduceMotion ? 0 : 0.16, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="w-11 h-11 bg-[#2E6E95] text-white rounded-xl flex items-center justify-center shrink-0 shadow-2xs group-hover:scale-105 transition-transform">
                <Mail className="w-5 h-5" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-xs font-bold text-gray-500 uppercase tracking-wider">
                  {t.contact.emailTitle}
                </div>
                <div className="text-base sm:text-lg font-extrabold text-[#1A1A1A] font-mono tracking-tight mt-0.5 truncate">
                  contact@coqmagic.ma
                </div>
              </div>
            </motion.a>

            {/* 4. Accès & Emplacement Stratégique (Card 4 in family) */}
            <motion.div
              className="p-4.5 sm:p-5 bg-[#F7F6F4] border border-gray-200/90 rounded-2xl space-y-3.5 shadow-2xs"
              initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: shouldReduceMotion ? 0 : 0.24, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Top row: Icon + Heading + Address */}
              <div className="flex items-start gap-3.5">
                <div className="w-11 h-11 bg-[#2E6E95] text-white rounded-xl flex items-center justify-center shrink-0 shadow-2xs">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-bold text-gray-500 uppercase tracking-wider">
                    {t.contact.addressHeader}
                  </div>
                  <div className="text-xs sm:text-sm text-gray-600 font-normal leading-relaxed mt-1">
                    {t.contact.addressText}
                  </div>
                </div>
              </div>

              {/* Drive times sub-row */}
              <div className="pt-2.5 border-t border-gray-300/60">
                <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1.5">
                  {t.contact.driveTimesHeader}
                </div>
                <div className="flex flex-wrap gap-1.5 text-[11px] text-gray-700 font-medium">
                  <span className="px-2 py-0.5 bg-white border border-gray-200/80 rounded-md shadow-2xs">{t.contact.driveHayRiad}</span>
                  <span className="px-2 py-0.5 bg-white border border-gray-200/80 rounded-md shadow-2xs">{t.contact.driveAgdal}</span>
                  <span className="px-2 py-0.5 bg-white border border-gray-200/80 rounded-md shadow-2xs">{t.contact.driveHassan}</span>
                  <span className="px-2 py-0.5 bg-white border border-gray-200/80 rounded-md shadow-2xs">{t.contact.driveSale}</span>
                </div>
              </div>

              {/* Bottom link: Ouvrir dans Google Maps */}
              <div className="pt-0.5">
                <a
                  href="https://maps.google.com/?q=Zone+Industrielle+Rabat+Avenue+Al+Majd"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#D42A1F] hover:text-[#B01F16] transition-colors"
                >
                  <span>{t.contact.openMapsBtn}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>

          </div>

          {/* Right Column: Form */}
          <motion.div
            className="lg:col-span-7 bg-[#F7F6F4] border border-gray-200/90 rounded-3xl p-8 sm:p-10 shadow-2xs"
            initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: shouldReduceMotion ? 0 : 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto shadow-2xs">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <h3 className="text-2xl font-extrabold text-[#1A1A1A]">{t.contact.submittedTitle}</h3>
                <p className="text-sm text-gray-600 max-w-md mx-auto leading-relaxed">
                  {t.contact.submittedDesc}
                </p>

                <div className="pt-4">
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-2.5 text-xs font-bold text-[#1A1A1A] bg-white border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors cursor-pointer"
                  >
                    {t.contact.submittedModify}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <h3 className="text-2xl font-extrabold text-[#1A1A1A]">
                    {t.contact.formTitle}
                  </h3>
                  <p className="text-xs text-gray-500 mt-1">
                    {t.contact.formSub}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1.5">
                      {t.contact.restaurantNameLabel}
                    </label>
                    <input
                      type="text"
                      required
                      placeholder={t.contact.restaurantNamePlaceholder}
                      value={formData.restaurantName}
                      onChange={(e) => setFormData({ ...formData, restaurantName: e.target.value })}
                      className={inputClasses}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1.5">
                      {t.contact.contactNameLabel}
                    </label>
                    <input
                      type="text"
                      required
                      placeholder={t.contact.contactNamePlaceholder}
                      value={formData.contactName}
                      onChange={(e) => setFormData({ ...formData, contactName: e.target.value })}
                      className={inputClasses}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1.5">
                      {t.contact.phoneLabel}
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder={t.contact.phonePlaceholder}
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className={inputClasses}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1.5">
                      {t.contact.emailLabel}
                    </label>
                    <input
                      type="email"
                      placeholder={t.contact.emailPlaceholder}
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className={inputClasses}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1.5">
                      {t.contact.spaceTypeLabel}
                    </label>
                    <select
                      value={formData.storageType}
                      onChange={(e) =>
                        setFormData({ ...formData, storageType: e.target.value as StorageType })
                      }
                      className={selectClasses}
                    >
                      <option value="positive">{t.spaces.tabPositive}</option>
                      <option value="negative">{t.spaces.tabNegative}</option>
                      <option value="sec">{t.spaces.tabSec}</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1.5">
                      {t.contact.palletCountLabel}
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="100"
                      value={formData.palletCount}
                      onChange={(e) =>
                        setFormData({ ...formData, palletCount: Number(e.target.value) })
                      }
                      className={`${inputClasses} font-mono font-bold`}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1.5">
                      {t.contact.durationLabel}
                    </label>
                    <select
                      value={formData.durationMonths}
                      onChange={(e) =>
                        setFormData({ ...formData, durationMonths: Number(e.target.value) })
                      }
                      className={selectClasses}
                    >
                      <option value={1}>1</option>
                      <option value={3}>3</option>
                      <option value={6}>6</option>
                      <option value={12}>12</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1.5">
                    {t.contact.messageLabel}
                  </label>
                  <textarea
                    rows={3}
                    placeholder={t.contact.messagePlaceholder}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className={inputClasses}
                  />
                </div>

                {/* Live Summary Panel */}
                {(() => {
                  const isFormComplete =
                    formData.restaurantName.trim().length > 0 &&
                    formData.contactName.trim().length > 0 &&
                    formData.phone.trim().length > 0;

                  return (
                    <div
                      className={`p-4 rounded-2xl bg-[#1A1A1A] text-white border transition-all duration-300 shadow-sm font-sans ${
                        isFormComplete
                          ? shouldReduceMotion
                            ? 'border-emerald-500/80'
                            : 'border-emerald-500/80 shadow-[0_0_15px_rgba(16,185,129,0.25)]'
                          : 'border-gray-800'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-gray-800 mb-3">
                        <div className="text-[11px] font-bold text-gray-400 uppercase tracking-wider font-mono flex items-center gap-1.5">
                          <span className={`w-2 h-2 rounded-full ${isFormComplete ? 'bg-emerald-400' : 'bg-[#2E6E95]'}`} />
                          <span>{t.contact.summaryTitle}</span>
                        </div>

                        {isFormComplete ? (
                          <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 text-[11px] font-bold font-mono">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                            <span>{t.contact.readyToSend}</span>
                          </div>
                        ) : (
                          <div className="text-[11px] font-medium text-gray-400">
                            {t.contact.incompleteNotice}
                          </div>
                        )}
                      </div>

                      <div className="grid grid-cols-3 gap-2 text-xs font-mono">
                        <div>
                          <div className="text-[10px] text-gray-400 font-sans uppercase tracking-wider">
                            {t.contact.spaceTypeLabel.replace('*', '').trim()}
                          </div>
                          <div className="font-bold text-white mt-0.5 truncate">
                            {formData.storageType === 'positive' && `${t.spaces.tabPositive}`}
                            {formData.storageType === 'negative' && `${t.spaces.tabNegative}`}
                            {formData.storageType === 'sec' && `${t.spaces.tabSec}`}
                          </div>
                        </div>

                        <div>
                          <div className="text-[10px] text-gray-400 font-sans uppercase tracking-wider">
                            {t.contact.palletCountLabel.split('(')[0].trim()}
                          </div>
                          <div className="font-bold text-emerald-400 mt-0.5">
                            {formData.palletCount} palettes
                          </div>
                        </div>

                        <div>
                          <div className="text-[10px] text-gray-400 font-sans uppercase tracking-wider">
                            {t.contact.durationLabel.split('(')[0].trim()}
                          </div>
                          <div className="font-bold text-[#5EA2D1] mt-0.5">
                            {formData.durationMonths} mois
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })()}

                {/* Form Action Buttons with Clear Primary/Secondary Hierarchy */}
                <div className="pt-2 space-y-3">
                  
                  {/* Primary Form Submission Button */}
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full flex items-center justify-center gap-2 px-6 py-4 text-sm font-extrabold text-white bg-[#D42A1F] hover:bg-[#B01F16] active:scale-[0.99] transition-all rounded-xl shadow-2xs cursor-pointer"
                  >
                    {submitting ? (
                      <span>...</span>
                    ) : (
                      <>
                        <span>{t.contact.sendBtn}</span>
                        <Send className="w-4 h-4 rtl:rotate-180" />
                      </>
                    )}
                  </button>

                  {/* "ou" / "or" Separator */}
                  <div className="relative py-1 text-center flex items-center justify-center">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-gray-300/70" />
                    </div>
                    <span className="relative px-3 bg-[#F7F6F4] text-xs font-bold text-gray-400 uppercase tracking-widest">
                      {t.contact.orSeparator}
                    </span>
                  </div>

                  {/* Secondary WhatsApp Outline/Ghost Button */}
                  <a
                    href={getWhatsAppLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs sm:text-sm font-bold text-emerald-800 bg-white border border-emerald-500/80 hover:bg-emerald-50 hover:border-emerald-600 active:scale-[0.99] transition-all rounded-xl shadow-2xs cursor-pointer"
                  >
                    <MessageSquare className="w-4 h-4 text-emerald-600" />
                    <span>{t.contact.sendWhatsappBtn}</span>
                  </a>

                </div>
              </form>
            )}
          </motion.div>

        </div>

        {/* 3-Question Accordion FAQ */}
        <motion.div
          className="pt-12 border-t border-gray-200"
          initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <h3 className="text-2xl sm:text-3xl font-extrabold text-[#1A1A1A] mb-2">{t.faq.title}</h3>
          <p className="text-xs sm:text-base text-gray-600 mb-8">{t.faq.subtitle}</p>

          <div className="max-w-4xl border-y border-gray-200 divide-y divide-gray-200">
            {[
              { id: 0, q: t.faq.q1, a: t.faq.a1 },
              { id: 1, q: t.faq.q2, a: t.faq.a2 },
              { id: 2, q: t.faq.q3, a: t.faq.a3 }
            ].map((item) => {
              const isOpen = openFaqIndex === item.id;
              return (
                <div key={item.id} className="group">
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : item.id)}
                    className="w-full flex items-center justify-between gap-4 py-5 px-3 sm:px-4 text-left rtl:text-right hover:bg-gray-50/80 rounded-xl transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2E6E95]"
                    aria-expanded={isOpen}
                  >
                    <span className="text-base sm:text-lg font-extrabold text-[#1A1A1A] group-hover:text-[#2E6E95] transition-colors">
                      {item.q}
                    </span>
                    <div className="w-8 h-8 rounded-lg bg-slate-100 group-hover:bg-[#2E6E95]/10 flex items-center justify-center shrink-0 transition-colors">
                      <ChevronDown
                        className={`w-5 h-5 text-[#2E6E95] transition-transform duration-300 ease-out ${
                          isOpen ? 'rotate-180' : 'rotate-0'
                        }`}
                      />
                    </div>
                  </button>

                  <motion.div
                    initial={false}
                    animate={{
                      height: isOpen ? 'auto' : 0,
                      opacity: isOpen ? 1 : 0
                    }}
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : { duration: 0.28, ease: [0.22, 1, 0.36, 1] }
                    }
                    className="overflow-hidden"
                  >
                    <div className="px-3 sm:px-4 pb-5 pt-1 text-xs sm:text-sm text-gray-600 leading-relaxed font-normal">
                      {item.a}
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </motion.div>

      </div>
    </section>
  );
};
