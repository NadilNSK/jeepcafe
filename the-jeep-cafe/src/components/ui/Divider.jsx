/**
 * Subtle gold hairline divider with an optional minimal geometric diamond accent.
 */
export function Divider({ ornament = false, className = '' }) {
  if (!ornament) {
    return <div className={`h-px w-full jc-gold-hairline ${className}`} role="separator" />
  }

  return (
    <div className={`flex items-center gap-4 w-full ${className}`} role="separator">
      <span className="h-px flex-1 jc-gold-hairline" />
      <span
        className="h-1.5 w-1.5 rotate-45 border border-gold/70 bg-surface shrink-0"
        aria-hidden="true"
      />
      <span className="h-px flex-1 jc-gold-hairline" />
    </div>
  )
}
