// Button — primitif reusable sesuai design system
// Flat: tanpa shadow, feedback = scale + color shift, border-4 untuk outline
const VARIANTS = {
  primary: 'bg-blue-500 text-white hover:bg-blue-600',
  secondary: 'bg-gray-100 text-gray-900 hover:bg-gray-200',
  outline: 'border-4 border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white',
  white: 'bg-white text-blue-600 hover:bg-gray-100',
  outlineWhite: 'border-4 border-white text-white hover:bg-white hover:text-blue-600',
  emerald: 'bg-emerald-500 text-white hover:bg-emerald-600',
  amber: 'bg-amber-500 text-white hover:bg-amber-600',
  dark: 'bg-gray-900 text-white hover:bg-gray-800',
}

const SIZES = {
  md: 'h-12 px-6 text-sm',
  lg: 'h-14 px-8 text-base',
  xl: 'h-16 px-10 text-lg',
}

export default function Button({
  variant = 'primary',
  size = 'lg',
  className = '',
  as: Tag = 'button',
  children,
  ...props
}) {
  return (
    <Tag
      className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-md font-semibold transition-all duration-200 hover:scale-105 focus-flat active:scale-95 ${VARIANTS[variant]} ${SIZES[size]} ${className}`}
      {...props}
    >
      {children}
    </Tag>
  )
}
