/**
 * EDITABLE PRODUCT CATALOG STRUCTURE
 * ----------------------------------
 * Add future product entries inside any category's `items` array.
 * Each ProductItem supports:
 *  - id: unique identifier
 *  - name: { en: string; ur: string }
 *  - description: { en: string; ur: string }
 *  - image?: string (local path under /src/assets/images/ or /assets/)
 *  - specifications?: Array<{ label: { en: string; ur: string }; value: { en: string; ur: string } }>
 *
 * NOTE: Currently left intentionally without invented product names,
 * chemical compositions, registration numbers, prices, or manufacturer details.
 */

export interface LocalizedText {
  en: string;
  ur: string;
}

export interface ProductSpecification {
  label: LocalizedText;
  value: LocalizedText;
}

export interface ProductItem {
  id: string;
  name: LocalizedText;
  description: LocalizedText;
  image?: string;
  specifications?: ProductSpecification[];
}

export interface ProductCategory {
  id: string;
  code: string;
  slug: string;
  title: LocalizedText;
  summary: LocalizedText;
  focusArea: LocalizedText;
  placeholderNotice: LocalizedText;
  image?: string;
  items: ProductItem[];
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: 'fertilizers',
    code: '01',
    slug: 'fertilizers',
    title: {
      en: 'Fertilizers',
      ur: 'کھادیں (فرٹیلائزرز)',
    },
    summary: {
      en: 'Nutrient support categories intended for soil fertility and balanced crop growth across seasonal stages.',
      ur: 'موسمی مراحل میں زمین کی زرخیزی اور فصل کی متوازن نشوونما کے لیے غذائی معاونت کی اقسام۔',
    },
    focusArea: {
      en: 'Soil Nutrition & Crop Vigor',
      ur: 'زمین کی غذائیت اور فصل کی قوت',
    },
    placeholderNotice: {
      en: 'Product information coming soon',
      ur: 'مصنوعات کی تفصیلات جلد دستیاب ہوں گی',
    },
    items: [],
  },
  {
    id: 'crop-protection',
    code: '02',
    slug: 'crop-protection',
    title: {
      en: 'Crop Protection',
      ur: 'فصلوں کا تحفظ',
    },
    summary: {
      en: 'Dedicated crop protection categories focused on safeguarding field health and supporting steady crop development.',
      ur: 'کھیت کی صحت کے تحفظ اور فصل کی مستحکم نشوونما میں معاونت کے لیے مخصوص اقسام۔',
    },
    focusArea: {
      en: 'Field Health & Protection',
      ur: 'کھیت کی صحت اور حفاظت',
    },
    placeholderNotice: {
      en: 'Product information coming soon',
      ur: 'مصنوعات کی تفصیلات جلد دستیاب ہوں گی',
    },
    items: [],
  },
  {
    id: 'insecticides',
    code: '03',
    slug: 'insecticides',
    title: {
      en: 'Insecticides',
      ur: 'کیڑے مار ادویات (انسیکٹیسائیڈز)',
    },
    summary: {
      en: 'Targeted pest-management categories designed to help protect crops against damaging agricultural insects.',
      ur: 'نقصان دہ زرعی کیڑوں سے فصلوں کے بچاؤ میں مدد کے لیے مخصوص کیڑے مار ادویات کے زمرے۔',
    },
    focusArea: {
      en: 'Pest Control Awareness',
      ur: 'کیڑوں سے بچاؤ کی آگاہی',
    },
    placeholderNotice: {
      en: 'Product information coming soon',
      ur: 'مصنوعات کی تفصیلات جلد دستیاب ہوں گی',
    },
    items: [],
  },
  {
    id: 'herbicides',
    code: '04',
    slug: 'herbicides',
    title: {
      en: 'Herbicides',
      ur: 'جڑی بوٹی مار ادویات (ہربیسائیڈز)',
    },
    summary: {
      en: 'Weed-management categories aimed at reducing field competition so crops receive essential water and nutrients.',
      ur: 'کھیت میں جڑی بوٹیوں کے تدارک کے لیے زمرے تاکہ فصلوں کو پانی اور غذائیت بہتر طور پر مل سکے۔',
    },
    focusArea: {
      en: 'Weed Management Support',
      ur: 'جڑی بوٹیوں کا مؤثر تدارک',
    },
    placeholderNotice: {
      en: 'Product information coming soon',
      ur: 'مصنوعات کی تفصیلات جلد دستیاب ہوں گی',
    },
    items: [],
  },
  {
    id: 'fungicides',
    code: '05',
    slug: 'fungicides',
    title: {
      en: 'Fungicides',
      ur: 'پھپھوندی کش ادویات (فنجیسائیڈز)',
    },
    summary: {
      en: 'Crop disease awareness and fungal protection categories supporting healthier foliage and grain development.',
      ur: 'فصلوں کی بیماریوں سے آگاہی اور پھپھوندی سے بچاؤ کے لیے زمرے جو صحت مند پتوں اور دانے کی نشوونما میں معاون ہیں۔',
    },
    focusArea: {
      en: 'Disease Prevention Support',
      ur: 'بیماریوں سے بچاؤ میں معاونت',
    },
    placeholderNotice: {
      en: 'Product information coming soon',
      ur: 'مصنوعات کی تفصیلات جلد دستیاب ہوں گی',
    },
    items: [],
  },
  {
    id: 'agricultural-solutions',
    code: '06',
    slug: 'agricultural-solutions',
    title: {
      en: 'Agricultural Solutions',
      ur: 'زرعی حل اور معاونت',
    },
    summary: {
      en: 'General agricultural input categories and farmer guidance offerings to support practical day-to-day farming needs.',
      ur: 'روزمرہ کاشتکاری کی عملی ضروریات میں معاونت کے لیے عمومی زرعی حل اور کسان رہنمائی کے زمرے۔',
    },
    focusArea: {
      en: 'Practical Farmer Support',
      ur: 'کسانوں کی عملی معاونت',
    },
    placeholderNotice: {
      en: 'Product information coming soon',
      ur: 'مصنوعات کی تفصیلات جلد دستیاب ہوں گی',
    },
    items: [],
  },
];
