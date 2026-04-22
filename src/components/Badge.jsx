export default function Badge({ children, variant = 'default' }) {
  const variants = {
    default: 'bg-neutral-100 text-neutral-700',
    success: 'bg-emerald-50 text-emerald-700 border border-emerald-100',
    warning: 'bg-amber-50 text-amber-700 border border-amber-100',
    danger: 'bg-red-50 text-red-700 border border-red-100',
    gold: 'border',
  };

  const goldStyle =
    variant === 'gold'
      ? {
          background: 'rgba(198, 167, 94, 0.1)',
          borderColor: 'rgba(198, 167, 94, 0.3)',
          color: '#8B7235',
        }
      : {};

  return (
    <span
      style={goldStyle}
      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-medium ${variants[variant]}`}
    >
      {children}
    </span>
  );
}
