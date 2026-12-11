import React from 'react';
import { MessageCircle } from 'lucide-react';
import { Language, getWhatsAppUrl } from '../config/siteConfig';
import { TranslationSchema } from '../i18n/translations';

interface FloatingWhatsAppProps {
  language: Language;
  t: TranslationSchema['floatingWhatsapp'];
}

export const FloatingWhatsApp: React.FC<FloatingWhatsAppProps> = ({
  language,
  t,
}) => {
  const positionClass =
    language === 'ur' ? 'left-4 sm:left-6' : 'right-4 sm:right-6';

  return (
    <a
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.ariaLabel}
      className={`fixed bottom-4 sm:bottom-6 ${positionClass} z-40 inline-flex items-center gap-2 px-4 py-3 min-h-[44px] bg-[#1E7A38] hover:bg-[#0B3B1B] text-white font-semibold text-sm rounded-full shadow-lg border border-white/25 transition-transform duration-150 hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4A900]`}
    >
      <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
      <span className="whitespace-nowrap">{t.label}</span>
    </a>
  );
};
