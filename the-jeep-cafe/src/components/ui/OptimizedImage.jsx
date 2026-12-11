import { useState } from 'react'
import { ImageOff } from 'lucide-react'

function deriveWebpPath(src) {
  if (!src || !src.startsWith('/images/') || src.endsWith('logo-original.png')) {
    return null
  }
  const next = src.replace(/\.(jpe?g|png)$/i, '.webp')
  return next !== src ? next : null
}

/**
 * Responsive image component serving WebP with original format fallback,
 * explicit dimensions for zero layout shift, priority/lazy loading control,
 * and graceful dark-theme error fallback.
 */
export function OptimizedImage({
  src,
  webpSrc,
  alt,
  width,
  height,
  sizes,
  priority = false,
  showFallback = true,
  className = 'block h-full w-full',
  imgClassName = 'h-full w-full object-cover object-center',
  onLoad,
  onError,
  ...rest
}) {
  const [statusState, setStatusState] = useState({ src, status: 'loading' })
  const resolvedWebp = webpSrc ?? deriveWebpPath(src)
  const currentStatus = statusState.src === src ? statusState.status : 'loading'

  if (showFallback && currentStatus === 'error') {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex h-full w-full flex-col items-center justify-center gap-2 bg-espresso/50 p-4 text-center ${className}`}
      >
        <ImageOff className="h-5 w-5 text-gold/70" aria-hidden="true" />
        <span className="font-sans text-xs text-cream-muted">{alt}</span>
      </div>
    )
  }

  return (
    <picture className={className}>
      {resolvedWebp ? <source srcSet={resolvedWebp} type="image/webp" sizes={sizes} /> : null}
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes={sizes}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        decoding={priority ? 'sync' : 'async'}
        onLoad={(event) => {
          setStatusState({ src, status: 'loaded' })
          onLoad?.(event)
        }}
        onError={(event) => {
          setStatusState({ src, status: 'error' })
          onError?.(event)
        }}
        className={imgClassName}
        {...rest}
      />
    </picture>
  )
}
