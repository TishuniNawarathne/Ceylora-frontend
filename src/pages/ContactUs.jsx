import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle2,
  AlertCircle,
  ChevronDown,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import Button from '../components/Button';
import SectionHeading from '../components/SectionHeading';
import { TOUR_PACKAGES } from '../data/tourismData';

const FAQS = [
  {
    q: 'How far in advance should I book my Sri Lanka tour with Ceylora?',
    a: 'For peak winter season (December to April), we recommend inquiring 2 to 4 months ahead to secure top boutique tea bungalows and coastal villas. However, our concierge can also craft seamless last-minute escapes within 7 days.',
  },
  {
    q: 'Can every tour package be customized to my pace and preferences?',
    a: 'Absolutely. Every Ceylora itinerary is 100% private and flexible. You can combine destinations, upgrade hotels, adjust travel pace, or add special experiences like private dining and wellness retreats.',
  },
  {
    q: 'Are private vehicles and English-speaking guides included?',
    a: 'Yes. All multi-day journeys include a modern air-conditioned private vehicle with an SLTDA-licensed chauffeur-guide, fuel, highway tolls, and 24/7 concierge support.',
  },
  {
    q: 'What is the best time of year to visit Sri Lanka?',
    a: 'Sri Lanka is a year-round destination. December to April is ideal for the South & West coasts and Hill Country, while May to September offers sunny skies across the Cultural Triangle and East Coast.',
  },
];

// Initial contact form structure
const createInitialForm = (preselectedInterest = '') => ({
  fullName: '',
  email: '',
  phone: '',
  travelDate: '',
  guests: '2 Guests',
  interest: preselectedInterest || 'Classic Ceylon Grand Tour',
  message: '',
});

