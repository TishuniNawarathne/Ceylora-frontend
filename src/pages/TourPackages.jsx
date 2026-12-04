import { useState, useMemo } from 'react';
import {
  CheckCircle2,
  X,
  MapPin,
  Clock,
  ShieldCheck,
  Car,
  Hotel,
  Utensils,
  ArrowRight,
} from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import PackageCard from '../components/PackageCard';
import Button from '../components/Button';
import { TOUR_PACKAGES } from '../data/tourismData';

const PACKAGE_CATEGORIES = [
  'All Packages',
  'Cultural',
  'Honeymoon',
  'Wildlife',
  'Luxury',
  'Family',
];

export default function TourPackages() {
  const [selectedCategory, setSelectedCategory] = useState('All Packages');
  const [activeItinerary, setActiveItinerary] = useState(null);

  const filteredPackages = useMemo(() => {
    if (selectedCategory === 'All Packages') return TOUR_PACKAGES;
    return TOUR_PACKAGES.filter((pkg) => pkg.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div className="w-full overflow-x-hidden">
      {/* 1. TOUR PACKAGES HERO */}
      <section className="relative bg-dark-navy pt-32 pb-20 sm:pt-36 sm:pb-24">
        <img
          src="/bentota-beach.jpg"
          alt="Luxury Sri Lanka Tour Packages"
          className="absolute inset-0 h-full w-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-dark-navy/55 via-dark-navy/40 to-dark-navy/75" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block rounded-full bg-white/10 border border-white/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-elegant-gold mb-4">
            Journey Collections
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-white max-w-3xl mx-auto leading-tight">
            Curated Sri Lanka{' '}
            <span className="text-elegant-gold italic font-medium">
              Tour Packages
            </span>
          </h1>
          <p className="mt-4 text-sm sm:text-base lg:text-lg text-white/80 max-w-2xl mx-auto">
            Thoughtfully paced private itineraries combining boutique stays, chauffeur-guides, and unforgettable cultural and wildlife moments.
          </p>

          {/* Category Filter Pills */}
          <div className="mt-8 flex items-center justify-start sm:justify-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {PACKAGE_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold whitespace-nowrap transition-all cursor-pointer ${
                    active
                      ? 'bg-elegant-gold text-dark-navy shadow-md'
                      : 'bg-white/10 text-white/85 border border-white/15 hover:bg-white/20'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. PACKAGES GRID */}
      <section className="bg-soft-cream py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <SectionHeading
              eyebrow={selectedCategory}
              title="Private Island"
              highlight="Itineraries"
            />
            <p className="text-sm text-deep-navy/65 font-medium">
              {filteredPackages.length} curated packages • 100% customizable
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredPackages.map((pkg) => (
              <PackageCard
                key={pkg.id}
                tourPackage={pkg}
                onViewItinerary={setActiveItinerary}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 3. WHAT IS INCLUDED IN EVERY PACKAGE */}
      <section className="bg-white py-16 sm:py-20 border-t border-deep-navy/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Transparent Value"
            title="Included in Every"
            highlight="Ceylora Tour"
            align="center"
            accent="green"
          />

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Car,
                title: 'Private Luxury Transport',
                desc: 'Air-conditioned SUV or van with an SLTDA-licensed chauffeur-guide.',
              },
              {
                icon: Hotel,
                title: 'Handpicked Boutique Stays',
                desc: 'Personally inspected 4-star, 5-star, and heritage properties.',
              },
              {
                icon: Utensils,
                title: 'Daily Island Breakfasts',
                desc: 'Fresh Sri Lankan & international breakfasts plus select signature dinners.',
              },
              {
                icon: ShieldCheck,
                title: '24/7 On-Island Support',
                desc: 'Airport meet-and-greet plus direct WhatsApp concierge access.',
              },
            ].map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="rounded-2xl bg-soft-cream border border-deep-navy/8 p-6 text-center"
              >
                <div className="h-12 w-12 rounded-2xl bg-deep-navy text-elegant-gold flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-lg font-semibold text-deep-navy">
                  {title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-deep-navy/70 leading-relaxed">
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. ITINERARY PREVIEW MODAL */}
      {activeItinerary && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-dark-navy/80 backdrop-blur-sm p-4"
          onClick={() => setActiveItinerary(null)}
        >
          <div
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/8] bg-dark-navy">
              <img
                src={activeItinerary.image}
                alt={activeItinerary.title}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-navy/85 via-dark-navy/20 to-transparent" />
              <button
                type="button"
                onClick={() => setActiveItinerary(null)}
                aria-label="Close itinerary preview"
                className="absolute top-4 right-4 h-10 w-10 rounded-full bg-dark-navy/70 text-white flex items-center justify-center hover:bg-white hover:text-deep-navy transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute bottom-4 left-6 right-6 text-white">
                <span className="inline-block rounded-full bg-elegant-gold text-dark-navy px-3 py-1 text-xs font-bold mb-2">
                  {activeItinerary.duration}
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold">
                  {activeItinerary.title}
                </h2>
              </div>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-deep-navy/10 text-sm">
                <span className="inline-flex items-center gap-1.5 text-deep-navy/75">
                  <MapPin className="w-4 h-4 text-elegant-gold-dark" />
                  {activeItinerary.destinations}
                </span>
                <span className="inline-flex items-center gap-1.5 font-serif text-xl font-bold text-deep-navy">
                  <Clock className="w-4 h-4 text-tropical-green" />$
                  {activeItinerary.price.toLocaleString()} / guest
                </span>
              </div>

              <p className="mt-4 text-sm text-deep-navy/75 leading-relaxed">
                {activeItinerary.summary}
              </p>

              <h3 className="mt-6 font-serif text-lg font-semibold text-deep-navy">
                Day-by-Day Highlights
              </h3>
              <ul className="mt-3 space-y-2.5">
                {activeItinerary.itinerary.map((step) => (
                  <li
                    key={step}
                    className="flex items-start gap-2.5 rounded-xl bg-soft-cream px-4 py-3 text-sm text-deep-navy/85"
                  >
                    <CheckCircle2 className="w-4 h-4 text-tropical-green shrink-0 mt-0.5" />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-wrap justify-end gap-3">
                <Button
                  variant="outline"
                  size="md"
                  onClick={() => setActiveItinerary(null)}
                >
                  Close
                </Button>
                <Button
                  to="/contact"
                  state={{ preselectedPackage: activeItinerary.title }}
                  variant="primary"
                  size="md"
                >
                  Customize &amp; Book This Tour
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
