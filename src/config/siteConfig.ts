export type Language = 'en' | 'ur';

export interface SiteConfig {
  companyName: string;
  companyNameUr: string;
  ownerName: string;
  ownerNameUr: string;
  slogan: string;
  sloganUr: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappDisplay: string;
  whatsappNumber: string;
  whatsappBaseUrl: string;
  defaultWhatsappMessage: string;
  address: string;
  addressUr: string;
  logoPath: string;
  images: {
    heroFarmland: string;
    aboutCrops: string;
    farmersField: string;
    soilNutrition: string;
  };
  /**
   * EDITABLE MAP LOCATION:
   * Update `mapSearchQuery` if you want to refine the Google Maps search string
   * or embed location without inventing GPS coordinates.
   */
  mapSearchQuery: string;
}

export const SITE_CONFIG: SiteConfig = {
  companyName: 'PAK SUNRISE Agri Chemical',
  companyNameUr: 'پاک سن رائز ایگری کیمیکل',
  ownerName: 'Rao Aftab Mushtaq',
  ownerNameUr: 'راؤ آفتاب مشتاق',
  slogan: 'Healthy Crops | Prosperous Farmers',
  sloganUr: 'صحت مند فصلیں | خوشحال کسان',
  phoneDisplay: '03014943478',
  phoneHref: 'tel:+923014943478',
  whatsappDisplay: '+923014943478',
  whatsappNumber: '923014943478',
  whatsappBaseUrl: 'https://wa.me/923014943478',
  defaultWhatsappMessage:
    'Assalam-o-Alaikum, I want information about PAK SUNRISE Agri Chemical products.',
  address:
    'Main Depalpur Road, Plot No. 1, Street No. 3, Adda Kacha Pakka, Near Masjid, Pakistan.',
  addressUr:
    'مین دیپالپور روڈ، پلاٹ نمبر 1، گلی نمبر 3، اڈا کچا پکا، نزدیک مسجد، پاکستان۔',
  logoPath: '/assets/aistudio/WhatsApp_Image_2026-12-02_at_5.34.43_PM_ddae152a.jpeg',
  images: {
    heroFarmland: '/src/assets/images/hero_sunrise_farmland_1796964361894.jpg',
    aboutCrops: '/src/assets/images/about_healthy_crops_1796964361917.jpg',
    farmersField: '/src/assets/images/farmers_corner_field_1796964362140.jpg',
    soilNutrition: '/src/assets/images/agri_soil_nutrition_1796964364621.jpg',
  },
  mapSearchQuery:
    'Main Depalpur Road, Adda Kacha Pakka, Pakistan',
};

export function getWhatsAppUrl(customMessage?: string): string {
  const message = customMessage || SITE_CONFIG.defaultWhatsappMessage;
  return `${SITE_CONFIG.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

export function getGoogleMapsSearchUrl(query = SITE_CONFIG.mapSearchQuery): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export function getGoogleMapsEmbedUrl(query = SITE_CONFIG.mapSearchQuery): string {
  return `https://maps.google.com/maps?q=${encodeURIComponent(query)}&t=&z=13&ie=UTF8&iwloc=&output=embed`;
}
