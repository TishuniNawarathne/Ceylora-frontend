import { ArrowRight, MapPin, Star, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';

// Reusable DestinationCard supporting two layouts:
// - "overlay": sleek portrait card with bottom location pin and circular arrow (Home showcase)
// - "detailed": editorial card with region tag, season info, highlights, and click action
export default function DestinationCard({
  destination,
  variant = 'detailed',
  onSelect,
}) {
  if (variant === 'overlay') {
    return (
      <Link
        to="/destinations"
        state={{ selectedId: destination.id }}
        className="group relative block overflow-hidden rounded-2xl aspect-[3/4] sm:aspect-[4/5] bg-dark-navy shadow-md hover:shadow-xl transition-all duration-500"
      >
        <img
          src={destination.image}
          alt={destination.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-navy/90 via-dark-navy/25 to-transparent" />

        <div className="absolute top-3.5 left-3.5">
          <span className="inline-block rounded-full bg-dark-navy/60 backdrop-blur-md border border-white/15 px-3 py-1 text-[11px] font-medium text-white/90">
            {destination.region}
          </span>
        </div>

        <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 flex items-end justify-between gap-2">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 text-white">
              <MapPin className="w-4 h-4 text-elegant-gold shrink-0" />
              <h3 className="font-serif text-lg sm:text-xl font-semibold truncate">
                {destination.name}
              </h3>
            </div>
            <p className="mt-0.5 text-xs text-white/75 truncate">
              {destination.subtitle}
            </p>
          </div>

          <span className="h-9 w-9 shrink-0 rounded-full bg-white text-deep-navy flex items-center justify-center shadow-md transition-all duration-300 group-hover:bg-elegant-gold group-hover:text-dark-navy group-hover:translate-x-0.5">
            <ArrowRight className="w-4 h-4" />
          </span>
        </div>
      </Link>
    );
  }

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl bg-white border border-deep-navy/8 shadow-sm hover:shadow-xl transition-all duration-300">
      <div className="relative aspect-[4/3] overflow-hidden bg-dark-navy">
        <img
          src={destination.image}
          alt={destination.name}
          loading="lazy"
          style={
            destination.imagePosition
              ? { objectPosition: destination.imagePosition }
              : undefined
          }
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-navy/50 via-transparent to-transparent" />
        <span className="absolute top-3.5 left-3.5 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-deep-navy shadow-sm">
          {destination.region}
        </span>
        <span className="absolute top-3.5 right-3.5 inline-flex items-center gap-1 rounded-full bg-dark-navy/75 backdrop-blur-sm px-2.5 py-1 text-xs font-semibold text-white">
          <Star className="w-3.5 h-3.5 fill-elegant-gold text-elegant-gold" />
          {destination.rating}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-center gap-1.5 text-xs font-medium text-tropical-green mb-1.5">
          <Calendar className="w-3.5 h-3.5" />
          <span>Best Season: {destination.bestTime}</span>
        </div>

        <h3 className="font-serif text-xl sm:text-2xl font-semibold text-deep-navy group-hover:text-tropical-green transition-colors">
          {destination.name}
        </h3>
        <p className="text-xs font-medium text-elegant-gold-dark uppercase tracking-wider mt-0.5">
          {destination.subtitle}
        </p>

        <p className="mt-3 text-sm text-deep-navy/70 leading-relaxed line-clamp-3">
          {destination.shortDesc}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {destination.highlights.slice(0, 3).map((item) => (
            <span
              key={item}
              className="rounded-full bg-soft-cream px-2.5 py-1 text-[11px] font-medium text-deep-navy/80"
            >
              {item}
            </span>
          ))}
        </div>

        <div className="mt-5 pt-4 border-t border-deep-navy/8 flex items-center justify-between">
          <span className="text-xs text-deep-navy/60 font-medium">
            Ideal stay: <strong className="text-deep-navy">{destination.duration}</strong>
          </span>
          <button
            type="button"
            onClick={() => onSelect && onSelect(destination)}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-deep-navy hover:text-elegant-gold-dark transition-colors cursor-pointer"
          >
            Explore Place
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </article>
  );
}
