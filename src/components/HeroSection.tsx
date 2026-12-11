import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, ArrowLeft, MessageCircle, Phone } from 'lucide-react';
import { Language, SITE_CONFIG, getWhatsAppUrl } from '../config/siteConfig';
import { TranslationSchema } from '../i18n/translations';

interface HeroSectionProps {
  language: Language;
  t: TranslationSchema['hero'];
  onNavigate: (sectionId: string, path: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  language,
  t,
  onNavigate,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const [imgError, setImgError] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const isRtl = language === 'ur';
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#072812] text-white"
      aria-labelledby="hero-headline"
    >
      {/* Background Agricultural Photography with Measured Scrim */}
      <div className="absolute inset-0">
        {!imgError ? (
          <img
            src={SITE_CONFIG.images.heroFarmland}
            alt="Sunrise over lush green agricultural crop fields in Pakistan"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-center"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-[#072812] via-[#0B3B1B] to-[#1E7A38]" />
        )}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#072812]/94 via-[#0B3B1B]/82 to-[#072812]/65"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#072812]/90 via-transparent to-[#072812]/40"
          aria-hidden="true"
        />
      </div>

      {/* Main Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Primary Editorial Column */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-8 space-y-6"
          >
            <p className="text-xs sm:text-sm font-semibold tracking-wide text-[#F4C430]">
              {t.kicker}
            </p>

            <h1
              id="hero-headline"
              className="font-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-extrabold leading-[1.12] tracking-tight text-white text-balance max-w-3xl"
            >
              {t.headline}
            </h1>

            <p className="text-base sm:text-lg text-white/90 leading-relaxed max-w-2xl">
              {t.supportingText}
            </p>

            {/* Primary & Secondary Action Group */}
            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <a
                href="/products"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('products', '/products');
                }}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 min-h-[44px] text-sm sm:text-base font-bold text-[#072812] bg-[#F4A900] hover:bg-[#FFB81C] rounded-lg shadow-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>{t.primaryCta}</span>
                <ArrowIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('contact', '/contact');
                }}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[44px] text-sm sm:text-base font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/35 rounded-lg backdrop-blur-sm transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{t.secondaryCta}</span>
              </a>

              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[44px] text-sm sm:text-base font-semibold text-white bg-[#1E7A38] hover:bg-[#238F42] border border-white/20 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{t.whatsappCta}</span>
              </a>
            </div>
          </motion.div>

          {/* Official Brand Emblem Showcase Column */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 flex flex-col items-start lg:items-center"
          >
            <div className="bg-white/96 backdrop-blur-md rounded-2xl p-6 sm:p-7 border border-white/30 shadow-2xl w-full max-w-sm text-center">
              <div className="mx-auto w-36 h-36 sm:w-44 sm:h-44 rounded-full bg-white p-1.5 border border-[#0B3B1B]/10 shadow-sm flex items-center justify-center overflow-hidden">
                {!logoError ? (
                  <img
                    src={SITE_CONFIG.logoPath}
                    alt={t.logoAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setLogoError(true)}
                    className="w-full h-full object-contain rounded-full"
                  />
                ) : (
                  <span className="font-display font-bold text-[#0B3B1B] text-lg px-3">
                    {SITE_CONFIG.companyName}
                  </span>
                )}
              </div>
              <div className="mt-4 pt-4 border-t border-[#0B3B1B]/10">
                <p className="font-display text-lg font-bold text-[#0B3B1B]">
                  {language === 'ur' ? SITE_CONFIG.companyNameUr : SITE_CONFIG.companyName}
                </p>
                <p className="mt-1 text-sm font-medium text-[#1E7A38]">
                  {language === 'ur' ? SITE_CONFIG.sloganUr : SITE_CONFIG.slogan}
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Grounded Bottom Business Strip (Clean unboxed text, zero pills) */}
        <div className="mt-12 pt-6 border-t border-white/15 flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm text-white/85">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-semibold text-white">
              {language === 'ur'
                ? `مالک: ${SITE_CONFIG.ownerNameUr}`
                : t.ownerLabel}
            </span>
            <span aria-hidden="true" className="text-white/40">
              ·
            </span>
            <span>{t.locationLabel}</span>
          </div>
          <div className="flex items-center gap-3 tabular-nums">
            <a
              href={SITE_CONFIG.phoneHref}
              className="hover:text-[#F4C430] transition-colors font-medium"
            >
              {SITE_CONFIG.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
