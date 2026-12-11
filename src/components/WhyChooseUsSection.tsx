import React, { useState } from 'react';
import { Sprout } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { TranslationSchema } from '../i18n/translations';

interface WhyChooseUsSectionProps {
  t: TranslationSchema['whyChooseUs'];
}

export const WhyChooseUsSection: React.FC<WhyChooseUsSectionProps> = ({ t }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="why-choose-us"
      className="py-16 sm:py-24 bg-[#0B3B1B] text-white"
      aria-labelledby="why-choose-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top 2-Column Intro + Image */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs sm:text-sm font-semibold text-[#F4C430] tracking-wide">
              {t.kicker}
            </p>
            <h2
              id="why-choose-heading"
              className="font-display text-2xl sm:text-4xl font-bold text-white tracking-tight text-balance"
            >
              {t.title}
            </h2>
            <p className="text-base sm:text-lg text-white/85 leading-relaxed max-w-2xl">
              {t.subtitle}
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-white/15 bg-[#072812]">
              {!imgError ? (
                <img
                  src={SITE_CONFIG.images.soilNutrition}
                  alt={t.imageAlt}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-[#072812]">
                  <Sprout className="w-10 h-10 text-[#F4A900]" aria-hidden="true" />
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 6 Pillars Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.pillars.map((pillar) => (
            <div
              key={pillar.number}
              className="bg-[#072812]/70 border border-white/12 rounded-2xl p-6 space-y-3"
            >
              <p className="text-xs font-semibold text-[#F4C430] tabular-nums">
                {pillar.number}.
              </p>
              <h3 className="font-display text-lg font-bold text-white">
                {pillar.title}
              </h3>
              <p className="text-sm text-white/80 leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
