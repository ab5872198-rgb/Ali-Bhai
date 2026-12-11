import React, { useState } from 'react';
import {
  Phone,
  MessageCircle,
  MapPin,
  ExternalLink,
  Mail,
  CheckCircle2,
  User,
  Building2,
} from 'lucide-react';
import {
  Language,
  SITE_CONFIG,
  getGoogleMapsEmbedUrl,
  getGoogleMapsSearchUrl,
  getWhatsAppUrl,
} from '../config/siteConfig';
import { TranslationSchema } from '../i18n/translations';

interface ContactSectionProps {
  language: Language;
  t: TranslationSchema['contact'];
}

interface FormState {
  name: string;
  phone: string;
  email: string;
  message: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  language,
  t,
}) => {
  const [form, setForm] = useState<FormState>({
    name: '',
    phone: '',
    email: '',
    message: '',
  });
  const [error, setError] = useState<string>('');
  const [submitted, setSubmitted] = useState<boolean>(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = form.name.trim();
    const trimmedPhone = form.phone.trim();
    const trimmedMessage = form.message.trim();

    if (!trimmedName || trimmedPhone.length < 7 || !trimmedMessage) {
      setError(t.validationError);
      return;
    }

    setError('');
    setSubmitted(true);
  };

  const formattedInquiryText =
    language === 'ur'
      ? `السلام علیکم،\nنام: ${form.name}\nفون: ${form.phone}${
          form.email ? `\nای میل: ${form.email}` : ''
        }\nپیغام: ${form.message}`
      : `Assalam-o-Alaikum,\nName: ${form.name}\nPhone: ${form.phone}${
          form.email ? `\nEmail: ${form.email}` : ''
        }\nMessage: ${form.message}`;

  const mailtoUrl = `mailto:?subject=${encodeURIComponent(
    `${SITE_CONFIG.companyName} Inquiry - ${form.name}`
  )}&body=${encodeURIComponent(formattedInquiryText)}`;

  return (
    <section
      id="contact"
      className="py-16 sm:py-24 bg-white"
      aria-labelledby="contact-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl space-y-3">
          <p className="text-xs sm:text-sm font-semibold text-[#1E7A38] tracking-wide">
            {t.kicker}
          </p>
          <h2
            id="contact-heading"
            className="font-display text-2xl sm:text-4xl font-bold text-[#0B3B1B] tracking-tight text-balance"
          >
            {t.title}
          </h2>
          <p className="text-base text-[#112416]/80 leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Official Business Info + Editable Map Section */}
          <div className="lg:col-span-6 space-y-6">
            <div className="bg-[#FAF8F2] border border-[#0B3B1B]/12 rounded-2xl p-6 sm:p-8 space-y-6">
              <h3 className="font-display text-xl font-bold text-[#0B3B1B]">
                {t.detailsTitle}
              </h3>

              <dl className="space-y-4 text-sm sm:text-base">
                <div className="flex items-start gap-3">
                  <Building2
                    className="w-5 h-5 text-[#1E7A38] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs text-[#112416]/60">{t.companyLabel}</dt>
                    <dd className="font-semibold text-[#0B3B1B]">
                      {language === 'ur'
                        ? SITE_CONFIG.companyNameUr
                        : SITE_CONFIG.companyName}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <User
                    className="w-5 h-5 text-[#1E7A38] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs text-[#112416]/60">{t.ownerLabel}</dt>
                    <dd className="font-semibold text-[#0B3B1B]">
                      {language === 'ur'
                        ? SITE_CONFIG.ownerNameUr
                        : SITE_CONFIG.ownerName}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone
                    className="w-5 h-5 text-[#1E7A38] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs text-[#112416]/60">{t.phoneLabel}</dt>
                    <dd className="font-semibold text-[#0B3B1B] tabular-nums" dir="ltr">
                      <a
                        href={SITE_CONFIG.phoneHref}
                        className="hover:text-[#1E7A38] transition-colors"
                      >
                        {SITE_CONFIG.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MessageCircle
                    className="w-5 h-5 text-[#1E7A38] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs text-[#112416]/60">{t.whatsappLabel}</dt>
                    <dd className="font-semibold text-[#0B3B1B] tabular-nums" dir="ltr">
                      <a
                        href={getWhatsAppUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#1E7A38] transition-colors"
                      >
                        {SITE_CONFIG.whatsappDisplay}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin
                    className="w-5 h-5 text-[#1E7A38] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs text-[#112416]/60">{t.addressLabel}</dt>
                    <dd className="font-medium text-[#112416]/90 leading-relaxed">
                      {language === 'ur' ? SITE_CONFIG.addressUr : SITE_CONFIG.address}
                    </dd>
                  </div>
                </div>
              </dl>

              {/* Click-to-Call & Direct WhatsApp Buttons */}
              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] text-sm font-bold text-white bg-[#0B3B1B] hover:bg-[#135228] rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{t.callNowBtn}</span>
                </a>

                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] text-sm font-bold text-white bg-[#1E7A38] hover:bg-[#17612C] rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{t.whatsappBtn}</span>
                </a>
              </div>
            </div>

            {/* Editable Google Maps Location Card */}
            <div className="bg-[#FAF8F2] border border-[#0B3B1B]/12 rounded-2xl p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="font-display text-lg font-bold text-[#0B3B1B]">
                  {t.mapTitle}
                </h3>
                <a
                  href={getGoogleMapsSearchUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#1E7A38] hover:text-[#0B3B1B]"
                >
                  <span>{t.openMapBtn}</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>

              <p className="text-xs sm:text-sm text-[#112416]/75 leading-relaxed">
                {t.mapDescription}
              </p>

              <div className="rounded-xl overflow-hidden border border-[#0B3B1B]/15 bg-white h-56">
                <iframe
                  title="PAK SUNRISE Agri Chemical Address Map"
                  src={getGoogleMapsEmbedUrl()}
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              <p className="text-xs text-[#112416]/60">{t.mapEditableNote}</p>
            </div>
          </div>

          {/* Contact Form Column */}
          <div className="lg:col-span-6 bg-[#FAF8F2] border border-[#0B3B1B]/12 rounded-2xl p-6 sm:p-8">
            <h3 className="font-display text-xl font-bold text-[#0B3B1B]">
              {t.formTitle}
            </h3>
            <p className="mt-1.5 text-sm text-[#112416]/75">
              {t.formSubtitle}
            </p>

            {!submitted ? (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-[#0B3B1B] mb-1.5"
                  >
                    {t.nameLabel} *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder={t.namePlaceholder}
                    className="w-full px-4 py-3 text-sm bg-white border border-[#0B3B1B]/20 rounded-lg text-[#112416] placeholder:text-[#112416]/45 focus:outline-none focus:border-[#1E7A38] focus:ring-2 focus:ring-[#1E7A38]/20"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-sm font-medium text-[#0B3B1B] mb-1.5"
                    >
                      {t.phoneInputLabel} *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      dir="ltr"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder={t.phonePlaceholder}
                      className="w-full px-4 py-3 text-sm bg-white border border-[#0B3B1B]/20 rounded-lg text-[#112416] placeholder:text-[#112416]/45 focus:outline-none focus:border-[#1E7A38] focus:ring-2 focus:ring-[#1E7A38]/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-[#0B3B1B] mb-1.5"
                    >
                      {t.emailLabel}
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      dir="ltr"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder={t.emailPlaceholder}
                      className="w-full px-4 py-3 text-sm bg-white border border-[#0B3B1B]/20 rounded-lg text-[#112416] placeholder:text-[#112416]/45 focus:outline-none focus:border-[#1E7A38] focus:ring-2 focus:ring-[#1E7A38]/20"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-[#0B3B1B] mb-1.5"
                  >
                    {t.messageLabel} *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder={t.messagePlaceholder}
                    className="w-full px-4 py-3 text-sm bg-white border border-[#0B3B1B]/20 rounded-lg text-[#112416] placeholder:text-[#112416]/45 focus:outline-none focus:border-[#1E7A38] focus:ring-2 focus:ring-[#1E7A38]/20 resize-y"
                  />
                </div>

                {error && (
                  <p
                    role="alert"
                    className="text-xs sm:text-sm font-medium text-red-700 bg-red-50 border border-red-200 rounded-lg px-3.5 py-2.5"
                  >
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full py-3.5 px-6 min-h-[44px] text-sm sm:text-base font-bold text-[#072812] bg-[#F4A900] hover:bg-[#FFB81C] rounded-lg transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B3B1B]"
                >
                  {t.submitBtn}
                </button>

                <p className="text-xs text-[#112416]/65 leading-relaxed pt-1">
                  {t.staticSiteNotice}
                </p>
              </form>
            ) : (
              <div className="mt-6 bg-white border border-[#1E7A38]/30 rounded-xl p-6 space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-6 h-6 text-[#1E7A38] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="space-y-1">
                    <h4 className="font-display text-lg font-bold text-[#0B3B1B]">
                      {t.submittedTitle}
                    </h4>
                    <p className="text-sm text-[#112416]/80 leading-relaxed">
                      {t.submittedExplanation}
                    </p>
                  </div>
                </div>

                <div className="bg-[#FAF8F2] border border-[#0B3B1B]/10 rounded-lg p-3.5 text-xs text-[#112416]/80 whitespace-pre-line">
                  {formattedInquiryText}
                </div>

                <div className="flex flex-wrap gap-3 pt-1">
                  <a
                    href={getWhatsAppUrl(formattedInquiryText)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] text-sm font-bold text-white bg-[#1E7A38] hover:bg-[#0B3B1B] rounded-lg transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{t.sendViaWhatsappBtn}</span>
                  </a>

                  <a
                    href={mailtoUrl}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] text-sm font-semibold text-[#0B3B1B] bg-white hover:bg-[#FAF8F2] border border-[#0B3B1B]/20 rounded-lg transition-colors"
                  >
                    <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{t.sendViaEmailBtn}</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="px-4 py-3 text-sm font-medium text-[#112416]/75 hover:text-[#0B3B1B] cursor-pointer"
                  >
                    {t.resetFormBtn}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
