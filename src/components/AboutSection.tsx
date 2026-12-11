import React, { useState } from 'react';
import { Sprout, ShieldCheck, Compass, HeartHandshake, UserCheck } from 'lucide-react';
import { Language, SITE_CONFIG } from '../config/siteConfig';
import { TranslationSchema } from '../i18n/translations';

interface AboutSectionProps {
  language: Language;
  t: TranslationSchema['about'];
}

export const AboutSection: React.FC<AboutSectionProps> = ({ language, t }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="about"
      className="py-16 sm:py-24 bg-[#FAF8F2] border-b border-[#0B3B1B]/10"
      aria-labelledby="about-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top 2-Column Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Narrative & Leadership Column */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
            <div className="space-y-4">
              <p className="text-xs sm:text-sm font-semibold text-[#1E7A38] tracking-wide">
                {t.kicker}
              </p>
              <h2
                id="about-heading"
                className="font-display text-2xl sm:text-4xl font-bold text-[#0B3B1B] tracking-tight text-balance"
              >
                {t.title}
              </h2>
              <p className="text-base sm:text-lg text-[#112416]/85 leading-relaxed">
                {t.introParagraph}
              </p>
            </div>

            {/* Owner & Leadership Block */}
            <div className="bg-white border border-[#0B3B1B]/12 rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start sm:items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-[#0B3B1B]/8 flex items-center justify-center shrink-0">
                  <UserCheck className="w-6 h-6 text-[#0B3B1B]" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-medium text-[#112416]/60">
                    {t.ownerTitle}
                  </p>
                  <p className="font-display text-lg font-bold text-[#0B3B1B]">
                    {language === 'ur' ? SITE_CONFIG.ownerNameUr : SITE_CONFIG.ownerName}
                  </p>
                  <p className="text-sm text-[#1E7A38] font-medium">
                    {t.ownerRole}
                  </p>
                </div>
              </div>
              <div className="text-sm text-[#112416]/75 sm:text-end">
                <p className="font-medium text-[#0B3B1B]">
                  {language === 'ur' ? SITE_CONFIG.companyNameUr : SITE_CONFIG.companyName}
                </p>
                <p className="text-xs text-[#112416]/60">
                  {language === 'ur' ? SITE_CONFIG.sloganUr : SITE_CONFIG.slogan}
                </p>
              </div>
            </div>

            {/* Mission & Vision Pair */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-white border border-[#0B3B1B]/12 rounded-xl p-6 space-y-2.5">
                <div className="flex items-center gap-2.5 text-[#0B3B1B]">
                  <Compass className="w-5 h-5 text-[#E8A300] shrink-0" aria-hidden="true" />
                  <h3 className="font-display text-lg font-bold">{t.missionTitle}</h3>
                </div>
                <p className="text-sm sm:text-base text-[#112416]/80 leading-relaxed">
                  {t.missionText}
                </p>
              </div>

              <div className="bg-white border border-[#0B3B1B]/12 rounded-xl p-6 space-y-2.5">
                <div className="flex items-center gap-2.5 text-[#0B3B1B]">
                  <Sprout className="w-5 h-5 text-[#1E7A38] shrink-0" aria-hidden="true" />
                  <h3 className="font-display text-lg font-bold">{t.visionTitle}</h3>
                </div>
                <p className="text-sm sm:text-base text-[#112416]/80 leading-relaxed">
                  {t.visionText}
                </p>
              </div>
            </div>
          </div>

          {/* Photography Column */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="relative flex-1 min-h-[280px] sm:min-h-[360px] rounded-2xl overflow-hidden border border-[#0B3B1B]/12 bg-[#0B3B1B]/10">
              {!imgError ? (
                <img
                  src={SITE_CONFIG.images.aboutCrops}
                  alt={t.imageAlt}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  onError={() => setImgError(true)}
                  className="w-full h-full lg:absolute lg:inset-0 object-cover"
                />
              ) : (
                <div className="w-full h-full min-h-[280px] flex flex-col items-center justify-center p-8 bg-gradient-to-br from-[#0B3B1B] to-[#1E7A38] text-white text-center">
                  <Sprout className="w-10 h-10 text-[#F4A900] mb-3" aria-hidden="true" />
                  <p className="font-display font-bold text-lg">
                    {language === 'ur' ? SITE_CONFIG.sloganUr : SITE_CONFIG.slogan}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Values & Commitment Band */}
        <div className="mt-14 pt-12 border-t border-[#0B3B1B]/12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4 space-y-3">
            <div className="flex items-center gap-2.5 text-[#0B3B1B]">
              <HeartHandshake className="w-5 h-5 text-[#1E7A38] shrink-0" aria-hidden="true" />
              <h3 className="font-display text-xl font-bold">{t.commitmentTitle}</h3>
            </div>
            <p className="text-sm sm:text-base text-[#112416]/80 leading-relaxed">
              {t.commitmentText}
            </p>
          </div>

          <div className="lg:col-span-8">
            <h3 className="text-xs sm:text-sm font-semibold text-[#1E7A38] mb-5">
              {t.valuesTitle}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {t.values.map((val, idx) => (
                <div
                  key={val.title}
                  className="bg-white border border-[#0B3B1B]/10 rounded-xl p-5 space-y-2"
                >
                  <div className="flex items-center justify-between text-xs font-medium text-[#112416]/50 tabular-nums">
                    <span>0{idx + 1}</span>
                    <ShieldCheck className="w-4 h-4 text-[#1E7A38]" aria-hidden="true" />
                  </div>
                  <h4 className="font-display text-base font-bold text-[#0B3B1B]">
                    {val.title}
                  </h4>
                  <p className="text-sm text-[#112416]/75 leading-relaxed">
                    {val.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
