import { MapPin, Clock, CheckCircle2, ArrowRight, Sparkles } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import Button from '../components/Button';
import { EXPERIENCES } from '../data/tourismData';

// Signature Experiences page featuring alternating editorial story blocks.
export default function Experiences() {
  return (
    <div className="w-full overflow-x-hidden">
      {/* 1. EXPERIENCES HERO */}
      <section className="relative bg-dark-navy pt-32 pb-20 sm:pt-36 sm:pb-24">
        <img
          src="/17.jpg"
          alt="Sri Lankan Stilt Fishermen at Sunset"
          className="absolute inset-0 h-full w-full object-cover object-[center_35%] opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-dark-navy/55 via-dark-navy/40 to-dark-navy/75" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-elegant-gold mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            Beyond Ordinary
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-white max-w-3xl mx-auto leading-tight">
            Signature Ceylora{' '}
            <span className="text-elegant-gold italic font-medium">
              Experiences
            </span>
          </h1>
          <p className="mt-4 text-sm sm:text-base lg:text-lg text-white/80 max-w-2xl mx-auto">
            Private, unhurried moments designed to immerse you in Sri Lanka’s tea heritage, sacred rituals, coastal serenity, and untamed wilderness.
          </p>
        </div>
      </section>

      {/* 2. ALTERNATING EDITORIAL EXPERIENCE STORIES */}
      <section className="bg-soft-cream py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 sm:space-y-24">
          {EXPERIENCES.map((exp, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <article
                key={exp.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                {/* Image Column */}
                <div
                  className={`lg:col-span-6 ${
                    isReversed ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/3] bg-dark-navy group">
                    <img
                      src={exp.image}
                      alt={exp.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <span className="absolute top-5 left-5 rounded-full bg-dark-navy/80 backdrop-blur-md border border-white/15 px-4 py-1.5 text-xs font-semibold text-elegant-gold">
                      0{idx + 1} • {exp.tag}
                    </span>
                  </div>
                </div>

                {/* Story Column */}
                <div
                  className={`lg:col-span-6 ${
                    isReversed ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-tropical-green mb-3">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-4 h-4 text-elegant-gold-dark" />
                      {exp.location}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-tropical-green" />
                      {exp.duration}
                    </span>
                  </div>

                  <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-deep-navy leading-tight">
                    {exp.title}
                  </h2>

                  <p className="mt-4 text-sm sm:text-base text-deep-navy/75 leading-relaxed">
                    {exp.description}
                  </p>

                  <div className="mt-6 rounded-2xl bg-white border border-deep-navy/8 p-5">
                    <p className="text-xs font-bold uppercase tracking-wider text-deep-navy/60 mb-3">
                      Experience Highlights
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {exp.inclusions.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2 text-sm text-deep-navy/85"
                        >
                          <CheckCircle2 className="w-4 h-4 text-tropical-green shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7">
                    <Button
                      to="/contact"
                      state={{ preselectedInterest: exp.title }}
                      variant="navy"
                      size="md"
                    >
                      Reserve This Experience
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 3. BESPOKE EXPERIENCE CTA */}
      <section className="bg-deep-navy text-white py-16 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <SectionHeading
            eyebrow="Tailored Exclusively For You"
            title="Have a Special Celebration or"
            highlight="Private Request?"
            subtitle="From private anniversary dinners inside historic Galle Fort to helicopter transfers over Sigiriya, our concierge brings extraordinary ideas to life."
            align="center"
            dark
          />
          <div className="mt-8">
            <Button
              to="/contact"
              variant="primary"
              size="lg"
              className="!px-5 !py-2.5 !text-xs !gap-1.5 sm:!px-7 sm:!py-3.5 sm:!text-base sm:!gap-2.5"
            >
              Speak With Our Experience Curators
              <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
