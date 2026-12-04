import { Link } from 'react-router-dom';

// Reusable Button component supporting router links, anchor links, and standard actions.
const VARIANT_CLASSES = {
  primary:
    'bg-elegant-gold text-dark-navy hover:bg-elegant-gold-dark shadow-md hover:shadow-lg',
  navy:
    'bg-deep-navy text-white hover:bg-dark-navy shadow-md hover:shadow-lg',
  green:
    'bg-tropical-green text-white hover:bg-tropical-green-dark shadow-md hover:shadow-lg',
  white:
    'bg-white text-deep-navy hover:bg-soft-cream shadow-md hover:shadow-lg',
  outline:
    'border border-deep-navy/25 text-deep-navy hover:border-deep-navy hover:bg-deep-navy hover:text-white',
  outlineLight:
    'border border-white/40 text-white hover:bg-white/15 backdrop-blur-sm',
};

const SIZE_CLASSES = {
  sm: 'px-4 py-2 text-xs sm:text-sm gap-1.5',
  md: 'px-6 py-3 text-sm gap-2',
  lg: 'px-7 py-3.5 text-sm sm:text-base gap-2.5',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  to,
  href,
  type = 'button',
  className = '',
  onClick,
  ...props
}) {
  const baseClasses =
    'inline-flex items-center justify-center rounded-full font-semibold tracking-wide transition-all duration-300 cursor-pointer active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed';

  const combinedClasses = `${baseClasses} ${VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary} ${SIZE_CLASSES[size] || SIZE_CLASSES.md} ${className}`;

  if (to) {
    return (
      <Link to={to} className={combinedClasses} onClick={onClick} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={combinedClasses} onClick={onClick} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={combinedClasses} onClick={onClick} {...props}>
      {children}
    </button>
  );
}
