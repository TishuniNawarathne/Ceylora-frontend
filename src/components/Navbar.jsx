import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ArrowRight, Phone, MapPin } from 'lucide-react';
import Button from './Button';

// Primary navigation links covering all 9 pages of the Ceylora website.
const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about' },
  { label: 'Destinations', path: '/destinations' },
  { label: 'Activities', path: '/activities' },
  { label: 'Experiences', path: '/experiences' },
  { label: 'Packages', path: '/packages' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Blog', path: '/blog' },
  { label: 'Contact', path: '/contact' },
];

export default function Navbar() {
  // Tie mobile drawer visibility to the current pathname so navigation closes it automatically.
  const [openForPath, setOpenForPath] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const menuOpen = openForPath === location.pathname;

  const closeMenu = () => setOpenForPath(null);
  const toggleMenu = () =>
    setOpenForPath((prev) => (prev === location.pathname ? null : location.pathname));

  // Track vertical scroll to transition navbar from transparent to solid dark navy.
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 36);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent background body scrolling while mobile navigation drawer is open.
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${isScrolled
            ? 'bg-dark-navy/95 backdrop-blur-md shadow-lg border-b border-white/10 py-3'
            : 'bg-gradient-to-b from-dark-navy/80 via-dark-navy/40 to-transparent py-4 sm:py-5'
          }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            {/* Ceylora Brand Mark */}
            <Link
              to="/"
              className="flex items-center gap-2.5 group shrink-0"
              aria-label="Ceylora Home"
            >
              <svg
                width="38"
                height="38"
                viewBox="0 0 40 40"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="transition-transform duration-300 group-hover:scale-105"
              >
                <circle cx="29" cy="11" r="4" fill="#C9A45C" />
                <path
                  d="M4 26L14.5 11L22 21L26.5 15.5L36 26H4Z"
                  fill="#C9A45C"
                  fillOpacity="0.92"
                />
                <path
                  d="M11 26L18 16L25 26H11Z"
                  fill="#557C55"
                />
                <path
                  d="M3 30C9 27.5 15 32.5 21 30C27 27.5 32 31.5 37 29.5"
                  stroke="#FFFFFF"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </svg>
              <div className="leading-none">
                <span className="block font-serif text-xl sm:text-2xl font-bold tracking-wide text-white">
                  Ceylora
                </span>
                <span className="block text-[9px] uppercase tracking-[0.22em] text-elegant-gold mt-0.5">
                  Soul of Sri Lanka
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav
              aria-label="Primary Navigation"
              className="hidden lg:flex items-center gap-4 xl:gap-6"
            >
              {NAV_LINKS.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === '/'}
                  className={({ isActive }) =>
                    `relative py-1 text-[13px] xl:text-sm font-medium transition-colors duration-200 whitespace-nowrap ${isActive
                      ? 'text-elegant-gold'
                      : 'text-white/85 hover:text-white'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {item.label}
                      <span
                        className={`absolute left-0 right-0 -bottom-0.5 h-0.5 rounded-full bg-elegant-gold transition-transform duration-300 origin-left ${isActive ? 'scale-x-100' : 'scale-x-0'
                          }`}
                      />
                    </>
                  )}
                </NavLink>
              ))}
            </nav>

            {/* Desktop CTA Button */}
            <div className="hidden lg:flex items-center shrink-0">
              <Button to="/contact" variant="outlineLight" size="sm">
                Plan Your Trip
                <ArrowRight className="w-3.5 h-3.5" />
              </Button>
            </div>

            {/* Mobile Hamburger Toggle */}
            <button
              type="button"
              onClick={toggleMenu}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              className="lg:hidden inline-flex items-center justify-center h-10 w-10 rounded-full bg-white/10 border border-white/20 text-white hover:bg-white/20 transition-colors cursor-pointer"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Slide-Over Drawer (kept outside <header> so backdrop-blur never traps fixed positioning when scrolled) */}
      <div
        className={`lg:hidden fixed inset-0 z-40 pt-[64px] transition-all duration-300 ${menuOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
          }`}
      >
        <div
          className="absolute inset-0 bg-dark-navy/70 backdrop-blur-sm"
          onClick={closeMenu}
        />
        <div
          className={`relative ml-auto h-full w-full max-w-sm bg-dark-navy border-l border-white/10 px-6 py-6 flex flex-col justify-between overflow-y-auto transition-transform duration-300 ${menuOpen ? 'translate-x-0' : 'translate-x-full'
            }`}
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors ${isActive
                    ? 'bg-white/10 text-elegant-gold'
                    : 'text-white/85 hover:bg-white/5 hover:text-white'
                  }`
                }
              >
                <span>{item.label}</span>
                <ArrowRight className="w-4 h-4 opacity-50" />
              </NavLink>
            ))}
          </nav>

          <div className="mt-8 pt-6 border-t border-white/10 space-y-4">
            <Button
              to="/contact"
              variant="primary"
              size="sm"
              className="w-full !py-2.5 !text-xs"
            >
              Plan Your Sri Lanka Trip
              <ArrowRight className="w-3.5 h-3.5" />
            </Button>

            <div className="space-y-2 text-xs text-white/70">
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-elegant-gold" />
                <span>+94 11 248 9200 (24/7 Concierge)</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-elegant-gold" />
                <span>42 Galle Road, Colombo 03, Sri Lanka</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
