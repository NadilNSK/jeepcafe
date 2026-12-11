import { Link } from 'react-router-dom'
import { LOGO_ASSETS } from '../../data/designTokens'

const VARIANT_CONFIG = {
  main: {
    asset: LOGO_ASSETS.main,
    sizes: {
      sm: 'h-10 sm:h-11',
      md: 'h-12 sm:h-14',
      lg: 'h-16 sm:h-20',
      xl: 'h-24 sm:h-28',
    },
  },
  footer: {
    asset: LOGO_ASSETS.footer,
    sizes: {
      sm: 'h-14',
      md: 'h-20',
      lg: 'h-24 sm:h-28',
      xl: 'h-32 sm:h-36',
    },
  },
  mobile: {
    asset: LOGO_ASSETS.mobile,
    sizes: {
      sm: 'h-7',
      md: 'h-9',
      lg: 'h-11',
      xl: 'h-14',
    },
  },
  emblem: {
    asset: LOGO_ASSETS.emblem,
    sizes: {
      sm: 'h-6',
      md: 'h-8',
      lg: 'h-11',
      xl: 'h-14',
    },
  },
}

/**
 * Renders the authentic THE JEEP CAFE logo extracted directly from the physical shop-front signage.
 * Preserves original typography, spelling, emblem proportions, and warm cream palette.
 */
export function BrandLogo({
  variant = 'main',
  size = 'md',
  priority = false,
  to,
  className = '',
  imgClassName = '',
  alt = 'THE JEEP CAFE',
}) {
  const config = VARIANT_CONFIG[variant] ?? VARIANT_CONFIG.main
  const heightClass = config.sizes[size] ?? config.sizes.md
  const { src, webpSrc, width, height } = config.asset

  const image = (
    <picture className="inline-flex items-center">
      {webpSrc ? <source srcSet={webpSrc} type="image/webp" /> : null}
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        decoding={priority ? 'sync' : 'async'}
        draggable={false}
        className={`w-auto ${heightClass} object-contain select-none transition-opacity duration-300 ${imgClassName}`}
      />
    </picture>
  )

  if (to) {
    return (
      <Link
        to={to}
        aria-label={alt}
        className={`inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60 rounded-sm hover:opacity-90 transition-opacity ${className}`}
      >
        {image}
      </Link>
    )
  }

  return <span className={`inline-flex items-center ${className}`}>{image}</span>
}
