import React, { useState } from 'react';
import { AlertTriangle, Check, BookOpen } from 'lucide-react';
import { Language, SITE_CONFIG } from '../config/siteConfig';
import { FARMERS_CORNER_TOPICS } from '../data/farmersCorner';
import { TranslationSchema } from '../i18n/translations';

interface FarmersCornerSectionProps {
  language: Language;
  t: TranslationSchema['farmersCorner'];
}

export const FarmersCornerSection: React.FC<FarmersCornerSectionProps> = ({
  language,
  t,
}) => {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="farmers-corner"
      className="py-16 sm:py-24 bg-[#FAF8F2] border-b border-[#0B3B1B]/10"
      aria-labelledby="farmers-corner-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Field Image */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs sm:text-sm font-semibold text-[#1E7A38] tracking-wide">
              {t.kicker}
            </p>
            <h2
              id="farmers-corner-heading"
              className="font-display text-2xl sm:text-4xl font-bold text-[#0B3B1B] tracking-tight text-balance"
            >
              {t.title}
            </h2>
            <p className="text-base text-[#112416]/80 leading-relaxed max-w-2xl">
              {t.subtitle}
            </p>

            {/* Clear Educational vs. Professional Advice Distinction Notice */}
            <div className="mt-4 bg-[#FFFDF5] border border-[#E8A300]/45 rounded-xl p-5 flex items-start gap-3.5">
              <AlertTriangle
                className="w-5 h-5 text-[#B47800] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div className="space-y-1">
                <p className="font-display text-sm font-bold text-[#0B3B1B]">
                  {t.disclaimerTitle}
                </p>
                <p className="text-xs sm:text-sm text-[#112416]/85 leading-relaxed">
                  {t.disclaimerText}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-[#0B3B1B]/12 bg-[#0B3B1B]/10">
              {!imgError ? (
                <img
                  src={SITE_CONFIG.images.farmersField}
                  alt={t.imageAlt}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-[#0B3B1B] text-white">
                  <BookOpen className="w-10 h-10 text-[#F4A900]" aria-hidden="true" />
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Educational Topics Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          {FARMERS_CORNER_TOPICS.map((topic) => (
            <article
              key={topic.id}
              className="bg-white border border-[#0B3B1B]/12 rounded-2xl p-6 sm:p-7 space-y-4"
            >
              <div className="flex items-center gap-2 text-xs font-medium text-[#112416]/60 tabular-nums">
                <span>{topic.code}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#1E7A38] font-semibold">
                  {topic.category[language]}
                </span>
              </div>

              <h3 className="font-display text-xl font-bold text-[#0B3B1B]">
                {topic.title[language]}
              </h3>

              <p className="text-sm sm:text-base text-[#112416]/80 leading-relaxed">
                {topic.summary[language]}
              </p>

              <ul className="pt-3 border-t border-[#0B3B1B]/10 space-y-2.5">
                {topic.keyPoints.map((point) => (
                  <li
                    key={point.en}
                    className="flex items-start gap-2.5 text-sm text-[#112416]/85"
                  >
                    <Check
                      className="w-4 h-4 text-[#1E7A38] shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <span>{point[language]}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
