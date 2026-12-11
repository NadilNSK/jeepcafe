const WIDTH_CLASSES = {
  narrow: 'max-w-4xl',
  default: 'max-w-7xl',
  wide: 'max-w-[90rem]',
}

/**
 * Responsive page container providing consistent horizontal gutters and max width.
 */
export function Container({
  children,
  size = 'default',
  className = '',
  as = 'div',
}) {
  const Tag = as
  const maxWidth = WIDTH_CLASSES[size] ?? WIDTH_CLASSES.default

  return (
    <Tag className={`mx-auto w-full ${maxWidth} px-5 sm:px-8 lg:px-12 ${className}`}>
      {children}
    </Tag>
  )
}
