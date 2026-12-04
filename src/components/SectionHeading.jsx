// Reusable editorial section header with gold/green eyebrow bar, serif title, and optional subtitle.
export default function SectionHeading({
  eyebrow,
  title,
  highlight,
  subtitle,
  align = 'left',
  dark = false,
  accent = 'gold',
  className = '',
}) {
  const isCentered = align === 'center';
  const barColor = accent === 'green' ? 'bg-tropical-green' : 'bg-elegant-gold';
  const eyebrowColor =
    accent === 'green'
      ? dark
        ? 'text-emerald-300'
        : 'text-tropical-green'
      : 'text-elegant-gold';

  return (
    <div className={`${isCentered ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl'} ${className}`}>
      {eyebrow && (
        <div
          className={`inline-flex items-center gap-2.5 mb-3 ${
            isCentered ? 'justify-center' : ''
          }`}
        >
          <span className={`h-0.5 w-8 rounded-full ${barColor}`} />
          <span
            className={`text-xs font-semibold uppercase tracking-[0.2em] ${eyebrowColor}`}
          >
            {eyebrow}
          </span>
        </div>
      )}

      <h2
        className={`font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold leading-tight tracking-tight ${
          dark ? 'text-white' : 'text-deep-navy'
        }`}
      >
        {title}{' '}
        {highlight && (
          <span className="text-elegant-gold italic font-medium">{highlight}</span>
        )}
      </h2>

      {subtitle && (
        <p
          className={`mt-3.5 text-sm sm:text-base leading-relaxed ${
            dark ? 'text-white/75' : 'text-deep-navy/70'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
