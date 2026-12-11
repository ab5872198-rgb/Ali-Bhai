import React from 'react';
import { MessageCircle, Phone, MapPin } from 'lucide-react';
import { Language, SITE_CONFIG, getWhatsAppUrl } from '../config/siteConfig';
import { TranslationSchema } from '../i18n/translations';

interface FooterProps {
  language: Language;
  t: TranslationSchema['footer'];
  nav: TranslationSchema['nav'];
  onNavigate: (sectionId: string, path: string) => void;
  onOpenLegal: (type: 'privacy' | 'terms') => void;
}

export const Footer: React.FC<FooterProps> = ({
  language,
  t,
  nav,
  onNavigate,
  onOpenLegal,
}) => {
  const quickLinks = [
    { id: 'home', path: '/', label: nav.home },
    { id: 'about', path: '/about', label: nav.about },
    { id: 'products', path: '/products', label: nav.products },
    { id: 'why-choose-us', path: '/why-choose-us', label: nav.whyChooseUs },
    { id: 'farmers-corner', path: '/farmers-corner', label: nav.farmersCorner },
    { id: 'contact', path: '/contact', label: nav.contact },
  ];

  return (
    <footer className="bg-[#072812] text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src={SITE_CONFIG.logoPath}
                alt={SITE_CONFIG.companyName}
                referrerPolicy="no-referrer"
                className="w-14 h-14 rounded-full object-contain bg-white p-0.5 shrink-0"
              />
              <div>
                <p className="font-display text-lg font-bold text-white">
                  {language === 'ur'
                    ? SITE_CONFIG.companyNameUr
                    : SITE_CONFIG.companyName}
                </p>
                <p className="text-xs sm:text-sm text-[#F4C430] font-medium">
                  {language === 'ur' ? SITE_CONFIG.sloganUr : SITE_CONFIG.slogan}
                </p>
              </div>
            </div>
            <p className="text-sm text-white/75 leading-relaxed">
              {language === 'ur'
                ? `مالک: ${SITE_CONFIG.ownerNameUr}`
                : `Owner: ${SITE_CONFIG.ownerName}`}
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-display text-sm font-bold text-[#F4C430]">
              {t.quickLinksTitle}
            </h3>
            <ul className="space-y-2 text-sm text-white/80">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.path}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.id, link.path);
                    }}
                    className="hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-display text-sm font-bold text-[#F4C430]">
              {t.contactTitle}
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#F4C430] shrink-0" aria-hidden="true" />
                <a
                  href={SITE_CONFIG.phoneHref}
                  dir="ltr"
                  className="hover:text-white tabular-nums"
                >
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MessageCircle
                  className="w-4 h-4 text-[#F4C430] shrink-0"
                  aria-hidden="true"
                />
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  dir="ltr"
                  className="hover:text-white tabular-nums"
                >
                  {SITE_CONFIG.whatsappDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin
                  className="w-4 h-4 text-[#F4C430] shrink-0 mt-1"
                  aria-hidden="true"
                />
                <span className="leading-relaxed">
                  {language === 'ur' ? SITE_CONFIG.addressUr : SITE_CONFIG.address}
                </span>
              </li>
            </ul>
          </div>

          {/* Legal Links */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-display text-sm font-bold text-[#F4C430]">
              {t.legalTitle}
            </h3>
            <ul className="space-y-2 text-sm text-white/80">
              <li>
                <a
                  href="/privacy-policy"
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenLegal('privacy');
                  }}
                  className="hover:text-white transition-colors"
                >
                  {t.privacyPolicy}
                </a>
              </li>
              <li>
                <a
                  href="/terms-and-conditions"
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenLegal('terms');
                  }}
                  className="hover:text-white transition-colors"
                >
                  {t.termsConditions}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-10 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs text-white/65">
          <p>{t.copyright}</p>
          <p>{language === 'ur' ? SITE_CONFIG.sloganUr : SITE_CONFIG.slogan}</p>
        </div>
      </div>
    </footer>
  );
};
