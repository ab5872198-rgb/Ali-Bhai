import { LocalizedText } from './products';

export interface FarmersCornerTopic {
  id: string;
  code: string;
  category: LocalizedText;
  title: LocalizedText;
  summary: LocalizedText;
  keyPoints: LocalizedText[];
}

export const FARMERS_CORNER_TOPICS: FarmersCornerTopic[] = [
  {
    id: 'general-crop-care',
    code: '01',
    category: {
      en: 'General Crop Care',
      ur: 'فصلوں کی عمومی دیکھ بھال',
    },
    title: {
      en: 'Field Observation & Early Detection',
      ur: 'کھیت کا معائنہ اور بروقت تشخیص',
    },
    summary: {
      en: 'Walk fields regularly at early morning hours to inspect leaf color, stem strength, moisture levels, and early signs of pest or nutrient stress.',
      ur: 'صبح کے اوقات میں باقاعدگی سے کھیت کا معائنہ کریں تاکہ پتوں کی رنگت، تنے کی مضبوطی، نمی اور کیڑوں یا غذائی کمی کی ابتدائی علامات کا بروقت پتہ چل سکے۔',
    },
    keyPoints: [
      {
        en: 'Inspect both upper and lower leaf surfaces across multiple spots in the field.',
        ur: 'کھیت کے مختلف حصوں میں پتوں کی اوپری اور نچلی سطح دونوں کا بغور جائزہ لیں۔',
      },
      {
        en: 'Keep field boundaries clean to reduce shelter for unwanted weeds and pests.',
        ur: 'کھیت کے کناروں کو صاف رکھیں تاکہ جڑی بوٹیوں اور کیڑوں کی پناہ گاہیں کم ہوں۔',
      },
      {
        en: 'Maintain proper drainage channels so standing water does not stress roots.',
        ur: 'پانی کی نکاسی کا مناسب نظام برقرار رکھیں تاکہ کھڑا پانی جڑوں کو متاثر نہ کرے۔',
      },
    ],
  },
  {
    id: 'seasonal-farming-tips',
    code: '02',
    category: {
      en: 'Seasonal Farming Tips',
      ur: 'موسمی کاشتکاری کے مشورے',
    },
    title: {
      en: 'Preparing for Kharif & Rabi Cycles',
      ur: 'خریف اور ربیع کے موسموں کی تیاری',
    },
    summary: {
      en: 'Timely land preparation, quality seed selection, and moisture conservation help crops establish strong roots before seasonal temperature shifts.',
      ur: 'بروقت زمین کی تیاری، معیاری بیج کا انتخاب اور نمی کا تحفظ موسمی تبدیلیوں سے پہلے فصلوں کی مضبوط جڑیں جمانے میں مدد دیتا ہے۔',
    },
    keyPoints: [
      {
        en: 'Level soil properly before sowing to promote uniform irrigation and emergence.',
        ur: 'بوائی سے قبل زمین کو ہموار کریں تاکہ آبپاشی اور اگاو یکساں ہو سکے۔',
      },
      {
        en: 'Align sowing dates with regional seasonal windows for optimal crop establishment.',
        ur: 'فصل کے بہتر آغاز کے لیے بوائی کا وقت علاقائی موسمی شیڈول کے مطابق رکھیں۔',
      },
      {
        en: 'Plan irrigation schedules around crop growth stages and local weather forecasts.',
        ur: 'آبپاشی کا شیڈول فصل کے مراحل اور مقامی موسمی صورتحال کے مطابق ترتیب دیں۔',
      },
    ],
  },
  {
    id: 'responsible-pesticide-use',
    code: '03',
    category: {
      en: 'Responsible Pesticide Use',
      ur: 'ادویات کا ذمہ دارانہ استعمال',
    },
    title: {
      en: 'Safety, Storage & Label Compliance',
      ur: 'حفاظت، ذخیرہ اندوزی اور ہدایات کی پابندی',
    },
    summary: {
      en: 'Responsible handling protects farmer health, beneficial insects, soil life, and surrounding communities.',
      ur: 'زرعی ادویات کا ذمہ دارانہ استعمال کسان کی صحت، مفید کیڑوں، زمین کی حیات اور گردونواح کے تحفظ کے لیے نہایت ضروری ہے۔',
    },
    keyPoints: [
      {
        en: 'Always read and follow the printed product label instructions before measuring or spraying.',
        ur: 'دوا ناپنے یا سپرے کرنے سے پہلے پیکٹ پر درج ہدایات کو ہمیشہ غور سے پڑھیں اور عمل کریں۔',
      },
      {
        en: 'Wear protective gloves, mask, and full clothing during mixing and application.',
        ur: 'دوا ملاتے اور سپرے کرتے وقت دستانے، ماسک اور مکمل حفاظتی لباس پہنیں۔',
      },
      {
        en: 'Avoid spraying during strong winds or peak midday heat, and store containers safely away from children and food.',
        ur: 'تیز ہوا یا شدید دوپہر کی گرمی میں سپرے سے گریز کریں اور ادویات کو بچوں اور خوراک سے دور محفوظ جگہ پر رکھیں۔',
      },
    ],
  },
  {
    id: 'fertilizer-use-awareness',
    code: '04',
    category: {
      en: 'Fertilizer Use Awareness',
      ur: 'کھادوں کے استعمال کی آگاہی',
    },
    title: {
      en: 'Balanced Nutrition & Soil Awareness',
      ur: 'متوازن غذائیت اور زمین کی آگاہی',
    },
    summary: {
      en: 'Understanding soil conditions before applying nutrients prevents waste and supports sustainable land productivity.',
      ur: 'کھادوں کے استعمال سے قبل زمین کی کیفیت کو سمجھنا وسائل کے ضیاع کو روکتا ہے اور زمین کی پائیدار پیداواری صلاحیت کو سہارا دیتا ہے۔',
    },
    keyPoints: [
      {
        en: 'Periodic soil testing helps determine which nutrients your land genuinely requires.',
        ur: 'زمین کا وقتاً فوقتاً تجزیہ کرانے سے معلوم ہوتا ہے کہ مٹی کو کن غذائی اجزاء کی اصل ضرورت ہے۔',
      },
      {
        en: 'Apply nutrients at recommended crop stages rather than all at once to improve uptake.',
        ur: 'بہتر افادیت کے لیے کھاد کو ایک ساتھ ڈالنے کے بجائے فصل کے تجویز کردہ مراحل پر استعمال کریں۔',
      },
      {
        en: 'Combine organic matter management with balanced mineral nutrition for long-term soil health.',
        ur: 'زمین کی طویل مدتی صحت کے لیے نامیاتی مادے کے ساتھ متوازن غذائی اجزاء کا خیال رکھیں۔',
      },
    ],
  },
];
