import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  MapPin,
  ArrowRight,
  Search,
  ShieldCheck,
  Headphones,
  Compass,
  Leaf,
  Award,
  Heart,
  Star,
  Palmtree,
  Mountain,
  Landmark,
  Binoculars,
  TrainFront,
  Utensils,
  Sparkles,
  Users,
} from 'lucide-react';
import Button from '../components/Button';
import SectionHeading from '../components/SectionHeading';
import DestinationCard from '../components/DestinationCard';
import PackageCard from '../components/PackageCard';
import {
  HERO_SLIDES,
  DESTINATIONS,
  TOUR_PACKAGES,
  TESTIMONIALS,
} from '../data/tourismData';

// Travel style quick-links displayed in the "Travel Your Way" section.
const TRAVEL_STYLES = [
  { label: 'Golden Beaches', icon: Palmtree, path: '/destinations', filter: 'Southern Coast' },
  { label: 'Misty Highlands', icon: Mountain, path: '/destinations', filter: 'Hill Country' },
  { label: 'Ancient Heritage', icon: Landmark, path: '/destinations', filter: 'Cultural Triangle' },
  { label: 'Wildlife Safaris', icon: Binoculars, path: '/destinations', filter: 'Wildlife & Wilds' },
  { label: 'Scenic Rail', icon: TrainFront, path: '/activities', filter: 'Adventure' },
  { label: 'Eco & Wellness', icon: Leaf, path: '/activities', filter: 'Tea & Wellness' },
  { label: 'Luxury Retreats', icon: Sparkles, path: '/experiences', filter: null },
  { label: 'Culinary Trails', icon: Utensils, path: '/experiences', filter: null },
];