export default function ContactUs() {
  const location = useLocation();
  const preselected =
    location.state?.preselectedPackage || location.state?.preselectedInterest || '';

  const [formData, setFormData] = useState(() => createInitialForm(preselected));
  const [errors, setErrors] = useState({});
  const [submittedData, setSubmittedData] = useState(null);
  const [openFaq, setOpenFaq] = useState(0);

  // Validate all required fields on the frontend before displaying confirmation.
  const validateForm = () => {
    const nextErrors = {};

    if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email.trim())) {
      nextErrors.email = 'Please provide a valid email address.';
    }

    const cleanedPhone = formData.phone.replace(/[\s()-]/g, '');
    if (cleanedPhone && !/^\+?\d{7,15}$/.test(cleanedPhone)) {
      nextErrors.phone = 'Please enter a valid phone or WhatsApp number.';
    }

    if (!formData.message.trim() || formData.message.trim().length < 15) {
      nextErrors.message =
        'Please share a few details about your trip (at least 15 characters).';
    }

    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateForm();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmittedData({ ...formData });
    setFormData(createInitialForm(''));
    setErrors({});
  };

  return (
    <div className="w-full overflow-x-hidden">
      {/* 1. CONCIERGE PAGE HERO */}
      <section className="relative bg-dark-navy pt-32 pb-20 sm:pt-36 sm:pb-24">
        <img
          src="/21.jpg"
          alt="Golden Hour Sri Lanka Highland Viaduct and Rock Citadel Panorama"
          className="absolute inset-0 h-full w-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-dark-navy/55 via-dark-navy/40 to-dark-navy/75" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-elegant-gold mb-4">
            24/7 Sri Lanka Travel Concierge
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-white max-w-3xl mx-auto leading-tight">
            Let’s Plan Your{' '}
            <span className="text-elegant-gold italic font-medium">
              Bespoke Journey
            </span>
          </h1>
          <p className="mt-5 text-sm sm:text-base lg:text-lg text-white/80 max-w-2xl mx-auto">
            Have a question about routes, seasons, or custom tour packages? Our Colombo and Kandy specialists respond personally within hours.
          </p>
        </div>
      </section>

      {/* 2. QUICK CONTACT INFO CARDS */}
      <section className="bg-soft-cream pt-12 pb-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                icon: MapPin,
                title: 'Colombo Flagship Office',
                line1: 'No. 42 Galle Road, Kollupitiya',
                line2: 'Colombo 03, Sri Lanka',
              },
              {
                icon: Phone,
                title: 'Direct Concierge Line',
                line1: '+94 11 248 9200',
                line2: 'WhatsApp: +94 77 845 9200',
              },
              {
                icon: Mail,
                title: 'Email Our Designers',
                line1: 'concierge@ceylora.lk',
                line2: 'bookings@ceylora.lk',
              },
              {
                icon: Clock,
                title: 'Concierge Hours',
                line1: 'Mon – Sun: 8:00 AM – 8:00 PM',
                line2: '24/7 Emergency Guest Desk',
              },
            ].map(({ icon: Icon, title, line1, line2 }) => (
              <div
                key={title}
                className="rounded-2xl bg-white border border-deep-navy/8 p-6 shadow-xs hover:shadow-md transition-shadow"
              >
                <div className="h-11 w-11 rounded-xl bg-deep-navy text-elegant-gold flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h2 className="font-serif text-lg font-semibold text-deep-navy">
                  {title}
                </h2>
                <p className="mt-1.5 text-sm font-medium text-deep-navy/80">
                  {line1}
                </p>
                <p className="text-xs text-deep-navy/60 mt-0.5">{line2}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. MAIN CONTACT FORM & CONCIERGE SIDEBAR */}
      <section className="bg-soft-cream py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Inquiry Form Card */}
            <div className="lg:col-span-7 rounded-3xl bg-white border border-deep-navy/8 p-6 sm:p-8 lg:p-10 shadow-sm">
              <SectionHeading
                eyebrow="Trip Inquiry"
                title="Send Us Your"
                highlight="Travel Wishlist"
                subtitle="Fill out the form below and a dedicated Ceylora journey designer will prepare a complimentary custom proposal."
              />

              {submittedData ? (
                <div className="mt-8 rounded-2xl bg-tropical-green/10 border border-tropical-green/30 p-6 sm:p-8 text-center">
                  <div className="h-14 w-14 rounded-full bg-tropical-green text-white flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-deep-navy">
                    Thank You, {submittedData.fullName}!
                  </h3>
                  <p className="mt-2 text-sm text-deep-navy/75 max-w-md mx-auto leading-relaxed">
                    Your inquiry regarding <strong>{submittedData.interest}</strong> has been prepared. Our Colombo concierge will contact you at{' '}
                    <strong>{submittedData.email}</strong> within 4 business hours.
                  </p>
                  <div className="mt-6">
                    <Button
                      variant="navy"
                      size="md"
                      onClick={() => setSubmittedData(null)}
                    >
                      Send Another Inquiry
                    </Button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="mt-8 space-y-5"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Full Name */}
                    <div>
                      <label
                        htmlFor="fullName"
                        className="block text-xs font-semibold uppercase tracking-wider text-deep-navy mb-2"
                      >
                        Full Name *
                      </label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="e.g., Eleanor Vance"
                        className={`w-full rounded-xl border px-4 py-3 text-sm text-deep-navy bg-soft-cream/50 focus:bg-white focus:outline-none transition-colors ${
                          errors.fullName
                            ? 'border-red-500 focus:border-red-500'
                            : 'border-deep-navy/15 focus:border-elegant-gold'
                        }`}
                      />
                      {errors.fullName && (
                        <p className="mt-1.5 flex items-center gap-1 text-xs text-red-600">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    {/* Email Address */}
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-semibold uppercase tracking-wider text-deep-navy mb-2"
                      >
                        Email Address *
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        className={`w-full rounded-xl border px-4 py-3 text-sm text-deep-navy bg-soft-cream/50 focus:bg-white focus:outline-none transition-colors ${
                          errors.email
                            ? 'border-red-500 focus:border-red-500'
                            : 'border-deep-navy/15 focus:border-elegant-gold'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1.5 flex items-center gap-1 text-xs text-red-600">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Phone / WhatsApp */}
                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-xs font-semibold uppercase tracking-wider text-deep-navy mb-2"
                      >
                        Phone / WhatsApp (Optional)
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+44 7700 900123"
                        className={`w-full rounded-xl border px-4 py-3 text-sm text-deep-navy bg-soft-cream/50 focus:bg-white focus:outline-none transition-colors ${
                          errors.phone
                            ? 'border-red-500 focus:border-red-500'
                            : 'border-deep-navy/15 focus:border-elegant-gold'
                        }`}
                      />
                      {errors.phone && (
                        <p className="mt-1.5 flex items-center gap-1 text-xs text-red-600">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    {/* Preferred Arrival Date */}
                    <div>
                      <label
                        htmlFor="travelDate"
                        className="block text-xs font-semibold uppercase tracking-wider text-deep-navy mb-2"
                      >
                        Preferred Travel Date
                      </label>
                      <input
                        id="travelDate"
                        name="travelDate"
                        type="date"
                        value={formData.travelDate}
                        onChange={handleChange}
                        className="w-full rounded-xl border border-deep-navy/15 px-4 py-3 text-sm text-deep-navy bg-soft-cream/50 focus:bg-white focus:border-elegant-gold focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Number of Guests */}
                    <div>
                      <label
                        htmlFor="guests"
                        className="block text-xs font-semibold uppercase tracking-wider text-deep-navy mb-2"
                      >
                        Travelers
                      </label>
                      <select
                        id="guests"
                        name="guests"
                        value={formData.guests}
                        onChange={handleChange}
                        className="w-full rounded-xl border border-deep-navy/15 px-4 py-3 text-sm text-deep-navy bg-soft-cream/50 focus:bg-white focus:border-elegant-gold focus:outline-none"
                      >
                        <option>Solo Traveler</option>
                        <option>2 Guests (Couple)</option>
                        <option>3–4 Guests (Family / Friends)</option>
                        <option>5–8 Guests (Private Group)</option>
                        <option>9+ Guests (Bespoke Group)</option>
                      </select>
                    </div>

                    {/* Preferred Package or Interest */}
                    <div>
                      <label
                        htmlFor="interest"
                        className="block text-xs font-semibold uppercase tracking-wider text-deep-navy mb-2"
                      >
                        Preferred Package / Interest
                      </label>
                      <select
                        id="interest"
                        name="interest"
                        value={formData.interest}
                        onChange={handleChange}
                        className="w-full rounded-xl border border-deep-navy/15 px-4 py-3 text-sm text-deep-navy bg-soft-cream/50 focus:bg-white focus:border-elegant-gold focus:outline-none"
                      >
                        <option value="Custom Bespoke Itinerary">
                          Custom Bespoke Itinerary
                        </option>
                        {TOUR_PACKAGES.map((pkg) => (
                          <option key={pkg.id} value={pkg.title}>
                            {pkg.title}
                          </option>
                        ))}
                        {preselected &&
                          !TOUR_PACKAGES.some((p) => p.title === preselected) && (
                            <option value={preselected}>{preselected}</option>
                          )}
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="message"
                      className="block text-xs font-semibold uppercase tracking-wider text-deep-navy mb-2"
                    >
                      Tell Us About Your Dream Trip *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows="4"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Share your dream destinations, preferred hotel style, special celebrations, or questions..."
                      className={`w-full rounded-xl border px-4 py-3 text-sm text-deep-navy bg-soft-cream/50 focus:bg-white focus:outline-none transition-colors resize-y ${
                        errors.message
                          ? 'border-red-500 focus:border-red-500'
                          : 'border-deep-navy/15 focus:border-elegant-gold'
                      }`}
                    />
                    {errors.message && (
                      <p className="mt-1.5 flex items-center gap-1 text-xs text-red-600">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="pt-2">
                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      className="w-full sm:w-auto !px-5 !py-2.5 !text-xs !gap-1.5 sm:!px-7 sm:!py-3.5 sm:!text-base sm:!gap-2.5"
                    >
                      Send Trip Inquiry
                      <Send className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </Button>
                  </div>
                </form>
              )}
            </div>

            {/* Right Sidebar: Concierge Promise + Kandy Desk + FAQ */}
            <div className="lg:col-span-5 space-y-6">
              {/* Concierge Promise Card */}
              <div className="rounded-3xl bg-dark-navy text-white p-7 sm:p-8 shadow-xl relative overflow-hidden">
                <div className="pointer-events-none absolute -top-12 -right-12 h-40 w-40 rounded-full bg-elegant-gold/15 blur-2xl" />
                <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold text-elegant-gold mb-4">
                  <Sparkles className="w-3.5 h-3.5" />
                  Complimentary Consultation
                </div>
                <h3 className="font-serif text-2xl font-semibold">
                  The Ceylora Concierge Promise
                </h3>
                <p className="mt-3 text-sm text-white/75 leading-relaxed">
                  Every message is answered by a real Sri Lanka destination specialist—never an automated bot.
                </p>

                <ul className="mt-5 space-y-3 text-sm text-white/85">
                  <li className="flex items-start gap-2.5">
                    <ShieldCheck className="w-4 h-4 text-elegant-gold shrink-0 mt-1" />
                    <span>Personal response within 4 business hours</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <ShieldCheck className="w-4 h-4 text-elegant-gold shrink-0 mt-1" />
                    <span>No obligation custom day-by-day route proposal</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <ShieldCheck className="w-4 h-4 text-elegant-gold shrink-0 mt-1" />
                    <span>Direct Kandy &amp; Colombo support throughout your stay</span>
                  </li>
                </ul>

                <div className="mt-6 pt-5 border-t border-white/10 flex items-center gap-3">
                  <img
                    src="/8.jpg"
                    alt="Colombo Skyline"
                    className="h-14 w-14 rounded-xl object-cover border border-white/20 shrink-0"
                  />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-elegant-gold font-semibold">
                      Regional Desk
                    </p>
                    <p className="text-sm font-medium text-white">
                      Colombo HQ &amp; Kandy Boutique Lounge
                    </p>
                  </div>
                </div>
              </div>

              {/* FAQ Accordion */}
              <div className="rounded-3xl bg-white border border-deep-navy/8 p-6 sm:p-7 shadow-sm">
                <h3 className="font-serif text-2xl font-semibold text-deep-navy mb-4">
                  Frequently Asked Questions
                </h3>
                <div className="divide-y divide-deep-navy/8">
                  {FAQS.map((item, idx) => {
                    const isOpen = openFaq === idx;
                    return (
                      <div key={item.q} className="py-3.5 first:pt-0 last:pb-0">
                        <button
                          type="button"
                          onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                          className="w-full flex items-center justify-between gap-3 text-left cursor-pointer"
                        >
                          <span className="text-sm font-semibold text-deep-navy">
                            {item.q}
                          </span>
                          <ChevronDown
                            className={`w-4 h-4 text-elegant-gold-dark shrink-0 transition-transform duration-200 ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                        {isOpen && (
                          <p className="mt-2.5 text-xs sm:text-sm text-deep-navy/70 leading-relaxed">
                            {item.a}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
