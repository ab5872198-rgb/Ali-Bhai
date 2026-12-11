import React, { useState } from 'react';
import {
  Sprout,
  Shield,
  Bug,
  Leaf,
  Droplets,
  Layers,
  MessageCircle,
  X,
  ArrowUpRight,
} from 'lucide-react';
import { Language, SITE_CONFIG, getWhatsAppUrl } from '../config/siteConfig';
import { PRODUCT_CATEGORIES, ProductCategory } from '../data/products';
import { TranslationSchema } from '../i18n/translations';

interface ProductsSectionProps {
  language: Language;
  t: TranslationSchema['products'];
}

const CATEGORY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  fertilizers: Sprout,
  'crop-protection': Shield,
  insecticides: Bug,
  herbicides: Leaf,
  fungicides: Droplets,
  'agricultural-solutions': Layers,
};

export const ProductsSection: React.FC<ProductsSectionProps> = ({
  language,
  t,
}) => {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | null>(
    null
  );

  const filteredCategories =
    activeFilter === 'all'
      ? PRODUCT_CATEGORIES
      : PRODUCT_CATEGORIES.filter((cat) => cat.id === activeFilter);

  const buildCategoryInquiryUrl = (categoryTitle: string) => {
    const msg =
      language === 'ur'
        ? `السلام علیکم، مجھے ${SITE_CONFIG.companyNameUr} کی مصنوعات کے زمرے "${categoryTitle}" کے بارے میں معلومات درکار ہیں۔`
        : `Assalam-o-Alaikum, I want information about ${SITE_CONFIG.companyName} (${categoryTitle} category).`;
    return getWhatsAppUrl(msg);
  };

  return (
    <section
      id="products"
      className="py-16 sm:py-24 bg-white border-b border-[#0B3B1B]/10"
      aria-labelledby="products-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl space-y-3">
          <p className="text-xs sm:text-sm font-semibold text-[#1E7A38]">
            {t.kicker}
          </p>
          <h2
            id="products-heading"
            className="font-display text-2xl sm:text-4xl font-bold text-[#0B3B1B] tracking-tight text-balance"
          >
            {t.title}
          </h2>
          <p className="text-base text-[#112416]/80 leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        {/* Interactive Filter Tabs */}
        <div
          className="mt-8 flex flex-wrap items-center gap-1.5 p-1.5 bg-[#FAF8F2] border border-[#0B3B1B]/10 rounded-xl w-fit max-w-full"
          role="tablist"
          aria-label="Product Category Filter"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeFilter === 'all'}
            onClick={() => setActiveFilter('all')}
            className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E7A38] ${
              activeFilter === 'all'
                ? 'bg-[#0B3B1B] text-white shadow-sm'
                : 'text-[#112416]/75 hover:text-[#0B3B1B] hover:bg-white/70'
            }`}
          >
            {t.allCategories}
          </button>

          {PRODUCT_CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={activeFilter === category.id}
              onClick={() => setActiveFilter(category.id)}
              className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E7A38] ${
                activeFilter === category.id
                  ? 'bg-[#0B3B1B] text-white shadow-sm'
                  : 'text-[#112416]/75 hover:text-[#0B3B1B] hover:bg-white/70'
              }`}
            >
              {category.title[language]}
            </button>
          ))}
        </div>

        {/* Category Cards Grid */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCategories.map((category) => {
            const IconComponent = CATEGORY_ICONS[category.id] || Sprout;
            const titleText = category.title[language];

            return (
              <article
                key={category.id}
                className="group bg-[#FAF8F2] hover:bg-white border border-[#0B3B1B]/12 hover:border-[#1E7A38]/40 rounded-2xl p-6 flex flex-col justify-between transition-colors duration-150"
              >
                <div className="space-y-4">
                  {/* Unboxed Metadata Line (Zero Pills) */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs font-medium text-[#112416]/60 tabular-nums">
                      <span>{category.code}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#1E7A38]">
                        {category.focusArea[language]}
                      </span>
                    </div>
                    <div className="w-10 h-10 rounded-xl bg-white border border-[#0B3B1B]/10 flex items-center justify-center text-[#0B3B1B] group-hover:bg-[#0B3B1B] group-hover:text-[#F4A900] transition-colors duration-150 shrink-0">
                      <IconComponent className="w-5 h-5" aria-hidden="true" />
                    </div>
                  </div>

                  <div>
                    <h3 className="font-display text-xl font-bold text-[#0B3B1B]">
                      {titleText}
                    </h3>
                    <p className="mt-2 text-sm text-[#112416]/80 leading-relaxed">
                      {category.summary[language]}
                    </p>
                  </div>

                  {/* Future Products or Honest Placeholder */}
                  {category.items.length > 0 ? (
                    <div className="pt-3 border-t border-[#0B3B1B]/10 space-y-2">
                      {category.items.map((item) => (
                        <div key={item.id} className="text-sm text-[#0B3B1B] font-medium">
                          {item.name[language]}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="pt-3 border-t border-[#0B3B1B]/10">
                      <p className="text-xs font-semibold text-[#9A6700]">
                        {category.placeholderNotice[language]}
                      </p>
                    </div>
                  )}
                </div>

                {/* Card Actions */}
                <div className="mt-6 pt-4 border-t border-[#0B3B1B]/10 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className="text-sm font-semibold text-[#0B3B1B] hover:text-[#1E7A38] inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E7A38]"
                  >
                    <span>{t.viewDetails}</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <a
                    href={buildCategoryInquiryUrl(titleText)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#1E7A38] hover:bg-[#0B3B1B] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E7A38]"
                  >
                    <MessageCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{t.inquireWhatsapp}</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-8 text-xs text-[#112416]/60">
          {t.maintainerHint}
        </p>
      </div>

      {/* Category Overview Modal */}
      {selectedCategory && (
        <div
          className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="category-modal-title"
          onClick={() => setSelectedCategory(null)}
        >
          <div
            className="bg-white border border-[#0B3B1B]/15 rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs font-medium text-[#1E7A38]">
                  {selectedCategory.code} · {selectedCategory.focusArea[language]}
                </p>
                <h3
                  id="category-modal-title"
                  className="font-display text-2xl font-bold text-[#0B3B1B]"
                >
                  {selectedCategory.title[language]}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCategory(null)}
                aria-label={t.closeModal}
                className="w-10 h-10 rounded-lg border border-[#0B3B1B]/15 flex items-center justify-center text-[#112416] hover:bg-[#FAF8F2] cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <p className="text-sm sm:text-base text-[#112416]/85 leading-relaxed">
              {selectedCategory.summary[language]}
            </p>

            <div className="bg-[#FAF8F2] border border-[#0B3B1B]/10 rounded-xl p-4 space-y-3">
              <p className="text-xs font-semibold text-[#9A6700]">
                {t.statusLabel}
              </p>
              <p className="text-sm text-[#112416]/80">
                {t.specsPlaceholderNote}
              </p>

              <div className="pt-2 border-t border-[#0B3B1B]/10 space-y-2">
                <p className="text-xs font-semibold text-[#0B3B1B]">
                  {t.specsTitle}
                </p>
                <dl className="grid grid-cols-2 gap-2 text-xs">
                  {t.futureFields.map((field) => (
                    <div
                      key={field.label}
                      className="bg-white border border-[#0B3B1B]/10 rounded-lg p-2.5"
                    >
                      <dt className="text-[#112416]/60">{field.label}</dt>
                      <dd className="font-medium text-[#0B3B1B] mt-0.5">
                        {field.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setSelectedCategory(null)}
                className="px-4 py-2.5 text-sm font-medium text-[#112416] hover:bg-[#FAF8F2] rounded-lg border border-[#0B3B1B]/15 cursor-pointer"
              >
                {t.closeModal}
              </button>
              <a
                href={buildCategoryInquiryUrl(selectedCategory.title[language])}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#1E7A38] hover:bg-[#0B3B1B] rounded-lg transition-colors"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{t.inquireWhatsapp}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
