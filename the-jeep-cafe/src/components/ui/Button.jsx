import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { BRAND_MOTION } from '../../data/designTokens'

const VARIANT_CLASSES = {
  primary:
    'bg-gold text-canvas border border-gold-light/40 hover:bg-gold-light shadow-[0_10px_28px_-12px_rgba(201,166,107,0.5)]',
  secondary:
    'bg-surface text-cream border border-gold/25 hover:bg-espresso hover:border-gold/55',
  outline:
    'bg-transparent text-gold-light border border-gold/45 hover:bg-gold/10 hover:border-gold-light',
  ghost:
    'bg-transparent text-cream/85 border border-transparent hover:text-gold-light hover:bg-surface/70',
}

const SIZE_CLASSES = {
  sm: 'px-4 py-2 text-xs gap-1.5',
  md: 'px-6 py-3 text-sm gap-2',
  lg: 'px-8 py-3.5 text-sm gap-2.5',
}

const MotionLink = motion.create(Link)

/**
 * Premium interactive button supporting Router links, anchor links, and native buttons.
 */
export function Button({
  children,
  variant = 'primary',
  size = 'md',
  to,
  href,
  type = 'button',
  leftIcon,
  rightIcon,
  disabled = false,
  className = '',
  ...rest
}) {
  const variantClass = VARIANT_CLASSES[variant] ?? VARIANT_CLASSES.primary
  const sizeClass = SIZE_CLASSES[size] ?? SIZE_CLASSES.md

  const baseClass = [
    'inline-flex items-center justify-center rounded-full font-sans font-medium tracking-[0.06em] uppercase',
    'transition-colors duration-300 cursor-pointer select-none',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-light/70 focus-visible:ring-offset-2 focus-visible:ring-offset-canvas',
    'disabled:opacity-45 disabled:pointer-events-none',
    variantClass,
    sizeClass,
    className,
  ].join(' ')

  const motionProps = disabled
    ? {}
    : {
        whileHover: { y: -1.5 },
        whileTap: { scale: 0.98 },
        transition: { duration: BRAND_MOTION.durationFast, ease: BRAND_MOTION.easeLuxury },
      }

  const content = (
    <>
      {leftIcon ? <span className="inline-flex shrink-0">{leftIcon}</span> : null}
      <span>{children}</span>
      {rightIcon ? <span className="inline-flex shrink-0">{rightIcon}</span> : null}
    </>
  )

  if (to) {
    return (
      <MotionLink to={to} className={baseClass} {...motionProps} {...rest}>
        {content}
      </MotionLink>
    )
  }

  if (href) {
    return (
      <motion.a href={href} className={baseClass} {...motionProps} {...rest}>
        {content}
      </motion.a>
    )
  }

  return (
    <motion.button
      type={type}
      disabled={disabled}
      className={baseClass}
      {...motionProps}
      {...rest}
    >
      {content}
    </motion.button>
  )
}
