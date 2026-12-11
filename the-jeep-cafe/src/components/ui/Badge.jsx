const VARIANT_CLASSES = {
  gold: 'bg-gold/12 text-gold-light border border-gold/30',
  espresso: 'bg-espresso text-cream border border-cream/12',
  outline: 'bg-transparent text-cream-muted border border-gold/25',
}

/**
 * Minimalist pill badge for status labels, location tags, and culinary notes.
 */
export function Badge({ children, variant = 'gold', className = '' }) {
  const variantClass = VARIANT_CLASSES[variant] ?? VARIANT_CLASSES.gold

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-sans text-[11px] font-medium uppercase tracking-[0.16em] ${variantClass} ${className}`}
    >
      {children}
    </span>
  )
}
