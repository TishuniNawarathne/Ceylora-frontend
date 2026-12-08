import { useState, useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import {
  Search,
  MapPin,
  Calendar,
  Clock,
  Star,
  X,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import DestinationCard from '../components/DestinationCard';
import Button from '../components/Button';
import { DESTINATIONS } from '../data/tourismData';

const REGIONS = [
  'All Regions',
  'Cultural Triangle',
  'Hill Country',
  'Southern Coast',
  'Wildlife & Wilds',
  'Capital & Heritage',
];

export default function Destinations() {
  const location = useLocation();
  const [selectedRegion, setSelectedRegion] = useState(
    location.state?.initialFilter || 'All Regions'
  );
  const [searchQuery, setSearchQuery] = useState(
    location.state?.searchQuery || ''
  );
  // Initialize modal state directly if navigated from a Home destination card.
  const [activeDestination, setActiveDestination] = useState(() =>
    location.state?.selectedId
      ? DESTINATIONS.find((d) => d.id === location.state.selectedId) || null
      : null
  );

  // Filter destinations by region pill and search keyword.
  const filteredDestinations = useMemo(() => {
    return DESTINATIONS.filter((dest) => {
      const matchesRegion =
        selectedRegion === 'All Regions' || dest.region === selectedRegion;
      const query = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !query ||
        dest.name.toLowerCase().includes(query) ||
        dest.subtitle.toLowerCase().includes(query) ||
        dest.region.toLowerCase().includes(query) ||
        dest.shortDesc.toLowerCase().includes(query);
      return matchesRegion && matchesSearch;
    });
  }, [selectedRegion, searchQuery]);

  return (
    <div className="w-full overflow-x-hidden">
      {/* 1. DESTINATIONS HERO */}
      <section className="relative bg-dark-navy pt-32 pb-20 sm:pt-36 sm:pb-24">
        <img
          src="/hero-sigiriya.jpg"
          alt="Sri Lanka Iconic Destinations"
          className="absolute inset-0 h-full w-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-dark-navy/55 via-dark-navy/40 to-dark-navy/75" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block rounded-full bg-white/10 border border-white/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-elegant-gold mb-4">
            Island Atlas
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-white max-w-3xl mx-auto leading-tight">
            Explore Iconic{' '}
            <span className="text-elegant-gold italic font-medium">
              Sri Lankan Destinations
            </span>
          </h1>
          <p className="mt-4 text-sm sm:text-base lg:text-lg text-white/80 max-w-2xl mx-auto">
            From UNESCO sky fortresses and misty tea hills to wild leopard reserves and palm-fringed beaches—discover every corner of the island.
          </p>

          {/* Search & Region Filter Bar */}
          <div className="mt-9 max-w-2xl mx-auto">
            <div className="flex items-center gap-3 rounded-full bg-white px-5 py-3 shadow-xl">
              <Search className="w-5 h-5 text-tropical-green shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Sigiriya, Ella, Galle, Mirissa, Yala..."
                aria-label="Search destinations"
                className="w-full text-sm text-deep-navy placeholder:text-deep-navy/45 focus:outline-none bg-transparent"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="text-deep-navy/50 hover:text-deep-navy cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Region Pills */}
          <div className="mt-6 flex items-center justify-start sm:justify-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {REGIONS.map((region) => {
              const active = selectedRegion === region;
              return (
                <button
                  key={region}
                  type="button"
                  onClick={() => setSelectedRegion(region)}
                  className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold whitespace-nowrap transition-all cursor-pointer ${
                    active
                      ? 'bg-elegant-gold text-dark-navy shadow-md'
                      : 'bg-white/10 text-white/85 border border-white/15 hover:bg-white/20'
                  }`}
                >
                  {region}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. DESTINATION GRID */}
      <section className="bg-soft-cream py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <SectionHeading
              eyebrow={selectedRegion}
              title="Curated Island"
              highlight="Highlights"
              accent="green"
            />
            <p className="text-sm text-deep-navy/65 font-medium">
              Showing <strong className="text-deep-navy">{filteredDestinations.length}</strong>{' '}
              {filteredDestinations.length === 1 ? 'destination' : 'destinations'}
            </p>
          </div>

          {filteredDestinations.length === 0 ? (
            <div className="rounded-3xl bg-white border border-deep-navy/8 p-12 text-center">
              <p className="font-serif text-2xl font-semibold text-deep-navy">
                No matching destinations found
              </p>
              <p className="mt-2 text-sm text-deep-navy/65">
                Try clearing your search or exploring all regions of Sri Lanka.
              </p>
              <div className="mt-6">
                <Button
                  variant="navy"
                  size="md"
                  onClick={() => {
                    setSelectedRegion('All Regions');
                    setSearchQuery('');
                  }}
                >
                  Reset Filters
                </Button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {filteredDestinations.map((dest) => (
                <DestinationCard
                  key={dest.id}
                  destination={dest}
                  variant="detailed"
                  onSelect={setActiveDestination}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 3. DESTINATION DETAIL MODAL */}
      {activeDestination && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-dark-navy/80 backdrop-blur-sm p-4"
          onClick={() => setActiveDestination(null)}
        >
          <div
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9] bg-dark-navy">
              <img
                src={activeDestination.image}
                alt={activeDestination.name}
                style={
                  activeDestination.imagePosition
                    ? { objectPosition: activeDestination.imagePosition }
                    : undefined
                }
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-navy/80 via-transparent to-transparent" />
              <button
                type="button"
                onClick={() => setActiveDestination(null)}
                aria-label="Close destination details"
                className="absolute top-4 right-4 h-10 w-10 rounded-full bg-dark-navy/70 text-white flex items-center justify-center hover:bg-white hover:text-deep-navy transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute bottom-4 left-6 right-6 text-white">
                <span className="inline-block rounded-full bg-elegant-gold text-dark-navy px-3 py-1 text-xs font-bold mb-2">
                  {activeDestination.region}
                </span>
                <h2 className="font-serif text-3xl font-bold">
                  {activeDestination.name}
                </h2>
              </div>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-deep-navy/75 pb-5 border-b border-deep-navy/10">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-tropical-green" />
                  Best Time: <strong>{activeDestination.bestTime}</strong>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-elegant-gold-dark" />
                  Stay: <strong>{activeDestination.duration}</strong>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Star className="w-4 h-4 fill-elegant-gold text-elegant-gold" />
                  <strong>{activeDestination.rating}</strong> / 5.0
                </span>
              </div>

              <p className="mt-5 text-sm sm:text-base text-deep-navy/80 leading-relaxed">
                {activeDestination.shortDesc}
              </p>

              <h3 className="mt-6 font-serif text-lg font-semibold text-deep-navy flex items-center gap-2">
                <MapPin className="w-4 h-4 text-elegant-gold-dark" />
                Must-See Highlights
              </h3>
              <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {activeDestination.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-sm text-deep-navy/80 bg-soft-cream rounded-xl px-3.5 py-2.5"
                  >
                    <CheckCircle2 className="w-4 h-4 text-tropical-green shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-wrap items-center justify-end gap-3">
                <Button
                  variant="outline"
                  size="md"
                  onClick={() => setActiveDestination(null)}
                >
                  Close
                </Button>
                <Button
                  to="/contact"
                  state={{ preselectedInterest: `Visit ${activeDestination.name}` }}
                  variant="primary"
                  size="md"
                >
                  Include in My Trip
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
