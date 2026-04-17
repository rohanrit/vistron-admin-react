import * as React from 'react'
import { cn } from '@/utils'

const Badge = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & {
    variant?:
      | 'default'
      | 'secondary'
      | 'destructive'
      | 'outline'
      | 'success'
      | 'warning'
  }
>(({ className, variant = 'default', ...props }, ref) => {
  const variantStyles: Record<string, string> = {
    default:
      'border-transparent bg-[var(--primary)] text-[var(--primary-foreground)]',
    secondary:
      'border-transparent bg-[var(--secondary)] text-[var(--secondary-foreground)]',
    destructive:
      'border-transparent bg-[var(--destructive)] text-[var(--destructive-foreground)]',
    outline: 'text-[var(--text)]',
    success:
      'border-transparent bg-[var(--success)] text-[var(--success-foreground)]',
    warning:
      'border-transparent bg-[var(--warning)] text-[var(--warning-foreground)]',
  }
  return (
    <div
      ref={ref}
      className={cn(
        'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors',
        variantStyles[variant],
        className
      )}
      {...props}
    />
  )
})
Badge.displayName = 'Badge'

export { Badge }
