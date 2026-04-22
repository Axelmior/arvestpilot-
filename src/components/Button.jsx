export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  icon: Icon,
  onClick,
  className = '',
  type = 'button',
  disabled = false,
}) {
  const variants = {
    primary: 'bg-neutral-900 text-white hover:bg-neutral-800 shadow-sm',
    gold: 'text-neutral-900 shadow-sm hover:shadow-md',
    secondary: 'bg-white text-neutral-900 border border-neutral-200 hover:border-neutral-300 hover:bg-neutral-50',
    ghost: 'text-neutral-700 hover:bg-neutral-100',
    danger: 'text-red-600 hover:bg-red-50',
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base',
  };

  const goldStyle =
    variant === 'gold'
      ? { background: 'linear-gradient(135deg, #D4B878 0%, #C6A75E 50%, #B8963F 100%)' }
      : {};

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      style={goldStyle}
      className={`inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {Icon && <Icon className="w-4 h-4" strokeWidth={2} />}
      {children}
    </button>
  );
}
