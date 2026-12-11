import { useEffect, useState, useCallback } from 'react';
import { MotionConfig } from 'motion/react';
import { Language } from './config/siteConfig';
import { TRANSLATIONS } from './i18n/translations';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ProductsSection } from './components/ProductsSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';
import { FarmersCornerSection } from './components/FarmersCornerSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { LegalModal } from './components/LegalModal';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

const PATH_TO_SECTION: Record<string, string> = {
  '/': 'home',
  '/about': 'about',
  '/products': 'products',
  '/why-choose-us': 'why-choose-us',
  '/farmers-corner': 'farmers-corner',
  '/contact': 'contact',
};

export default function App() {
  const [language, setLanguage] = useState<Language>('en');
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(null);

  const t = TRANSLATIONS[language];

  const syncDocumentSeo = useCallback(
    (lang: Language, activeSectionId?: string) => {
      const currentT = TRANSLATIONS[lang];
      const sectionTitleMap: Record<string, string> = {
        about:
          lang === 'ur'
            ? `ہمارے بارے میں | ${currentT.seo.title}`
            : `About Us | ${currentT.seo.title}`,
        products:
          lang === 'ur'
            ? `مصنوعات | ${currentT.seo.title}`
            : `Our Products | ${currentT.seo.title}`,
        'why-choose-us':
          lang === 'ur'
            ? `ہمیں کیوں چنیں | ${currentT.seo.title}`
            : `Why Choose Us | ${currentT.seo.title}`,
        'farmers-corner':
          lang === 'ur'
            ? `کسان کارنر | ${currentT.seo.title}`
            : `Farmers Corner | ${currentT.seo.title}`,
        contact:
          lang === 'ur'
            ? `رابطہ کریں | ${currentT.seo.title}`
            : `Contact Us | ${currentT.seo.title}`,
      };

      document.title =
        (activeSectionId && sectionTitleMap[activeSectionId]) ||
        currentT.seo.title;

      document.documentElement.lang = lang;
      document.documentElement.dir = lang === 'ur' ? 'rtl' : 'ltr';

      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute('content', currentT.seo.description);
      }

      const canonical = document.getElementById('canonical-link');
      if (canonical && typeof window !== 'undefined') {
        canonical.setAttribute(
          'href',
          `${window.location.origin}${window.location.pathname}`
        );
      }
    },
    []
  );

  useEffect(() => {
    syncDocumentSeo(language);
  }, [language, syncDocumentSeo]);

  const handleNavigate = useCallback(
    (sectionId: string, path: string) => {
      setLegalModal(null);
      if (typeof window !== 'undefined') {
        if (window.location.pathname !== path) {
          window.history.pushState({ sectionId }, '', path);
        }
        syncDocumentSeo(language, sectionId);
        const target = document.getElementById(sectionId);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    },
    [language, syncDocumentSeo]
  );

  const handleOpenLegal = useCallback(
    (type: 'privacy' | 'terms') => {
      setLegalModal(type);
      const path = type === 'privacy' ? '/privacy-policy' : '/terms-and-conditions';
      if (typeof window !== 'undefined' && window.location.pathname !== path) {
        window.history.pushState({ legal: type }, '', path);
      }
    },
    []
  );

  const handleCloseLegal = useCallback(() => {
    setLegalModal(null);
    if (typeof window !== 'undefined') {
      window.history.pushState({}, '', '/');
      syncDocumentSeo(language);
    }
  }, [language, syncDocumentSeo]);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const applyPath = (pathname: string) => {
      if (pathname === '/privacy-policy') {
        setLegalModal('privacy');
        return;
      }
      if (pathname === '/terms-and-conditions') {
        setLegalModal('terms');
        return;
      }
      setLegalModal(null);
      const sectionId = PATH_TO_SECTION[pathname];
      if (sectionId && sectionId !== 'home') {
        const target = document.getElementById(sectionId);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        syncDocumentSeo(language, sectionId);
      }
    };

    applyPath(window.location.pathname);

    const onPopState = () => applyPath(window.location.pathname);
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [language, syncDocumentSeo]);

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === 'en' ? 'ur' : 'en'));
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#FAF8F2] text-[#112416]">
        <Navbar
          language={language}
          onToggleLanguage={toggleLanguage}
          t={t.nav}
          onNavigate={handleNavigate}
        />

        <main className="flex-1">
          <HeroSection
            language={language}
            t={t.hero}
            onNavigate={handleNavigate}
          />
          <AboutSection language={language} t={t.about} />
          <ProductsSection language={language} t={t.products} />
          <WhyChooseUsSection t={t.whyChooseUs} />
          <FarmersCornerSection language={language} t={t.farmersCorner} />
          <ContactSection language={language} t={t.contact} />
        </main>

        <Footer
          language={language}
          t={t.footer}
          nav={t.nav}
          onNavigate={handleNavigate}
          onOpenLegal={handleOpenLegal}
        />

        <FloatingWhatsApp language={language} t={t.floatingWhatsapp} />

        <LegalModal
          type={legalModal}
          t={t.legal}
          onClose={handleCloseLegal}
        />
      </div>
    </MotionConfig>
  );
}
