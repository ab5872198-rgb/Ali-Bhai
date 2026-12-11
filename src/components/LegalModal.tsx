import React from 'react';
import { X } from 'lucide-react';
import { TranslationSchema } from '../i18n/translations';

interface LegalModalProps {
  type: 'privacy' | 'terms' | null;
  t: TranslationSchema['legal'];
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({ type, t, onClose }) => {
  if (!type) return null;

  const isPrivacy = type === 'privacy';
  const title = isPrivacy ? t.privacyTitle : t.termsTitle;
  const subtitle = isPrivacy ? t.privacyUpdated : t.termsUpdated;
  const sections = isPrivacy ? t.privacySections : t.termsSections;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-white border border-[#0B3B1B]/15 rounded-2xl max-w-2xl w-full max-h-[85vh] flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 border-b border-[#0B3B1B]/10 flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-[#1E7A38]">{subtitle}</p>
            <h2
              id="legal-modal-title"
              className="font-display text-2xl font-bold text-[#0B3B1B] mt-0.5"
            >
              {title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.backToSite}
            className="w-10 h-10 rounded-lg border border-[#0B3B1B]/15 flex items-center justify-center text-[#112416] hover:bg-[#FAF8F2] cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="px-6 py-6 overflow-y-auto space-y-5">
          {sections.map((sec) => (
            <div key={sec.heading} className="space-y-1.5">
              <h3 className="font-display text-base font-bold text-[#0B3B1B]">
                {sec.heading}
              </h3>
              <p className="text-sm text-[#112416]/85 leading-relaxed">
                {sec.body}
              </p>
            </div>
          ))}
        </div>

        <div className="px-6 py-4 border-t border-[#0B3B1B]/10 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0B3B1B] hover:bg-[#135228] rounded-lg cursor-pointer"
          >
            {t.backToSite}
          </button>
        </div>
      </div>
    </div>
  );
};
