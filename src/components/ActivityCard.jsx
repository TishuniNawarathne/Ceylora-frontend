import { Clock, MapPin, Compass, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

// Reusable ActivityCard displaying category, location, difficulty, duration, and price.
export default function ActivityCard({ activity }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl bg-white border border-deep-navy/8 shadow-sm hover:shadow-xl transition-all duration-300">
      <div className="relative aspect-[16/11] overflow-hidden bg-dark-navy">
        <img
          src={activity.image}
          alt={activity.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-navy/60 via-transparent to-transparent" />
        <span className="absolute top-3.5 left-3.5 rounded-full bg-tropical-green text-white px-3 py-1 text-xs font-semibold shadow-sm">
          {activity.category}
        </span>
        <span className="absolute bottom-3.5 right-3.5 rounded-full bg-white/95 backdrop-blur-sm px-3 py-1 text-xs font-bold text-deep-navy shadow-sm">
          From ${activity.price}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-1.5 text-xs font-medium text-deep-navy/65 mb-2">
          <MapPin className="w-3.5 h-3.5 text-elegant-gold shrink-0" />
          <span className="truncate">{activity.location}</span>
        </div>

        <h3 className="font-serif text-xl font-semibold text-deep-navy leading-snug group-hover:text-tropical-green transition-colors">
          {activity.title}
        </h3>

        <p className="mt-2.5 text-sm text-deep-navy/70 leading-relaxed flex-1">
          {activity.description}
        </p>

        <div className="mt-4 pt-4 border-t border-deep-navy/8 flex items-center justify-between gap-2 text-xs text-deep-navy/70">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-tropical-green" />
              {activity.duration}
            </span>
            <span className="inline-flex items-center gap-1">
              <Compass className="w-3.5 h-3.5 text-elegant-gold-dark" />
              {activity.difficulty}
            </span>
          </div>

          <Link
            to="/contact"
            state={{ preselectedInterest: activity.title }}
            className="inline-flex items-center gap-1 font-semibold text-deep-navy hover:text-elegant-gold-dark transition-colors shrink-0"
          >
            Inquire
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
