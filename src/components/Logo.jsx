import { Link } from 'react-router-dom';

// Reusable Ceylora Logo component used across the website.
export default function Logo({
  className = 'flex items-center gap-2.5 group shrink-0',
  imgClassName = 'h-10 w-auto object-contain transition-transform duration-300 group-hover:scale-105',
  titleClassName = 'block font-serif text-xl sm:text-2xl font-bold tracking-wide text-white',
  subtitleClassName = 'block text-[9px] uppercase tracking-[0.22em] text-elegant-gold mt-0.5',
}) {
  return (
    <Link to="/" className={className} aria-label="Ceylora Home">
      <img
        src="/newlogo-transparent.png"
        alt="Ceylora Logo"
        className={imgClassName}
      />
      <div className="leading-none">
        <span className={titleClassName}>Ceylora</span>
        <span className={subtitleClassName}>Soul of Sri Lanka</span>
      </div>
    </Link>
  );
}
