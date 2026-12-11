import React, { useState } from 'react';
import { Globe, Menu, X } from 'lucide-react';
import { Language, SITE_CONFIG } from '../config/siteConfig';
import { TranslationSchema } from '../i18n/translations';

interface NavbarProps {
  language: Language;
  onToggleLanguage: () => void;
  t: TranslationSchema['nav'];
  onNavigate: (sectionId: string, path: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  language,
  onToggleLanguage,
  t,
  onNavigate,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', path: '/', label: t.home },
    { id: 'about', path: '/about', label: t.about },
    { id: 'products', path: '/products', label: t.products },
    { id: 'farmers-corner', path: '/farmers-corner', label: t.farmersCorner },
    { id: 'contact', path: '/contact', label: t.contact },
  ];

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string,
    path: string
  ) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(id, path);
  };

  return (
    <header className="relative md:sticky md:top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#0B3B1B]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Brand lockup (single-line, zero extra badges or taglines) */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, 'home', '/')}
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E7A38] rounded-md"
        >
          <img
            src={SITE_CONFIG.logoPath}
            alt={SITE_CONFIG.companyName}
            referrerPolicy="no-referrer"
            className="w-9 h-9 rounded-full object-contain bg-white border border-[#0B3B1B]/15 shrink-0"
          />
          <span className="font-display text-base sm:text-lg font-bold tracking-tight text-[#0B3B1B] whitespace-nowrap shrink-0">
            {language === 'ur' ? SITE_CONFIG.companyNameUr : SITE_CONFIG.companyName}
          </span>
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#112416]/80"
        >
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.path}
              onClick={(e) => handleLinkClick(e, item.id, item.path)}
              className="py-1 whitespace-nowrap shrink-0 hover:text-[#0B3B1B] border-b-2 border-transparent hover:border-[#E8A300] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E7A38]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single utility action (Language Switcher) + Mobile Menu Button */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleLanguage}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#0B3B1B] bg-[#FAF8F2] hover:bg-[#F1EDE0] border border-[#0B3B1B]/20 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E7A38]"
            aria-label={
              language === 'en' ? 'Switch language to Urdu' : 'Switch language to English'
            }
          >
            <Globe className="w-4 h-4 text-[#1E7A38] shrink-0" aria-hidden="true" />
            <span>{t.switchLanguageLabel}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#0B3B1B]/15 text-[#0B3B1B] hover:bg-[#FAF8F2] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E7A38]"
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? t.closeMenu : t.openMenu}
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="lg:hidden bg-white border-t border-[#0B3B1B]/10 px-4 py-4 space-y-1 shadow-lg"
        >
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.path}
              onClick={(e) => handleLinkClick(e, item.id, item.path)}
              className="block px-3 py-3 text-base font-medium text-[#112416] hover:bg-[#FAF8F2] hover:text-[#0B3B1B] rounded-lg transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
};
