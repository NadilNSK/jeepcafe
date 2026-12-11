import { motion } from 'framer-motion'
import { BRAND_MOTION } from '../../data/designTokens'

const VARIANT_CLASSES = {
  default: 'jc-surface-gradient border border-gold/18 shadow-[0_18px_42px_-18px_rgba(0,0,0,0.72)]',
  elevated: 'jc-surface-gradient border border-gold/30 shadow-[0_22px_52px_-16px_rgba(0,0,0,0.85)]',
  espresso: 'bg-espresso/70 border border-cream/10 shadow-[0_14px_34px_-16px_rgba(0,0,0,0.65)]',
}

const PADDING_CLASSES = {
  none: '',
  sm: 'p-4 sm:p-5',
  md: 'p-6 sm:p-7',
  lg: 'p-8 sm:p-10',
}

/**
 * Elevated dark mahogany/espresso card with fine gold borders and optional hover transition.
 */
export function Card({
  children,
  variant = 'default',
  padding = 'md',
  interactive = false,
  className = '',
  ...rest
}) {
  const variantClass = VARIANT_CLASSES[variant] ?? VARIANT_CLASSES.default
  const paddingClass = PADDING_CLASSES[padding] ?? PADDING_CLASSES.md

  const baseClass = [
    'rounded-xl backdrop-blur-xs transition-colors duration-300',
    variantClass,
    paddingClass,
    interactive ? 'hover:border-gold-light/45 cursor-pointer' : '',
    className,
  ].join(' ')

  if (interactive) {
    return (
      <motion.div
        whileHover={{ y: -3 }}
        transition={{ duration: BRAND_MOTION.durationBase, ease: BRAND_MOTION.easeLuxury }}
        className={baseClass}
        {...rest}
      >
        {children}
      </motion.div>
    )
  }

  return (
    <div className={baseClass} {...rest}>
      {children}
    </div>
  )
}
