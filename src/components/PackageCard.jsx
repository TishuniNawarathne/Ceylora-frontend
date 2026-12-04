import { useState } from 'react';
import { Heart, MapPin, Clock, Star, ArrowRight } from 'lucide-react';
import Button from './Button';

// Reusable PackageCard with interactive wishlist toggle and itinerary preview trigger.
export default function PackageCard({ tourPackage, onViewItinerary }) {
  const [saved, setSaved] = useState(false);

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl bg-white border border-deep-navy/8 shadow-sm hover:shadow-xl transition-all duration-300">
      <div className="relative aspect-[16/10] overflow-hidden bg-dark-navy">
        <img
          src={tourPackage.image}
          alt={tourPackage.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-navy/65 via-transparent to-transparent" />

        {/* Duration pill inspired by modern luxury travel cards */}
        <span className="absolute bottom-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-deep-navy shadow-sm">
          <Clock className="w-3.5 h-3.5 text-tropical-green" />
          {tourPackage.duration}
        </span>

        {tourPackage.badge && (
          <span className="absolute top-3.5 left-3.5 rounded-full bg-elegant-gold px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-dark-navy shadow-sm">
            {tourPackage.badge}
          </span>
        )}

        {/* Interactive wishlist toggle */}
        <button
          type="button"
          onClick={() => setSaved((prev) => !prev)}
          aria-label={saved ? 'Remove from saved packages' : 'Save tour package'}
          className="absolute top-3.5 right-3.5 h-9 w-9 rounded-full bg-dark-navy/55 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-deep-navy transition-colors cursor-pointer"
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              saved ? 'fill-elegant-gold text-elegant-gold' : ''
            }`}
          />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-center justify-between gap-2 text-xs mb-2">
          <span className="font-semibold uppercase tracking-wider text-tropical-green">
            {tourPackage.category}
          </span>
          <span className="inline-flex items-center gap-1 font-semibold text-deep-navy">
            <Star className="w-3.5 h-3.5 fill-elegant-gold text-elegant-gold" />
            {tourPackage.rating}{' '}
            <span className="font-normal text-deep-navy/55">
              ({tourPackage.reviews})
            </span>
          </span>
        </div>

        <h3 className="font-serif text-xl sm:text-2xl font-semibold text-deep-navy leading-snug group-hover:text-tropical-green transition-colors">
          {tourPackage.title}
        </h3>

        <div className="mt-2 flex items-center gap-1.5 text-xs text-deep-navy/65">
          <MapPin className="w-3.5 h-3.5 text-elegant-gold-dark shrink-0" />
          <span className="truncate">{tourPackage.destinations}</span>
        </div>

        <p className="mt-3 text-sm text-deep-navy/70 leading-relaxed flex-1">
          {tourPackage.summary}
        </p>

        <div className="mt-5 pt-4 border-t border-deep-navy/8 flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="block text-[11px] uppercase tracking-wider text-deep-navy/55">
              Starting From
            </span>
            <span className="font-serif text-2xl font-bold text-deep-navy">
              ${tourPackage.price.toLocaleString()}
            </span>
            <span className="text-xs text-deep-navy/55"> / guest</span>
          </div>

          <div className="flex items-center gap-2">
            {onViewItinerary && (
              <button
                type="button"
                onClick={() => onViewItinerary(tourPackage)}
                className="rounded-full border border-deep-navy/20 px-3.5 py-2 text-xs font-semibold text-deep-navy hover:border-deep-navy hover:bg-soft-cream transition-colors cursor-pointer"
              >
                Itinerary
              </button>
            )}
            <Button
              to="/contact"
              state={{ preselectedPackage: tourPackage.title }}
              variant="navy"
              size="sm"
            >
              Inquire
              <ArrowRight className="w-3.5 h-3.5" />
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
}
