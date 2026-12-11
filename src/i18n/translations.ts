import { Language } from '../config/siteConfig';

export interface TranslationSchema {
  seo: {
    title: string;
    description: string;
  };
  nav: {
    home: string;
    about: string;
    products: string;
    whyChooseUs: string;
    farmersCorner: string;
    contact: string;
    switchLanguageLabel: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    kicker: string;
    headline: string;
    supportingText: string;
    primaryCta: string;
    secondaryCta: string;
    whatsappCta: string;
    locationLabel: string;
    ownerLabel: string;
    logoAlt: string;
  };
  about: {
    kicker: string;
    title: string;
    introParagraph: string;
    ownerTitle: string;
    ownerRole: string;
    missionTitle: string;
    missionText: string;
    visionTitle: string;
    visionText: string;
    valuesTitle: string;
    values: Array<{ title: string; description: string }>;
    commitmentTitle: string;
    commitmentText: string;
    imageAlt: string;
  };
  products: {
    kicker: string;
    title: string;
    subtitle: string;
    allCategories: string;
    statusLabel: string;
    viewDetails: string;
    inquireWhatsapp: string;
    specsTitle: string;
    specsPlaceholderNote: string;
    futureFields: Array<{ label: string; value: string }>;
    closeModal: string;
    maintainerHint: string;
  };
  whyChooseUs: {
    kicker: string;
    title: string;
    subtitle: string;
    pillars: Array<{
      number: string;
      title: string;
      description: string;
    }>;
    imageAlt: string;
  };
  farmersCorner: {
    kicker: string;
    title: string;
    subtitle: string;
    disclaimerTitle: string;
    disclaimerText: string;
    imageAlt: string;
  };
  contact: {
    kicker: string;
    title: string;
    subtitle: string;
    detailsTitle: string;
    companyLabel: string;
    ownerLabel: string;
    phoneLabel: string;
    whatsappLabel: string;
    addressLabel: string;
    callNowBtn: string;
    whatsappBtn: string;
    mapTitle: string;
    mapDescription: string;
    openMapBtn: string;
    mapEditableNote: string;
    formTitle: string;
    formSubtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneInputLabel: string;
    phonePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitBtn: string;
    validationError: string;
    staticSiteNotice: string;
    submittedTitle: string;
    submittedExplanation: string;
    sendViaWhatsappBtn: string;
    sendViaEmailBtn: string;
    resetFormBtn: string;
  };
  footer: {
    quickLinksTitle: string;
    contactTitle: string;
    legalTitle: string;
    privacyPolicy: string;
    termsConditions: string;
    copyright: string;
  };
  legal: {
    backToSite: string;
    privacyTitle: string;
    privacyUpdated: string;
    privacySections: Array<{ heading: string; body: string }>;
    termsTitle: string;
    termsUpdated: string;
    termsSections: Array<{ heading: string; body: string }>;
  };
  floatingWhatsapp: {
    label: string;
    ariaLabel: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationSchema> = {
  en: {
    seo: {
      title: 'PAK SUNRISE Agri Chemical – Healthy Crops | Prosperous Farmers',
      description:
        'PAK SUNRISE Agri Chemical supports farmers across Pakistan with crop care awareness and agricultural solutions for healthy crops and prosperous farming.',
    },
    nav: {
      home: 'Home',
      about: 'About Us',
      products: 'Products',
      whyChooseUs: 'Why Choose Us',
      farmersCorner: 'Farmers Corner',
      contact: 'Contact Us',
      switchLanguageLabel: 'اردو',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
    },
    hero: {
      kicker: 'PAK SUNRISE Agri Chemical · Pakistan',
      headline: 'Growing Better Crops, Building a Better Future.',
      supportingText:
        'Committed to supporting farmers across Pakistan with dependable agricultural guidance, crop care awareness, and practical solutions for healthy crop production.',
      primaryCta: 'Explore Our Products',
      secondaryCta: 'Contact Us',
      whatsappCta: 'WhatsApp Us',
      locationLabel: 'Adda Kacha Pakka, Main Depalpur Road, Pakistan',
      ownerLabel: 'Owner: Rao Aftab Mushtaq',
      logoAlt: 'Official logo of PAK SUNRISE Agri Chemical — Healthy Crops | Prosperous Farmers',
    },
    about: {
      kicker: 'About Our Company',
      title: 'Rooted in Service to Farmers and Healthy Crop Production',
      introParagraph:
        'PAK SUNRISE Agri Chemical is an agriculture-focused business committed to supporting farmers and promoting healthy crop production. Our vision is to contribute towards a prosperous agricultural future.',
      ownerTitle: 'Leadership & Ownership',
      ownerRole: 'Owner · PAK SUNRISE Agri Chemical',
      missionTitle: 'Our Mission',
      missionText:
        'To serve the farming community with integrity, accessible crop-care categories, and practical guidance that supports responsible agricultural development.',
      visionTitle: 'Our Vision',
      visionText:
        'To contribute towards a prosperous agricultural future where healthy crops and informed farming practices help growers thrive.',
      valuesTitle: 'Core Values',
      values: [
        {
          title: 'Farmer-First Commitment',
          description:
            'Every interaction is centered on listening to growers and addressing real field challenges respectfully.',
        },
        {
          title: 'Honest Business Conduct',
          description:
            'Transparent communication, clear product information, and dependable customer service without exaggerated claims.',
        },
        {
          title: 'Responsible Crop Care',
          description:
            'Promoting safe, label-compliant, and thoughtful use of agricultural inputs across every growing season.',
        },
      ],
      commitmentTitle: 'Commitment to Farmers',
      commitmentText:
        'We stand alongside local growers at Adda Kacha Pakka, Depalpur Road, and surrounding agricultural communities by prioritizing timely communication, crop care awareness, and straightforward support.',
      imageAlt: 'Healthy green irrigated crop rows thriving in fertile soil under morning sunlight',
    },
    products: {
      kicker: 'Product Categories',
      title: 'Our Agricultural Solutions',
      subtitle:
        'Browse our core agricultural categories below. Detailed product listings, specifications, and technical sheets are being finalized and will be published soon.',
      allCategories: 'All Categories',
      statusLabel: 'Catalog Update Pending',
      viewDetails: 'Category Overview',
      inquireWhatsapp: 'Inquire on WhatsApp',
      specsTitle: 'Upcoming Specification Fields',
      specsPlaceholderNote:
        'Product information coming soon. Please contact us directly by phone or WhatsApp for current availability and inquiries.',
      futureFields: [
        { label: 'Product Name', value: 'To be updated' },
        { label: 'Pack Size / Volume', value: 'To be updated' },
        { label: 'Application Category', value: 'To be updated' },
        { label: 'Usage Guidelines', value: 'To be updated' },
      ],
      closeModal: 'Close overview',
      maintainerHint:
        'Structured catalog ready for product images, descriptions, and specifications.',
    },
    whyChooseUs: {
      kicker: 'Why Choose Us',
      title: 'A Dependable Partner for Agricultural Growth',
      subtitle:
        'Built on clear communication, practical field awareness, and a genuine dedication to the farming community.',
      pillars: [
        {
          number: '01',
          title: 'Agriculture-Focused Business',
          description:
            'Dedicated exclusively to agricultural inputs and crop-care categories tailored to the seasonal realities of local farming.',
        },
        {
          number: '02',
          title: 'Commitment to Farmers',
          description:
            'Guided by the principle of healthy crops and prosperous farmers, we prioritize long-term relationships with growers.',
        },
        {
          number: '03',
          title: 'Responsive Customer Support',
          description:
            'Direct access by phone, WhatsApp, and in-person visits at our Main Depalpur Road office for timely inquiries.',
        },
        {
          number: '04',
          title: 'Crop Care Awareness',
          description:
            'Encouraging careful field observation, seasonal planning, and responsible handling of agricultural chemicals.',
        },
        {
          number: '05',
          title: 'Agricultural Development',
          description:
            'Focused on supporting steady, sustainable improvements in everyday farm management and crop protection.',
        },
        {
          number: '06',
          title: 'Professional Business Approach',
          description:
            'Clear representation, honest information, and ethical practices without unverified claims or hidden terms.',
        },
      ],
      imageAlt: 'Young green crop seedlings growing in neat rows in rich soil at sunrise',
    },
    farmersCorner: {
      kicker: 'Farmers Corner',
      title: 'Crop Care & Responsible Farming Awareness',
      subtitle:
        'Practical educational reminders on field observation, seasonal preparation, fertilizer awareness, and safe pesticide handling.',
      disclaimerTitle: 'Educational Notice vs. Professional Advice',
      disclaimerText:
        'The articles in Farmers Corner provide general agricultural awareness and educational reminders only. They do not constitute a field-specific agronomic prescription or professional diagnosis. Always read printed product labels carefully and consult qualified local agricultural extension officers or agronomists regarding specific crop conditions, dosages, and treatments.',
      imageAlt: 'Farmer carefully inspecting healthy green crops in a sunlit morning field',
    },
    contact: {
      kicker: 'Contact Us',
      title: 'Connect with PAK SUNRISE Agri Chemical',
      subtitle:
        'Reach out directly by phone, WhatsApp, or visit our office on Main Depalpur Road for inquiries and product availability.',
      detailsTitle: 'Official Business Details',
      companyLabel: 'Company',
      ownerLabel: 'Owner',
      phoneLabel: 'Phone',
      whatsappLabel: 'WhatsApp',
      addressLabel: 'Address',
      callNowBtn: 'Call 03014943478',
      whatsappBtn: 'Message on WhatsApp',
      mapTitle: 'Location & Directions',
      mapDescription:
        'Located on Main Depalpur Road, Plot No. 1, Street No. 3, Adda Kacha Pakka, Near Masjid, Pakistan. Map search is based on the street address and can be refined in site configuration.',
      openMapBtn: 'Open in Google Maps',
      mapEditableNote:
        'Address-based map view (no assumed GPS pin). Exact coordinates can be updated anytime in site configuration.',
      formTitle: 'Send an Inquiry',
      formSubtitle:
        'Fill in your details below to prepare your message for PAK SUNRISE Agri Chemical.',
      nameLabel: 'Full Name',
      namePlaceholder: 'Enter your name',
      phoneInputLabel: 'Phone Number',
      phonePlaceholder: 'e.g. 03001234567',
      emailLabel: 'Email Address',
      emailPlaceholder: 'you@example.com (optional)',
      messageLabel: 'Message',
      messagePlaceholder: 'Write your question or inquiry about crops or product categories...',
      submitBtn: 'Prepare & Send Inquiry',
      validationError:
        'Please enter your name, a valid phone number, and your message before continuing.',
      staticSiteNotice:
        'Note: This lightweight static website does not store form submissions in a database. Submitting prepares your inquiry to send directly via WhatsApp or your email app.',
      submittedTitle: 'Your Inquiry Is Ready to Send',
      submittedExplanation:
        'Because this website runs as a fast, zero-cost static site without a backend server, your message is not stored automatically. Choose WhatsApp below for an immediate direct reply from PAK SUNRISE Agri Chemical, or connect a form backend service later to receive automated emails.',
      sendViaWhatsappBtn: 'Send Inquiry on WhatsApp',
      sendViaEmailBtn: 'Open in Email App',
      resetFormBtn: 'Edit Message',
    },
    footer: {
      quickLinksTitle: 'Quick Links',
      contactTitle: 'Contact Information',
      legalTitle: 'Policies',
      privacyPolicy: 'Privacy Policy',
      termsConditions: 'Terms and Conditions',
      copyright: '© 2026 PAK SUNRISE Agri Chemical. All rights reserved.',
    },
    legal: {
      backToSite: 'Back to Website',
      privacyTitle: 'Privacy Policy',
      privacyUpdated: 'PAK SUNRISE Agri Chemical · Official Website Policy',
      privacySections: [
        {
          heading: '1. Overview',
          body: 'PAK SUNRISE Agri Chemical respects the privacy of farmers, visitors, and business partners who access this official website.',
        },
        {
          heading: '2. Information You Share',
          body: 'This static website does not require user accounts, login credentials, or server-side database storage. Any details you type into the Contact form (name, phone number, email address, and message) remain in your browser and are only sent if you choose to forward them via WhatsApp or your email application.',
        },
        {
          heading: '3. External Services',
          body: 'When you click external links such as WhatsApp, Google Maps, or phone calling links, your interaction is governed by the respective service provider’s terms and privacy practices.',
        },
        {
          heading: '4. Contact for Privacy Questions',
          body: 'For any questions regarding this policy, please contact Rao Aftab Mushtaq at 03014943478 or visit Main Depalpur Road, Plot No. 1, Street No. 3, Adda Kacha Pakka, Near Masjid, Pakistan.',
        },
      ],
      termsTitle: 'Terms and Conditions',
      termsUpdated: 'PAK SUNRISE Agri Chemical · Official Website Terms',
      termsSections: [
        {
          heading: '1. Informational Purpose',
          body: 'The content published on this website is intended for general business identification, product category introduction, and general agricultural awareness.',
        },
        {
          heading: '2. Educational Content Notice',
          body: 'Articles in the Farmers Corner section share general crop care and safety reminders and do not replace professional agronomic consultation or printed manufacturer instructions.',
        },
        {
          heading: '3. Product Information Availability',
          body: 'Product categories listed on this website are subject to availability and future catalog updates. Please contact PAK SUNRISE Agri Chemical directly to confirm current product details.',
        },
        {
          heading: '4. Intellectual Property',
          body: 'The PAK SUNRISE Agri Chemical name, slogan ("Healthy Crops | Prosperous Farmers"), and official company logo belong to PAK SUNRISE Agri Chemical and may not be misused or misrepresented.',
        },
      ],
    },
    floatingWhatsapp: {
      label: 'WhatsApp',
      ariaLabel: 'Chat with PAK SUNRISE Agri Chemical on WhatsApp',
    },
  },
  ur: {
    seo: {
      title: 'پاک سن رائز ایگری کیمیکل – صحت مند فصلیں | خوشحال کسان',
      description:
        'پاک سن رائز ایگری کیمیکل پاکستان بھر کے کسانوں کو صحت مند فصلوں کی پیداوار اور زرعی آگاہی فراہم کرنے کے لیے کوشاں ہے۔',
    },
    nav: {
      home: 'ہوم',
      about: 'ہمارے بارے میں',
      products: 'مصنوعات',
      whyChooseUs: 'ہمیں کیوں چنیں',
      farmersCorner: 'کسان کارنر',
      contact: 'رابطہ کریں',
      switchLanguageLabel: 'English',
      openMenu: 'مینیو کھولیں',
      closeMenu: 'مینیو بند کریں',
    },
    hero: {
      kicker: 'پاک سن رائز ایگری کیمیکل · پاکستان',
      headline: 'بہتر فصلوں کی کاشت، بہتر مستقبل کی تعمیر۔',
      supportingText:
        'پاکستان بھر کے کسانوں کی مدد، زرعی ترقی اور صحت مند فصلوں کی پیداوار کے فروغ کے لیے قابلِ اعتماد رہنمائی اور عملی زرعی معاونت کے لیے پُرعزم۔',
      primaryCta: 'ہماری مصنوعات دیکھیں',
      secondaryCta: 'رابطہ کریں',
      whatsappCta: 'واٹس ایپ کریں',
      locationLabel: 'اڈا کچا پکا، مین دیپالپور روڈ، پاکستان',
      ownerLabel: 'مالک: راؤ آفتاب مشتاق',
      logoAlt: 'پاک سن رائز ایگری کیمیکل کا آفیشل لوگو — صحت مند فصلیں | خوشحال کسان',
    },
    about: {
      kicker: 'ہمارا تعارف',
      title: 'کسانوں کی خدمت اور صحت مند فصلوں کی پیداوار کے لیے پُرعزم',
      introParagraph:
        'پاک سن رائز ایگری کیمیکل ایک زراعت پر مرکوز کاروبار ہے جو کسانوں کی مدد اور صحت مند فصلوں کی پیداوار کو فروغ دینے کے لیے پُرعزم ہے۔ ہمارا وژن ایک خوشحال زرعی مستقبل کی تعمیر میں کردار ادا کرنا ہے۔',
      ownerTitle: 'قیادت اور ملکیت',
      ownerRole: 'مالک · پاک سن رائز ایگری کیمیکل',
      missionTitle: 'ہمارا مشن',
      missionText:
        'دیانتداری، قابلِ رسائی زرعی مصنوعات کے زمروں اور ذمہ دارانہ زرعی ترقی میں معاون عملی رہنمائی کے ساتھ کسان برادری کی خدمت کرنا۔',
      visionTitle: 'ہمارا وژن',
      visionText:
        'ایک ایسے خوشحال زرعی مستقبل میں اپنا حصہ ڈالنا جہاں صحت مند فصلیں اور باخبر کاشتکاری کسانوں کی ترقی کا سبب بنیں۔',
      valuesTitle: 'بنیادی اقدار',
      values: [
        {
          title: 'کسان کو اولین ترجیح',
          description:
            'ہمارا ہر رابطہ کاشتکاروں کی بات سننے اور کھیت کے عملی مسائل کو احترام کے ساتھ سمجھنے پر مبنی ہے۔',
        },
        {
          title: 'دیانتدارانہ کاروباری رویہ',
          description:
            'بغیر کسی مبالغہ آرائی کے شفاف معلومات، واضح رہنمائی اور قابلِ اعتماد کسٹمر سپورٹ۔',
        },
        {
          title: 'فصلوں کی ذمہ دارانہ دیکھ بھال',
          description:
            'ہر موسم میں محفوظ، لیبل کی ہدایات کے مطابق اور سوچ سمجھ کر زرعی مداخل کے استعمال کا فروغ۔',
        },
      ],
      commitmentTitle: 'کسانوں کے ساتھ ہمارا عزم',
      commitmentText:
        'ہم اڈا کچا پکا، مین دیپالپور روڈ اور گردونواح کی کاشتکار برادری کے شانہ بشانہ کھڑے ہیں اور بروقت رابطے، فصلوں کی نگہداشت کی آگاہی اور سادہ و واضح معاونت کو ترجیح دیتے ہیں۔',
      imageAlt: 'صبح کی روشنی میں زرخیز زمین پر لہلہاتی صحت مند سبز فصلوں کی قطاریں',
    },
    products: {
      kicker: 'مصنوعات کے زمرے',
      title: 'ہمارے زرعی حل',
      subtitle:
        'ذیل میں ہماری بنیادی زرعی مصنوعات کے زمرے ملاحظہ کریں۔ مصنوعات کی مکمل تفصیلات اور تکنیکی معلومات جلد شامل کر دی جائیں گی۔',
      allCategories: 'تمام زمرے',
      statusLabel: 'تفصیلات جلد آ رہی ہیں',
      viewDetails: 'زمرے کی تفصیل',
      inquireWhatsapp: 'واٹس ایپ پر معلومات لیں',
      specsTitle: 'آنے والی تفصیلات کے خانے',
      specsPlaceholderNote:
        'مصنوعات کی تفصیلات جلد دستیاب ہوں گی۔ موجودہ دستیابی اور معلومات کے لیے براہِ راست فون یا واٹس ایپ پر رابطہ کریں۔',
      futureFields: [
        { label: 'پروڈکٹ کا نام', value: 'جلد اپ ڈیٹ ہوگا' },
        { label: 'پیک سائز / مقدار', value: 'جلد اپ ڈیٹ ہوگا' },
        { label: 'استعمال کا زمرہ', value: 'جلد اپ ڈیٹ ہوگا' },
        { label: 'طریقہ استعمال', value: 'جلد اپ ڈیٹ ہوگا' },
      ],
      closeModal: 'بند کریں',
      maintainerHint:
        'مستقبل میں مصنوعات کی تصاویر، تفصیلات اور خصوصیات آسانی سے شامل کرنے کے لیے منظم ڈھانچہ۔',
    },
    whyChooseUs: {
      kicker: 'ہمیں کیوں منتخب کریں',
      title: 'زرعی ترقی کے لیے ایک قابلِ اعتماد ساتھی',
      subtitle:
        'واضح رابطے، کھیت کی عملی آگاہی اور کسان برادری کے لیے سچے جذبے پر مبنی کاروبار۔',
      pillars: [
        {
          number: '01',
          title: 'زراعت پر مرکوز کاروبار',
          description:
            'مقامی کاشتکاری کی موسمی ضروریات کے مطابق خالصتاً زرعی مداخل اور فصلوں کی دیکھ بھال کے زمروں کے لیے وقف۔',
        },
        {
          number: '02',
          title: 'کسانوں کے ساتھ وابستگی',
          description:
            'صحت مند فصلوں اور خوشحال کسانوں کے اصول کے تحت ہم کاشتکاروں کے ساتھ طویل مدتی تعلقات کو اہمیت دیتے ہیں۔',
        },
        {
          number: '03',
          title: 'فوری کسٹمر سپورٹ',
          description:
            'فون، واٹس ایپ اور مین دیپالپور روڈ آفس پر براہِ راست رسائی تاکہ بروقت رہنمائی مل سکے۔',
        },
        {
          number: '04',
          title: 'فصلوں کی دیکھ بھال کی آگاہی',
          description:
            'کھیت کے باقاعدہ معائنے، موسمی تیاری اور زرعی ادویات کے محفوظ استعمال کی حوصلہ افزائی۔',
        },
        {
          number: '05',
          title: 'زرعی ترقی میں کردار',
          description:
            'روزمرہ کھیتی باڑی کے انتظام اور فصلوں کے تحفظ میں پائیدار بہتری کی حمایت۔',
        },
        {
          number: '06',
          title: 'پیشہ ورانہ کاروباری انداز',
          description:
            'بغیر کسی غیر مصدقہ دعوے کے دیانتدارانہ معلومات، شفافیت اور باوقار کاروباری اصول۔',
        },
      ],
      imageAlt: 'طلوع آفتاب کے وقت زرخیز زمین میں اگتے ہوئے صحت مند سبز پودے',
    },
    farmersCorner: {
      kicker: 'کسان کارنر',
      title: 'فصلوں کی نگہداشت اور ذمہ دارانہ کاشتکاری کی آگاہی',
      subtitle:
        'کھیت کے معائنے، موسمی تیاری، کھادوں کے شعور اور زرعی ادویات کے محفوظ استعمال سے متعلق مفید تعلیمی یاد دہانیاں۔',
      disclaimerTitle: 'عمومی تعلیمی معلومات بمقابلہ پیشہ ورانہ زرعی مشورہ',
      disclaimerText:
        'کسان کارنر میں شامل معلومات صرف عمومی زرعی آگاہی اور تعلیمی رہنمائی کے لیے ہیں۔ یہ کسی مخصوص کھیت کے لیے پیشہ ورانہ تشخیص یا دوائی کے نسخے کا متبادل نہیں ہیں۔ کسی بھی دوا یا کھاد کے استعمال سے قبل پیکٹ پر درج ہدایات غور سے پڑھیں اور مخصوص فصل کی صورتحال کے لیے مقامی زرعی ماہرین یا محکمہ زراعت کے افسران سے مشورہ کریں۔',
      imageAlt: 'صبح کے وقت کھیت میں صحت مند سبز فصلوں کا معائنہ کرتا ہوا پاکستانی کسان',
    },
    contact: {
      kicker: 'رابطہ کریں',
      title: 'پاک سن رائز ایگری کیمیکل سے رابطہ',
      subtitle:
        'معلومات اور مصنوعات کی دستیابی جاننے کے لیے فون، واٹس ایپ کے ذریعے رابطہ کریں یا مین دیپالپور روڈ پر ہمارے دفتر تشریف لائیں۔',
      detailsTitle: 'کاروبار کی مستند معلومات',
      companyLabel: 'کمپنی',
      ownerLabel: 'مالک',
      phoneLabel: 'فون',
      whatsappLabel: 'واٹس ایپ',
      addressLabel: 'پتہ',
      callNowBtn: 'کال کریں 03014943478',
      whatsappBtn: 'واٹس ایپ پر پیغام بھیجیں',
      mapTitle: 'مقام اور راستہ',
      mapDescription:
        'مین دیپالپور روڈ، پلاٹ نمبر 1، گلی نمبر 3، اڈا کچا پکا، نزدیک مسجد، پاکستان۔ نقشے کی تلاش درج شدہ پتے پر مبنی ہے جسے ترتیب میں تبدیل کیا جا سکتا ہے۔',
      openMapBtn: 'گوگل میپس میں کھولیں',
      mapEditableNote:
        'پتے پر مبنی نقشہ (کوئی فرضی جی پی ایس پن شامل نہیں)۔ درست مقام کو کسی بھی وقت اپ ڈیٹ کیا جا سکتا ہے۔',
      formTitle: 'اپنا پیغام بھیجیں',
      formSubtitle:
        'پاک سن رائز ایگری کیمیکل کو پیغام بھیجنے کے لیے ذیل میں اپنی تفصیلات درج کریں۔',
      nameLabel: 'مکمل نام',
      namePlaceholder: 'اپنا نام درج کریں',
      phoneInputLabel: 'فون نمبر',
      phonePlaceholder: 'مثلاً 03001234567',
      emailLabel: 'ای میل ایڈریس',
      emailPlaceholder: 'you@example.com (اختیاری)',
      messageLabel: 'پیغام',
      messagePlaceholder: 'فصلوں یا مصنوعات کے زمروں کے بارے میں اپنا سوال لکھیں...',
      submitBtn: 'پیغام تیار کریں اور بھیجیں',
      validationError:
        'براہ کرم آگے بڑھنے سے پہلے اپنا نام، درست فون نمبر اور پیغام درج کریں۔',
      staticSiteNotice:
        'نوٹ: یہ ہلکی پھلکی اسٹیٹک ویب سائٹ ڈیٹا بیس میں معلومات محفوظ نہیں کرتی۔ فارم جمع کرانے پر آپ کا پیغام براہِ راست واٹس ایپ یا ای میل کے ذریعے بھیجنے کے لیے تیار ہو جائے گا۔',
      submittedTitle: 'آپ کا پیغام بھیجنے کے لیے تیار ہے',
      submittedExplanation:
        'چونکہ یہ ویب سائٹ بغیر کسی بیک اینڈ سرور کے ایک مفت اسٹیٹک ویب سائٹ کے طور پر چلتی ہے، اس لیے آپ کا پیغام خودکار طور پر محفوظ نہیں ہوتا۔ فوری جواب کے لیے نیچے واٹس ایپ بٹن منتخب کریں۔ خودکار ای میل وصولی کے لیے بعد میں فارم بیک اینڈ سروس منسلک کی جا سکتی ہے۔',
      sendViaWhatsappBtn: 'واٹس ایپ پر پیغام بھیجیں',
      sendViaEmailBtn: 'ای میل ایپ میں کھولیں',
      resetFormBtn: 'پیغام میں ترمیم کریں',
    },
    footer: {
      quickLinksTitle: 'فوری روابط',
      contactTitle: 'رابطے کی معلومات',
      legalTitle: 'پالیسیاں',
      privacyPolicy: 'پرائیویسی پالیسی',
      termsConditions: 'شرائط و ضوابط',
      copyright: '© 2026 پاک سن رائز ایگری کیمیکل۔ جملہ حقوق محفوظ ہیں۔',
    },
    legal: {
      backToSite: 'ویب سائٹ پر واپس جائیں',
      privacyTitle: 'پرائیویسی پالیسی',
      privacyUpdated: 'پاک سن رائز ایگری کیمیکل · آفیشل ویب سائٹ پالیسی',
      privacySections: [
        {
          heading: '1. عمومی جائزہ',
          body: 'پاک سن رائز ایگری کیمیکل اس ویب سائٹ پر آنے والے تمام کسانوں، صارفین اور کاروباری حضرات کی پرائیویسی کا احترام کرتا ہے۔',
        },
        {
          heading: '2. آپ کی فراہم کردہ معلومات',
          body: 'اس ویب سائٹ کے لیے کسی لاگ ان یا اکاؤنٹ کی ضرورت نہیں ہے اور نہ ہی کوئی سرور ڈیٹا بیس موجود ہے۔ رابطہ فارم میں درج کردہ تفصیلات صرف آپ کے براؤزر میں رہتی ہیں اور صرف اس وقت آگے جاتی ہیں جب آپ انہیں واٹس ایپ یا ای میل کے ذریعے بھیجنے کا انتخاب کرتے ہیں۔',
        },
        {
          heading: '3. بیرونی خدمات',
          body: 'واٹس ایپ، گوگل میپس یا فون کال کے لنکس استعمال کرنے پر متعلقہ سروس فراہم کنندہ کی پالیسیاں لاگو ہوتی ہیں۔',
        },
        {
          heading: '4. رابطہ',
          body: 'پرائیویسی سے متعلق کسی بھی سوال کے لیے راؤ آفتاب مشتاق سے 03014943478 پر رابطہ کریں یا مین دیپالپور روڈ، پلاٹ نمبر 1، گلی نمبر 3، اڈا کچا پکا، نزدیک مسجد، پاکستان تشریف لائیں۔',
        },
      ],
      termsTitle: 'شرائط و ضوابط',
      termsUpdated: 'پاک سن رائز ایگری کیمیکل · آفیشل ویب سائٹ شرائط',
      termsSections: [
        {
          heading: '1. معلوماتی مقصد',
          body: 'اس ویب سائٹ پر شائع شدہ مواد کاروباری تعارف، مصنوعات کے زمروں کی نشاندہی اور عمومی زرعی آگاہی کے لیے ہے۔',
        },
        {
          heading: '2. تعلیمی مواد کا نوٹ',
          body: 'کسان کارنر میں دی گئی معلومات عمومی آگاہی کے لیے ہیں اور یہ ماہرین زراعت کے مشورے یا پروڈکٹ لیبل کی ہدایات کا متبادل نہیں ہیں۔',
        },
        {
          heading: '3. مصنوعات کی دستیابی',
          body: 'ویب سائٹ پر درج مصنوعات کے زمرے مستقبل کی اپ ڈیٹس اور دستیابی سے مشروط ہیں۔ تازہ ترین معلومات کے لیے براہِ راست رابطہ کریں۔',
        },
        {
          heading: '4. کاپی رائٹ اور شناخت',
          body: 'پاک سن رائز ایگری کیمیکل کا نام، نعرہ اور آفیشل لوگو کمپنی کی ملکیت ہیں اور ان کا غلط استعمال ممنوع ہے۔',
        },
      ],
    },
    floatingWhatsapp: {
      label: 'واٹس ایپ',
      ariaLabel: 'پاک سن رائز ایگری کیمیکل سے واٹس ایپ پر بات کریں',
    },
  },
};
