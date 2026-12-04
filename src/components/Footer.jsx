import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  MapPin,
  Phone,
  Mail,
  ArrowRight,
  CheckCircle2,
  Camera,
  Share2,
  Play,
  Globe,
} from 'lucide-react';

// Reusable Footer with newsletter subscription validation and site-wide navigation links.
export default function Footer() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle | error | success

  const handleSubscribe = (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(trimmed)) {
      setStatus('error');
      return;
    }

    setStatus('success');
    setEmail('');
  };

  return (
    <footer className="bg-dark-navy text-white border-t border-white/10">
      {/* Newsletter Strip */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
          <div className="rounded-3xl bg-deep-navy/90 border border-white/10 p-6 sm:p-8 lg:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="max-w-xl">
              <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-elegant-gold mb-2">
                Stay Inspired
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-white">
                Receive Curated Sri Lanka Travel Stories &amp; Seasonal Offers
              </h3>
              <p className="mt-2 text-sm text-white/70">
                Handpicked itineraries, hidden tea estates, and insider tips delivered straight to your inbox.
              </p>
            </div>

            <form
              onSubmit={handleSubscribe}
              noValidate
              className="w-full lg:w-auto lg:min-w-[380px]"
            >
              <div className="flex flex-col sm:flex-row gap-2.5">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status !== 'idle') setStatus('idle');
                  }}
                  placeholder="Enter your email address"
                  aria-label="Email address for newsletter"
                  className="flex-1 rounded-full bg-dark-navy/80 border border-white/20 px-5 py-3 text-sm text-white placeholder:text-white/45 focus:outline-none focus:border-elegant-gold transition-colors"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-elegant-gold px-6 py-3 text-sm font-semibold text-dark-navy hover:bg-elegant-gold-dark transition-colors cursor-pointer shrink-0"
                >
                  Subscribe
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {status === 'error' && (
                <p className="mt-2 text-xs text-amber-300">
                  Please enter a valid email address.
                </p>
              )}
              {status === 'success' && (
                <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-emerald-300">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Thank you for joining the Ceylora travel journal!
                </p>
              )}
            </form>
          </div>
        </div>
      </div>

      {/* Main Footer Columns */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div>
            <Link to="/" className="inline-flex items-center gap-2.5">
              <svg
                width="34"
                height="34"
                viewBox="0 0 40 40"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle cx="29" cy="11" r="4" fill="#C9A45C" />
                <path
                  d="M4 26L14.5 11L22 21L26.5 15.5L36 26H4Z"
                  fill="#C9A45C"
                />
                <path d="M11 26L18 16L25 26H11Z" fill="#557C55" />
                <path
                  d="M3 30C9 27.5 15 32.5 21 30C27 27.5 32 31.5 37 29.5"
                  stroke="#FFFFFF"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </svg>
              <div>
                <span className="block font-serif text-xl font-bold text-white">
                  Ceylora
                </span>
                <span className="block text-[9px] uppercase tracking-[0.22em] text-elegant-gold">
                  Soul of Sri Lanka
                </span>
              </div>
            </Link>

            <p className="mt-4 text-sm text-white/70 leading-relaxed">
              Crafting unforgettable, sustainable luxury journeys across Sri Lanka’s ancient kingdoms, misty tea highlands, wild national parks, and golden coastlines.
            </p>

            <div className="mt-5 flex items-center gap-3">
              {[
                { icon: Camera, label: 'Instagram' },
                { icon: Share2, label: 'Facebook' },
                { icon: Play, label: 'YouTube' },
                { icon: Globe, label: 'Website' },
              ].map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#top"
                  onClick={(e) => e.preventDefault()}
                  aria-label={label}
                  className="h-9 w-9 rounded-full bg-white/8 border border-white/10 flex items-center justify-center text-white/75 hover:bg-elegant-gold hover:text-dark-navy hover:border-elegant-gold transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Explore Links */}
          <div>
            <h4 className="font-serif text-lg font-semibold text-white mb-4">
              Explore Ceylora
            </h4>
            <ul className="space-y-2.5 text-sm text-white/70">
              <li>
                <Link to="/destinations" className="hover:text-elegant-gold transition-colors">
                  Top Destinations
                </Link>
              </li>
              <li>
                <Link to="/activities" className="hover:text-elegant-gold transition-colors">
                  Island Activities
                </Link>
              </li>
              <li>
                <Link to="/experiences" className="hover:text-elegant-gold transition-colors">
                  Signature Experiences
                </Link>
              </li>
              <li>
                <Link to="/packages" className="hover:text-elegant-gold transition-colors">
                  Curated Tour Packages
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-elegant-gold transition-colors">
                  Visual Gallery
                </Link>
              </li>
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-serif text-lg font-semibold text-white mb-4">
              Company &amp; Stories
            </h4>
            <ul className="space-y-2.5 text-sm text-white/70">
              <li>
                <Link to="/about" className="hover:text-elegant-gold transition-colors">
                  About Us &amp; Heritage
                </Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-elegant-gold transition-colors">
                  Travel Journal &amp; Guides
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-elegant-gold transition-colors">
                  Plan a Bespoke Trip
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-elegant-gold transition-colors">
                  24/7 Concierge Desk
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h4 className="font-serif text-lg font-semibold text-white mb-4">
              Sri Lanka Concierge
            </h4>
            <ul className="space-y-3.5 text-sm text-white/70">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-elegant-gold shrink-0 mt-0.5" />
                <span>No. 42 Galle Road, Kollupitiya, Colombo 03, Sri Lanka</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-elegant-gold shrink-0" />
                <span>+94 11 248 9200</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-elegant-gold shrink-0" />
                <span>concierge@ceylora.lk</span>
              </li>
            </ul>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-tropical-green/20 border border-tropical-green/40 px-3.5 py-1.5 text-xs font-medium text-emerald-200">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              SLTDA Licensed Travel Specialist
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-white/10 bg-dark-navy">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/55">
          <p>&copy; {new Date().getFullYear()} Ceylora Travel &amp; Tours (Pvt) Ltd. All rights reserved.</p>
          <p>Crafted with pride in Sri Lanka</p>
        </div>
      </div>
    </footer>
  );
}
