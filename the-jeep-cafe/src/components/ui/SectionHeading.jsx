/**
 * Editorial section header pairing an uppercase tracked eyebrow, optional gold hairline,
 * Cormorant Garamond heading, and supporting cream copy.
 */
export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  as = 'h2',
  className = '',
}) {
  const HeadingTag = as
  const isCentered = align === 'center'

  return (
    <div
      className={`${isCentered ? 'text-center mx-auto max-w-2xl' : 'text-left max-w-2xl'} ${className}`}
    >
      {eyebrow ? (
        <div
          className={`flex items-center gap-3 mb-3 ${
            isCentered ? 'justify-center' : 'justify-start'
          }`}
        >
          {isCentered ? <span className="h-px w-8 bg-gold/45" aria-hidden="true" /> : null}
          <span className="font-sans text-[11px] font-medium uppercase tracking-[0.26em] text-gold">
            {eyebrow}
          </span>
          <span className="h-px w-8 bg-gold/45" aria-hidden="true" />
        </div>
      ) : null}

      <HeadingTag className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.1] tracking-tight text-cream">
        {title}
      </HeadingTag>

      {subtitle ? (
        <p className="mt-3.5 font-sans text-sm sm:text-base leading-relaxed text-cream-muted">
          {subtitle}
        </p>
      ) : null}
    </div>
  )
}