export default function Home() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [quickSearch, setQuickSearch] = useState('');
  const navigate = useNavigate();

  // Automatically advance the hero showcase every 2 seconds.
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  const currentSlide = HERO_SLIDES[activeSlide];
  const featuredDestinations = DESTINATIONS.slice(0, 5);
  const featuredPackages = TOUR_PACKAGES.slice(0, 3);

  // Forward the hero quick-search query to the Destinations page.
  const handleQuickSearch = (e) => {
    e.preventDefault();
    navigate('/destinations', { state: { searchQuery: quickSearch.trim() } });
  };

  return (
    <div className="w-full overflow-x-hidden">
      {/* 1. CINEMATIC HERO SECTION */}
      <section className="relative min-h-[105vh] flex items-center bg-dark-navy pt-24 pb-28 sm:pb-32">
        {/* Background Slides */}
        {HERO_SLIDES.map((slide, idx) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ${idx === activeSlide ? 'opacity-100' : 'opacity-0 pointer-events-none'
              }`}
          >
            <img
              src={slide.image}
              alt={slide.highlight}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-dark-navy/90 via-dark-navy/60 to-dark-navy/35" />
            <div className="absolute inset-0 bg-gradient-to-t from-dark-navy/85 via-transparent to-dark-navy/30" />
          </div>
        ))}

        {/* Hero Foreground Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Left Copy Column */}
            <div className="lg:col-span-7 text-white">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 px-4 py-1.5 text-xs sm:text-sm font-medium text-white/95 mb-5">
                <MapPin className="w-4 h-4 text-elegant-gold" />
                <span>{currentSlide.location}</span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight">
                {currentSlide.titleLine1}{' '}
                <span className="block font-script text-5xl sm:text-6xl lg:text-7xl text-elegant-gold font-bold mt-1">
                  {currentSlide.highlight}
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-sm sm:text-base lg:text-lg text-white/85 leading-relaxed">
                {currentSlide.subtitle}
              </p>

              <div className="mt-7 sm:mt-8 flex flex-wrap items-center gap-2.5 sm:gap-3.5">
                <Button
                  to="/destinations"
                  variant="primary"
                  size="lg"
                  className="!px-4 !py-2.5 !text-xs !gap-1.5 sm:!px-7 sm:!py-3.5 sm:!text-base sm:!gap-2.5"
                >
                  Discover More
                  <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </Button>
                <Button
                  to="/packages"
                  variant="outlineLight"
                  size="lg"
                  className="!px-4 !py-2.5 !text-xs !gap-1.5 sm:!px-7 sm:!py-3.5 sm:!text-base sm:!gap-2.5"
                >
                  Explore Tour Packages
                </Button>
              </div>
            </div>

            {/* Right Floating Postcards (Desktop) */}
            <div className="hidden lg:flex lg:col-span-5 flex-col items-end justify-center relative">
              <div className="relative flex items-center gap-4">
                <div className="w-52 aspect-[4/5] rounded-2xl overflow-hidden border-[3px] border-white/90 shadow-2xl -rotate-3 hover:rotate-0 transition-transform duration-500">
                  <img
                    src={currentSlide.accentCard1.image}
                    alt={currentSlide.accentCard1.title}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-dark-navy/90 to-transparent p-3.5 text-white">
                    <p className="font-script text-2xl leading-none text-elegant-gold">
                      {currentSlide.accentCard1.title}
                    </p>
                    <p className="text-[11px] text-white/80 mt-1">
                      {currentSlide.accentCard1.subtitle}
                    </p>
                  </div>
                </div>

                <div className="w-48 aspect-[4/5] rounded-2xl overflow-hidden border-[3px] border-white/90 shadow-2xl translate-y-8 rotate-3 hover:rotate-0 transition-transform duration-500">
                  <img
                    src={currentSlide.accentCard2.image}
                    alt={currentSlide.accentCard2.title}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-dark-navy/90 to-transparent p-3.5 text-white">
                    <p className="font-script text-2xl leading-none text-elegant-gold">
                      {currentSlide.accentCard2.title}
                    </p>
                    <p className="text-[11px] text-white/80 mt-1">
                      {currentSlide.accentCard2.subtitle}
                    </p>
                  </div>
                </div>
              </div>

              <p className="mt-12 font-script text-3xl text-white/90 text-right leading-tight pr-2">
                Travel. Explore.
                <span className="block text-elegant-gold">Be Inspired.</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FLOATING QUICK-SEARCH BAR */}
      <div className="relative z-20 -mt-8 sm:-mt-10 max-w-4xl mx-auto px-4 sm:px-6">
        <form
          onSubmit={handleQuickSearch}
          className="rounded-2xl sm:rounded-full bg-white shadow-xl border border-deep-navy/10 p-2 sm:p-3 flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-2.5"
        >
          <div className="flex-1 flex items-center gap-2 sm:gap-3 px-3 py-1.5 sm:px-4 sm:py-2">
            <Search className="w-4 h-4 sm:w-5 sm:h-5 text-tropical-green shrink-0" />
            <input
              type="text"
              value={quickSearch}
              onChange={(e) => setQuickSearch(e.target.value)}
              placeholder="Where in Sri Lanka do you dream of going? (e.g., Sigiriya, Ella, Mirissa)"
              aria-label="Search Sri Lankan destinations"
              className="w-full text-xs sm:text-sm text-deep-navy placeholder:text-deep-navy/45 focus:outline-none bg-transparent"
            />
          </div>
          <Button
            type="submit"
            variant="navy"
            size="md"
            className="!px-5 !py-2 !text-xs sm:!px-8 sm:!py-3 sm:!text-sm shrink-0"
          >
            Search Places
          </Button>
        </form>
      </div>

      {/* 2. TOP DESTINATIONS SHOWCASE */}
      <section className="bg-white pt-16 pb-20 sm:pt-20 sm:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 sm:mb-12">
            <SectionHeading
              eyebrow="Top Destinations"
              title="Discover Sri Lanka’s"
              highlight="Hidden Gems"
              subtitle="Iconic citadels, emerald tea valleys, and turquoise bays curated for unforgettable island memories."
            />
            <Button to="/destinations" variant="outline" size="md" className="self-start sm:self-auto shrink-0">
              Explore All Places
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {featuredDestinations.map((dest) => (
              <DestinationCard key={dest.id} destination={dest} variant="overlay" />
            ))}
          </div>

          {/* Trust & Assurance Strip */}
          <div className="mt-12 rounded-2xl bg-soft-cream border border-deep-navy/8 px-6 py-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Compass,
                title: 'Unforgettable Journeys',
                desc: 'Tailor-made routes crafted by island insiders',
              },
              {
                icon: ShieldCheck,
                title: 'Safe & Reliable Travel',
                desc: 'SLTDA licensed chauffeurs & vetted stays',
              },
              {
                icon: Headphones,
                title: '24/7 Concierge Support',
                desc: 'Dedicated Sri Lanka team always a call away',
              },
              {
                icon: Leaf,
                title: 'Sustainable Eco-Tours',
                desc: 'Supporting local communities & wildlife',
              },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="flex items-start gap-3.5">
                <div className="h-11 w-11 rounded-xl bg-white border border-deep-navy/8 flex items-center justify-center text-tropical-green shadow-xs shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-sans text-sm font-bold text-deep-navy">
                    {title}
                  </h3>
                  <p className="mt-0.5 text-xs text-deep-navy/65 leading-relaxed">
                    {desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. DEEP NAVY EXPERIENCE MORE / MORE THAN JUST A TRIP */}
      <section className="relative bg-dark-navy text-white py-20 sm:py-24 overflow-hidden">
        {/* Subtle decorative background glow */}
        <div className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-tropical-green/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-elegant-gold/10 blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow="Experience More"
                title="Your Next Adventure"
                highlight="Awaits"
                subtitle="We craft journeys that go beyond sightseeing—connecting you with Sri Lanka’s living culture, wild national parks, and serene coastal soul."
                dark
              />

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
                {[
                  {
                    icon: Award,
                    title: 'Handpicked Boutique Stays',
                    text: 'Tea planter bungalows, cliffside villas, and heritage forts.',
                  },
                  {
                    icon: Leaf,
                    title: 'Eco-Certified Naturalists',
                    text: 'Ethical wildlife tracking in Yala and marine-safe whale sails.',
                  },
                  {
                    icon: Heart,
                    title: 'Authentic Island Warmth',
                    text: 'Private spice kitchens, temple blessings, and artisan visits.',
                  },
                  {
                    icon: ShieldCheck,
                    title: 'Transparent Pricing',
                    text: 'Zero hidden fees with flexible itinerary customization.',
                  },
                ].map(({ icon: Icon, title, text }) => (
                  <div
                    key={title}
                    className="rounded-2xl bg-deep-navy/70 border border-white/10 p-5"
                  >
                    <Icon className="w-6 h-6 text-elegant-gold mb-3" />
                    <h3 className="font-serif text-lg font-semibold text-white">
                      {title}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm text-white/70 leading-relaxed">
                      {text}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Button to="/experiences" variant="primary" size="md">
                  Signature Experiences
                  <ArrowRight className="w-4 h-4" />
                </Button>
                <Button to="/activities" variant="green" size="md">
                  Browse Activities
                </Button>
              </div>
            </div>

            {/* Staggered Bordered Photo Collage */}
            <div className="lg:col-span-6">
              <div className="grid grid-cols-3 gap-3 sm:gap-4 items-center">
                <div className="aspect-[3/4] rounded-2xl overflow-hidden border-2 border-white/80 shadow-xl translate-y-6">
                  <img
                    src="/12.jpg"
                    alt="Coral Reef Scuba Diving in Sri Lanka"
                    loading="lazy"
                    className="h-full w-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="aspect-[3/5] rounded-2xl overflow-hidden border-2 border-elegant-gold shadow-2xl -translate-y-4">
                  <img
                    src="/5.jpg"
                    alt="Sacred Kandy Heritage"
                    loading="lazy"
                    className="h-full w-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="aspect-[3/4] rounded-2xl overflow-hidden border-2 border-white/80 shadow-xl translate-y-4">
                  <img
                    src="/1.jpg"
                    alt="Nine Arch Bridge Ella Train"
                    loading="lazy"
                    className="h-full w-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. TRAVEL YOUR WAY (STYLE SELECTOR) */}
      <section className="bg-soft-cream py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Travel Your Way"
            title="Curated Around Your"
            highlight="Travel Style"
            subtitle="Whether you seek quiet tea valleys, thrilling leopard safaris, or romantic golden shores, start with what inspires you."
            align="center"
            accent="green"
          />

          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 sm:gap-4">
            {TRAVEL_STYLES.map(({ label, icon: Icon, path, filter }) => (
              <button
                key={label}
                type="button"
                onClick={() =>
                  navigate(path, filter ? { state: { initialFilter: filter } } : undefined)
                }
                className="group flex flex-col items-center justify-center gap-2.5 rounded-2xl bg-white border border-deep-navy/8 p-4 sm:p-5 text-center shadow-xs hover:shadow-md hover:border-tropical-green/40 hover:-translate-y-0.5 transition-all cursor-pointer"
              >
                <div className="h-11 w-11 rounded-full bg-soft-cream text-deep-navy group-hover:bg-tropical-green group-hover:text-white flex items-center justify-center transition-colors">
                  <Icon className="w-5 h-5" />
                </div>
                <span className="text-xs font-semibold text-deep-navy leading-snug">
                  {label}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FEATURED TOUR PACKAGES */}
      <section className="bg-white py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 sm:mb-12">
            <SectionHeading
              eyebrow="Handpicked Itineraries"
              title="Featured Sri Lanka"
              highlight="Tour Packages"
              subtitle="Thoughtfully paced private tours featuring chauffeur-guides, boutique hotels, and seamless logistics."
            />
            <Button to="/packages" variant="outline" size="md" className="self-start sm:self-auto shrink-0">
              View All Packages
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {featuredPackages.map((pkg) => (
              <PackageCard key={pkg.id} tourPackage={pkg} />
            ))}
          </div>
        </div>
      </section>

      {/* 6. ABOUT CEYLORA SPLIT TEASER */}
      <section className="bg-deep-navy text-white py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 relative">
              <div className="rounded-3xl overflow-hidden border-4 border-white/15 shadow-2xl aspect-[4/3]">
                <img
                  src="/3.jpg"
                  alt="Galle Fort Sunset Heritage"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-5 sm:right-6 rounded-2xl bg-tropical-green text-white px-5 py-4 shadow-xl border border-white/15">
                <p className="font-serif text-2xl font-bold leading-none">15+ Years</p>
                <p className="text-xs text-white/90 mt-1">
                  Crafting Bespoke Sri Lankan Journeys
                </p>
              </div>
            </div>

            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow="Our Essence"
                title="About"
                highlight="Ceylora"
                subtitle="At Ceylora, we believe travel is more than visiting landmarks—it is about feeling the rhythm of island hospitality, tasting freshly brewed Ceylon tea in the clouds, and leaving a positive footprint."
                dark
              />

              <p className="mt-4 text-sm sm:text-base text-white/75 leading-relaxed">
                Founded by Sri Lankan journey designers and conservationists, we pair deep local heritage with international five-star standards so every mile of your holiday feels effortless and deeply personal.
              </p>

              <div className="mt-8 grid grid-cols-3 gap-4 border-y border-white/15 py-6">
                <div>
                  <p className="font-serif text-2xl sm:text-3xl font-bold text-elegant-gold">
                    12k+
                  </p>
                  <p className="text-xs text-white/70 mt-1">Happy Travelers</p>
                </div>
                <div>
                  <p className="font-serif text-2xl sm:text-3xl font-bold text-elegant-gold">
                    45+
                  </p>
                  <p className="text-xs text-white/70 mt-1">Curated Places</p>
                </div>
                <div>
                  <p className="font-serif text-2xl sm:text-3xl font-bold text-elegant-gold">
                    4.9/5
                  </p>
                  <p className="text-xs text-white/70 mt-1">Guest Rating</p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3.5">
                <Button to="/about" variant="primary" size="md">
                  Read Our Story
                  <ArrowRight className="w-4 h-4" />
                </Button>
                <Button to="/contact" variant="outlineLight" size="md">
                  Speak With a Specialist
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. TRAVELER TESTIMONIALS & FINAL CTA */}
      <section className="bg-soft-cream py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Traveler Stories"
            title="What Our Guests"
            highlight="Say"
            subtitle="Real impressions from international travelers who explored Sri Lanka with Ceylora."
            align="center"
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl bg-white border border-deep-navy/8 p-6 sm:p-7 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-1 text-elegant-gold mb-4">
                    {[...Array(5)].map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 fill-elegant-gold" />
                    ))}
                  </div>
                  <p className="text-sm sm:text-base text-deep-navy/80 leading-relaxed italic">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-deep-navy/8 flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-deep-navy text-elegant-gold font-serif font-bold flex items-center justify-center shrink-0">
                    {item.name.charAt(0)}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-deep-navy truncate">
                      {item.name}
                    </p>
                    <p className="text-xs text-deep-navy/60 truncate">
                      {item.origin} • {item.trip}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Closing CTA Banner */}
          <div className="mt-16 rounded-3xl bg-gradient-to-r from-deep-navy via-dark-navy to-tropical-green-dark p-8 sm:p-12 text-center text-white shadow-xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-elegant-gold mb-4">
              <Users className="w-3.5 h-3.5" />
              Bespoke Private Planning
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold max-w-2xl mx-auto">
              Ready to Design Your Dream Sri Lankan Escape?
            </h2>
            <p className="mt-3 text-sm sm:text-base text-white/80 max-w-xl mx-auto">
              Tell us your travel dates and wishlist—our Colombo concierge will craft a personalized day-by-day itinerary within 24 hours.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
              <Button to="/contact" variant="primary" size="lg">
                Start Planning Today
                <ArrowRight className="w-4 h-4" />
              </Button>
              <Button to="/gallery" variant="outlineLight" size="lg">
                View Island Gallery
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
