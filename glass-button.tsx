import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

export const glassButtonVariants = cva(
  'inline-flex select-none items-center justify-center gap-2 whitespace-nowrap border font-medium backdrop-blur-md transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/50 disabled:pointer-events-none disabled:opacity-50 active:scale-[.98] [&_svg]:size-4 [&_svg]:shrink-0',
  {
    variants: {
      theme: { light: 'text-slate-900', dark: 'text-white' },
      blur: { none: 'backdrop-blur-none', sm: 'backdrop-blur-sm', md: 'backdrop-blur-md', lg: 'backdrop-blur-lg', xl: 'backdrop-blur-xl' },
      rounded: { none: 'rounded-none', md: 'rounded-md', lg: 'rounded-lg', xl: 'rounded-xl', '2xl': 'rounded-2xl', '3xl': 'rounded-3xl', full: 'rounded-full' },
      intensity: { subtle: '', medium: '', strong: '' },
      border: { none: 'border-transparent', subtle: 'border', strong: 'border-2' },
      shadow: { none: 'shadow-none', sm: 'shadow-sm', md: 'shadow-md', lg: 'shadow-xl' },
      size: { sm: 'h-9 px-4 text-xs', md: 'h-10 px-5 text-sm', lg: 'h-12 px-7 text-sm', icon: 'size-10 p-0' },
      tint: { none: '', blue: '', pink: '', orange: '', teal: '' },
    },
    compoundVariants: [
      { theme: 'light', intensity: 'subtle', className: 'bg-white/10 hover:bg-white/25' },
      { theme: 'light', intensity: 'medium', className: 'bg-white/40 hover:bg-white/60' },
      { theme: 'light', intensity: 'strong', className: 'bg-white/70 hover:bg-white/85' },
      { theme: 'dark', intensity: 'subtle', className: 'bg-black/20 hover:bg-black/30' },
      { theme: 'dark', intensity: 'medium', className: 'bg-black/45 hover:bg-black/60' },
      { theme: 'dark', intensity: 'strong', className: 'bg-black/65 hover:bg-black/75' },
      { theme: 'light', border: 'subtle', className: 'border-white/55' },
      { theme: 'light', border: 'strong', className: 'border-white/75' },
      { theme: 'dark', border: 'subtle', className: 'border-white/20' },
      { theme: 'dark', border: 'strong', className: 'border-white/35' },
      { tint: 'teal', theme: 'dark', className: 'text-emerald-50' },
      { tint: 'teal', theme: 'light', className: 'text-emerald-950' },
    ],
    defaultVariants: { theme: 'dark', blur: 'md', rounded: 'full', intensity: 'medium', border: 'subtle', shadow: 'md', size: 'md', tint: 'none' },
  },
)

export interface GlassButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof glassButtonVariants> {
  asChild?: boolean
}

export const GlassButton = React.forwardRef<HTMLButtonElement, GlassButtonProps>(function GlassButton({
  asChild = false, className, theme, blur, rounded, intensity, border, shadow, size, tint, ...props
}, ref) {
  const Component = asChild ? Slot : 'button'
  return <Component ref={ref} className={cn(glassButtonVariants({ theme, blur, rounded, intensity, border, shadow, size, tint }), className)} {...props}/>
})
