import { useState, useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import { Compass, Sun, Waves, Mountain, ArrowRight } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import ActivityCard from '../components/ActivityCard';
import Button from '../components/Button';
import { ACTIVITIES } from '../data/tourismData';

const CATEGORIES = [
  'All Activities',
  'Water Sports',
  'Wildlife',
  'Adventure',
  'Heritage & Culture',
  'Tea & Wellness',
];

export default function Activities() {
  const location = useLocation();
  const [selectedCategory, setSelectedCategory] = useState(
    location.state?.initialFilter || 'All Activities'
  );

  const filteredActivities = useMemo(() => {
    if (selectedCategory === 'All Activities') return ACTIVITIES;
    return ACTIVITIES.filter((act) => act.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div className="w-full overflow-x-hidden">
      {/* 1. ACTIVITIES HERO */}
      <section className="relative bg-dark-navy pt-32 pb-20 sm:pt-36 sm:pb-24">
        <img
          src="/12.jpg"
          alt="Sri Lanka Ocean & Island Adventures"
          className="absolute inset-0 h-full w-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-dark-navy/55 via-dark-navy/40 to-dark-navy/75" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-elegant-gold mb-4">
            <Compass className="w-3.5 h-3.5" />
            Island Adventures
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-white max-w-3xl mx-auto leading-tight">
            Unforgettable Things to Do in{' '}
            <span className="text-elegant-gold italic font-medium">Sri Lanka</span>
          </h1>
          <p className="mt-4 text-sm sm:text-base lg:text-lg text-white/80 max-w-2xl mx-auto">
            Dive coral reefs with sea turtles, ride the highland train through cloud forests, or track wild leopards at dawn with certified local experts.
          </p>

          {/* Category Filter Tabs */}
          <div className="mt-8 flex items-center justify-start sm:justify-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold whitespace-nowrap transition-all cursor-pointer ${
                    active
                      ? 'bg-tropical-green text-white shadow-md'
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

      {/* 2. ACTIVITIES GRID */}
      <section className="bg-soft-cream py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <SectionHeading
              eyebrow={selectedCategory}
              title="Handpicked Island"
              highlight="Activities"
              accent="green"
            />
            <span className="text-sm text-deep-navy/65 font-medium">
              {filteredActivities.length} curated experiences available
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredActivities.map((activity) => (
              <ActivityCard key={activity.id} activity={activity} />
            ))}
          </div>
        </div>
      </section>

      {/* 3. SEASONAL ACTIVITY PLANNER STRIP */}
      <section className="bg-white py-16 sm:py-20 border-t border-deep-navy/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Seasonal Guide"
            title="Match Your Adventure to the"
            highlight="Right Season"
            align="center"
          />

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: Waves,
                season: 'November – April',
                title: 'South & West Coast Marine Season',
                desc: 'Calm turquoise waters in Mirissa, Bentota, and Hikkaduwa for blue whale watching, reef diving, and sunset sails.',
              },
              {
                icon: Mountain,
                season: 'January – May',
                title: 'Highland Trails & Scenic Rail',
                desc: 'Clear misty mornings across Ella, Nuwara Eliya, and Horton Plains—ideal for tea walks and Nine Arch Bridge views.',
              },
              {
                icon: Sun,
                season: 'May – September',
                title: 'Cultural Triangle & Wildlife Peak',
                desc: 'Dry-zone sunshine across Sigiriya, Kandy, and Yala National Park offering peak leopard and elephant sightings.',
              },
            ].map(({ icon: Icon, season, title, desc }) => (
              <div
                key={title}
                className="rounded-3xl bg-soft-cream border border-deep-navy/8 p-7"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="h-11 w-11 rounded-xl bg-deep-navy text-elegant-gold flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-tropical-green border border-deep-navy/8">
                    {season}
                  </span>
                </div>
                <h3 className="font-serif text-xl font-semibold text-deep-navy">
                  {title}
                </h3>
                <p className="mt-2 text-sm text-deep-navy/70 leading-relaxed">
                  {desc}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Button to="/contact" variant="primary" size="lg">
              Build an Activity-Packed Itinerary
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
