import { useState, useMemo } from 'react';
import {
  Camera,
  MapPin,
  X,
  ChevronLeft,
  ChevronRight,
  Maximize2,
} from 'lucide-react';
import { GALLERY_ITEMS } from '../data/tourismData';

const GALLERY_CATEGORIES = [
  'All Photos',
  'Landscapes',
  'Heritage',
  'Coastline',
  'Wildlife & Culture',
];

// Visual Gallery page with category filtering and an interactive fullscreen Lightbox.
export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState('All Photos');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filteredPhotos = useMemo(() => {
    if (selectedCategory === 'All Photos') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const handlePrev = () => {
    setLightboxIndex((prev) =>
      prev === 0 ? filteredPhotos.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setLightboxIndex((prev) => (prev + 1) % filteredPhotos.length);
  };

  return (
    <div className="w-full overflow-x-hidden">
      {/* 1. GALLERY HERO */}
      <section className="relative bg-dark-navy pt-32 pb-20 sm:pt-36 sm:pb-24">
        <img
          src="/ambuluwawa.jpg"
          alt="Ambuluwawa Biodiversity Peak Panorama"
          className="absolute inset-0 h-full w-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-dark-navy/55 via-dark-navy/40 to-dark-navy/75" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-elegant-gold mb-4">
            <Camera className="w-3.5 h-3.5" />
            Visual Stories
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-white max-w-3xl mx-auto leading-tight">
            Sri Lanka Through the{' '}
            <span className="text-elegant-gold italic font-medium">
              Ceylora Lens
            </span>
          </h1>
          <p className="mt-4 text-sm sm:text-base lg:text-lg text-white/80 max-w-2xl mx-auto">
            A curated visual anthology of golden sunrises, emerald tea slopes, coral reefs, and timeless island heritage.
          </p>

          {/* Filter Pills */}
          <div className="mt-8 flex items-center justify-start sm:justify-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {GALLERY_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(category);
                    setLightboxIndex(null);
                  }}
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

      {/* 2. RESPONSIVE MASONRY-STYLE PHOTO GRID */}
      <section className="bg-soft-cream py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
            {filteredPhotos.map((photo, index) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => setLightboxIndex(index)}
                className="group relative block w-full overflow-hidden rounded-2xl bg-dark-navy shadow-sm hover:shadow-xl transition-all duration-300 break-inside-avoid text-left cursor-pointer"
              >
                <img
                  src={photo.image}
                  alt={photo.title}
                  loading="lazy"
                  className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-navy/85 via-dark-navy/15 to-transparent opacity-80 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300" />

                <span className="absolute top-3.5 right-3.5 h-9 w-9 rounded-full bg-dark-navy/60 backdrop-blur-sm text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-4 h-4" />
                </span>

                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 text-white sm:translate-y-2 sm:group-hover:translate-y-0 transition-transform duration-300">
                  <span className="inline-block text-[10px] uppercase tracking-widest font-semibold text-elegant-gold mb-1">
                    {photo.category}
                  </span>
                  <h2 className="font-serif text-lg font-semibold leading-snug">
                    {photo.title}
                  </h2>
                  <p className="mt-0.5 inline-flex items-center gap-1 text-xs text-white/80">
                    <MapPin className="w-3.5 h-3.5 text-elegant-gold" />
                    {photo.location}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE LIGHTBOX MODAL */}
      {lightboxIndex !== null && filteredPhotos[lightboxIndex] && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-dark-navy/95 backdrop-blur-md p-4"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            aria-label="Close photo viewer"
            className="absolute top-5 right-5 h-11 w-11 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-elegant-gold hover:text-dark-navy transition-colors cursor-pointer z-10"
          >
            <X className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handlePrev();
            }}
            aria-label="Previous photo"
            className="absolute left-3 sm:left-6 h-11 w-11 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-elegant-gold hover:text-dark-navy transition-colors cursor-pointer z-10"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <div
            className="max-w-4xl w-full flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={filteredPhotos[lightboxIndex].image}
              alt={filteredPhotos[lightboxIndex].title}
              className="max-h-[75vh] w-auto rounded-2xl object-contain shadow-2xl border border-white/15"
            />
            <div className="mt-4 text-center text-white">
              <h3 className="font-serif text-xl sm:text-2xl font-semibold">
                {filteredPhotos[lightboxIndex].title}
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-white/75 inline-flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-elegant-gold" />
                {filteredPhotos[lightboxIndex].location} •{' '}
                {lightboxIndex + 1} / {filteredPhotos.length}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleNext();
            }}
            aria-label="Next photo"
            className="absolute right-3 sm:right-6 h-11 w-11 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-elegant-gold hover:text-dark-navy transition-colors cursor-pointer z-10"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}
    </div>
  );
}
